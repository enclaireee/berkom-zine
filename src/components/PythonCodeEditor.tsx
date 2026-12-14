"use client";

import React, { useState } from "react";
import {
  Play,
  RotateCcw,
  Eye,
  Loader2,
  Terminal,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
} from "lucide-react";
import { CodeEditorQuestion } from "@/types/quiz";
import { PyodideRunResult, PyodideStatus } from "@/hooks/usePyodide";

interface PythonCodeEditorProps {
  question: CodeEditorQuestion;
  code: string;
  onChange: (code: string) => void;
  pyStatus: PyodideStatus;
  onRunPython: (code: string) => Promise<PyodideRunResult>;
  onVerified: (isCorrect: boolean) => void;
  submitted: boolean;
}

export function PythonCodeEditor({
  question,
  code,
  onChange,
  pyStatus,
  onRunPython,
  onVerified,
  submitted,
}: PythonCodeEditorProps) {
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<PyodideRunResult | null>(null);
  const [showHint, setShowHint] = useState(false);

  const lines = code.split("\n");

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = code.slice(0, start) + "    " + code.slice(end);
      onChange(updated);
      requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const evaluateOutput = (stdout: string) => {
    if (!question.expectedStdout) return true;
    const normActual = stdout.trim().replace(/\s+$/gm, "");
    const normExpected = question.expectedStdout.trim().replace(/\s+$/gm, "");
    return normActual === normExpected;
  };

  const handleRunAndCheck = async () => {
    setRunning(true);
    const res = await onRunPython(code);
    setResult(res);
    setRunning(false);

    if (res.ok) {
      onVerified(evaluateOutput(res.stdout));
    } else if (
      res.stderr.includes("offline") &&
      question.fallbackPatterns &&
      question.fallbackPatterns.length > 0
    ) {
      const allMatch = question.fallbackPatterns.every((p) =>
        new RegExp(p).test(code)
      );
      onVerified(allMatch);
    } else {
      onVerified(false);
    }
  };

  return (
    <div className="space-y-4">
      <div
        className="rounded-xl overflow-hidden"
        style={{
          backgroundColor: "var(--zine-code-bg)",
          color: "var(--zine-code-fg)",
        }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-white/10 text-xs">
          <div className="flex items-center gap-2 font-mono text-[11px] text-white/65">
            <span>main.py</span>
            {pyStatus === "loading" && (
              <>
                <span className="opacity-40">·</span>
                <span>Lagi nyiapin Python...</span>
              </>
            )}
            {pyStatus === "ready" && (
              <>
                <span className="opacity-40">·</span>
                <span className="text-[#7BF1A8]">Python siap</span>
              </>
            )}
          </div>
          <div className="flex items-center gap-2">
            {question.hint && (
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/85 text-[11px] transition cursor-pointer"
              >
                <Lightbulb className="w-3 h-3" />
                {showHint ? "Tutup Hint" : "Hint"}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onChange(question.starterCode);
                setResult(null);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/85 text-[11px] transition cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
            {submitted && (
              <button
                type="button"
                onClick={() => onChange(question.solutionCode)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FF52A1]/25 hover:bg-[#FF52A1]/40 text-[#FFC2DE] text-[11px] transition cursor-pointer"
              >
                <Eye className="w-3 h-3" /> Isi Solusi
              </button>
            )}
          </div>
        </div>

        {showHint && question.hint && (
          <div className="px-4 py-2.5 bg-white/6 border-b border-white/10 text-xs text-[#F4E04D] flex items-center gap-2">
            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
            <span>{question.hint}</span>
          </div>
        )}

        <div className="flex font-mono text-[13.5px] leading-6">
          <div className="py-3.5 px-3 text-right select-none text-white/25 bg-black/20 border-r border-white/5 text-xs leading-6 tabular-nums">
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <textarea
            value={code}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={handleKeyDown}
            spellCheck={false}
            rows={Math.max(6, lines.length + 1)}
            className="w-full p-3.5 bg-transparent text-[#F9EBF2] focus:outline-none resize-y font-mono text-[13.5px] leading-6"
            placeholder="# Lengkapi kode Python di sini..."
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-[var(--zine-ink-muted)]">
          {question.expectedStdout && (
            <span>
              Target output:{" "}
              <code className="font-mono px-2 py-0.5 rounded bg-[var(--zine-surface-tint)] text-[var(--zine-ink)] font-semibold">
                {question.expectedStdout}
              </code>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleRunAndCheck}
          disabled={running}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-sm transition hover:opacity-92 cursor-pointer disabled:opacity-60"
          style={{
            backgroundColor: "var(--zine-accent)",
            color: "var(--zine-accent-fg)",
          }}
        >
          {running ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {pyStatus === "loading" ? "Memuat Python..." : "Menjalankan..."}
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current" />
              Jalankan &amp; Cek
            </>
          )}
        </button>
      </div>

      {result && (
        <div
          className="rounded-xl p-4 font-mono text-xs space-y-2"
          style={{
            backgroundColor: "var(--zine-code-bg)",
            color: "var(--zine-code-fg)",
          }}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-white/55">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" /> Terminal Output
            </span>
            {result.ok && evaluateOutput(result.stdout) ? (
              <span className="flex items-center gap-1 text-[#7BF1A8] font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5" /> Cocok!
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[#FF74B7] font-semibold">
                <AlertCircle className="w-3.5 h-3.5" /> Belum pas
              </span>
            )}
          </div>
          {result.stdout && (
            <pre className="whitespace-pre-wrap text-[#7BF1A8]">{result.stdout}</pre>
          )}
          {!result.stdout && result.ok && (
            <div className="text-white/40 italic">(Tidak ada output)</div>
          )}
          {result.stderr && (
            <pre className="whitespace-pre-wrap text-[#FF74B7] mt-1">
              {result.stderr}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
