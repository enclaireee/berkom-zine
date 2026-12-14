"use client";

import { useState, useCallback, useEffect } from "react";

export type PyodideStatus = "idle" | "loading" | "ready" | "error";

export interface PyodideRunResult {
  stdout: string;
  stderr: string;
  ok: boolean;
}

interface PyodideInstance {
  runPythonAsync: (code: string) => Promise<unknown>;
  globals: {
    set: (key: string, value: unknown) => void;
    get: (key: string) => unknown;
  };
}

declare global {
  interface Window {
    loadPyodide?: (config: { indexURL: string }) => Promise<PyodideInstance>;
  }
}

let sharedPyodide: PyodideInstance | null = null;
let loadPromise: Promise<PyodideInstance> | null = null;

const PYODIDE_CDN = "https://cdn.jsdelivr.net/pyodide/v0.27.5/full/";

function loadPyodideRuntime(): Promise<PyodideInstance> {
  if (sharedPyodide) return Promise.resolve(sharedPyodide);
  if (loadPromise) return loadPromise;

  loadPromise = new Promise<PyodideInstance>((resolve, reject) => {
    if (typeof window === "undefined") {
      reject(new Error("Pyodide hanya berjalan di browser."));
      return;
    }

    const init = async () => {
      try {
        if (!window.loadPyodide) {
          throw new Error("loadPyodide tidak ditemukan setelah memuat script.");
        }
        const instance = await window.loadPyodide({ indexURL: PYODIDE_CDN });
        sharedPyodide = instance;
        resolve(instance);
      } catch (err) {
        loadPromise = null;
        reject(err);
      }
    };

    if (window.loadPyodide) {
      void init();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      `script[src="${PYODIDE_CDN}pyodide.js"]`
    );
    if (existing) {
      existing.addEventListener("load", () => void init(), { once: true });
      existing.addEventListener(
        "error",
        () => {
          loadPromise = null;
          reject(new Error("Gagal memuat script Pyodide dari CDN."));
        },
        { once: true }
      );
      return;
    }

    const script = document.createElement("script");
    script.src = `${PYODIDE_CDN}pyodide.js`;
    script.async = true;
    script.onload = () => void init();
    script.onerror = () => {
      loadPromise = null;
      reject(new Error("Gagal memuat runtime Pyodide (cek koneksi internet)."));
    };
    document.head.appendChild(script);
  });

  return loadPromise;
}

export function usePyodide(autoWarm = false) {
  const [status, setStatus] = useState<PyodideStatus>(
    sharedPyodide ? "ready" : "idle"
  );
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const ensureLoaded = useCallback(async (): Promise<PyodideInstance | null> => {
    if (sharedPyodide) {
      setStatus("ready");
      return sharedPyodide;
    }
    setStatus("loading");
    setErrorMsg(null);
    try {
      const py = await loadPyodideRuntime();
      setStatus("ready");
      return py;
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Gagal memuat Python runtime.");
      return null;
    }
  }, []);

  useEffect(() => {
    if (autoWarm && !sharedPyodide) {
      void ensureLoaded();
    }
  }, [autoWarm, ensureLoaded]);

  const runPython = useCallback(
    async (userCode: string): Promise<PyodideRunResult> => {
      const py = await ensureLoaded();
      if (!py) {
        return {
          stdout: "",
          stderr: "Runtime Python belum siap atau sedang offline.",
          ok: false,
        };
      }

      try {
        py.globals.set("__user_code__", userCode);
        const raw = (await py.runPythonAsync(`
import io, sys, traceback
from contextlib import redirect_stdout, redirect_stderr

_out = io.StringIO()
_err = io.StringIO()
_ok = True
try:
    with redirect_stdout(_out), redirect_stderr(_err):
        exec(compile(__user_code__, "<berkom-editor>", "exec"), {})
except Exception:
    _ok = False
    traceback.print_exc(file=_err)

(_ok, _out.getvalue(), _err.getvalue())
`)) as { toJs?: () => [boolean, string, string] };

        const [ok, stdout, stderr] = raw.toJs ? raw.toJs() : [false, "", "Unexpected return"];
        return {
          ok: Boolean(ok),
          stdout: String(stdout ?? "").trimEnd(),
          stderr: String(stderr ?? "").trimEnd(),
        };
      } catch (err) {
        return {
          ok: false,
          stdout: "",
          stderr: err instanceof Error ? err.message : String(err),
        };
      }
    },
    [ensureLoaded]
  );

  return { status, errorMsg, ensureLoaded, runPython };
}
