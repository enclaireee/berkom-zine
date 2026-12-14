"use client";

import React, { useState } from "react";
import { Play, RotateCcw, Eye, Loader2, Terminal, CheckCircle2, AlertCircle } from "lucide-react";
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
      const passed = evaluateOutput(res.stdout);
      onVerified(passed);
    } else if (
      res.stderr.includes("offline") &&
      question.fallbackPatterns &&
      question.fallbackPatterns.length > 0
    ) {
      // Offline fallback pattern check
      const allMatch = question.fallbackPatterns.every((p) =>
        new RegExp(p).test(code)
      );
      onVerified(allMatch);
    } else {
      onVerified(false);
    }
  };

  return (
    <div className="space-y-3">
      {/* Editor Header */}
      <div
        className="rounded-xl border-2 border-[var(--zine-border)] overflow-hidden"
        style={{ backgroundColor: "var(--zine-code-bg)", color: "var(--zine-code-fg)" }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2 border-b border-white/10 text-xs">
          <div className="flex items-center gap-2 font-mono">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF4DA6]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FFE36E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#7BF1A8]" />
            <span className="ml-1 text-white/70 uppercase tracking-wider text-[11px]">
              main.py • Pyodide{" "}
              {pyStatus === "ready"
                ? "● Ready"
                : pyStatus === "loading"
                ? "◌ Loading..."
                : "○ On-Demand"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {question.hint && (
              <button
                type="button"
                onClick={() => setShowHint((v) => !v)}
                className="px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/85 font-mono text-[11px] transition"
              >
                {showHint ? "Tutup Hint" : "Hint"}
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                onChange(question.starterCode);
                setResult(null);
              }}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white/85 font-mono text-[11px] transition"
              title="Reset kode"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
            {submitted && (
              <button
                type="button"
                onClick={() => onChange(question.solutionCode)}
                className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#FF4DA6]/25 hover:bg-[#FF4DA6]/40 text-[#FFB6D3] font-mono text-[11px] transition"
              >
                <Eye className="w-3 h-3" /> Isi Solusi
              </button>
            )}
          </div>
        </div>

        {/* Hint Banner */}
        {showHint && question.hint && (
          <div className="px-4 py-2 bg-[#FFE36E]/15 border-b border-white/10 text-xs text-[#FFE36E] font-sans">
            💡 Hint: {question.hint}
          </div>
        )}

        {/* Code Textarea with Line Numbers */}
        <div className="flex font-mono text-sm leading-6">
          <div className="py-3 px-3 text-right select-none text-white/30 bg-black/20 border-r border-white/5 text-xs leading-6">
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
            className="w-full p-3 bg-transparent text-[#FDE7F3] focus:outline-none resize-y font-mono text-sm leading-6"
            placeholder="# Tulis atau lengkapi kode Python di sini..."
          />
        </div>
      </div>

      {/* Run Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono text-[var(--zine-ink-muted)]">
          {question.expectedStdout && (
            <span>
              Target Output:{" "}
              <code className="px-1.5 py-0.5 rounded bg-[var(--zine-surface-alt)] border border-[var(--zine-border)]/30 text-[var(--zine-ink)] font-semibold">
                {question.expectedStdout}
              </code>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleRunAndCheck}
          disabled={running}
          className="zine-btn flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm cursor-pointer disabled:opacity-60"
          style={{
            backgroundColor: "var(--zine-primary)",
            color: "var(--zine-primary-fg)",
          }}
        >
          {running ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              {pyStatus === "loading" ? "Memuat Python..." : "Menjalankan..."}
            </>
          ) : (
            <>
              <Play className="w-4 h-4 fill-current" />
              Run &amp; Cek Kode
            </>
          )}
        </button>
      </div>

      {/* Live Terminal Output */}
      {result && (
        <div
          className="rounded-xl border-2 border-[var(--zine-border)] p-3.5 font-mono text-xs space-y-1.5"
          style={{ backgroundColor: "var(--zine-code-bg)", color: "var(--zine-code-fg)" }}
        >
          <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-white/60">
            <span className="flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5" /> Terminal Output
            </span>
            {result.ok && evaluateOutput(result.stdout) ? (
              <span className="flex items-center gap-1 text-[#7BF1A8] font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" /> OUTPUT COCOK!
              </span>
            ) : (
              <span className="flex items-center gap-1 text-[#FF6BB5] font-bold">
                <AlertCircle className="w-3.5 h-3.5" /> BELUM COCOK
              </span>
            )}
          </div>
          {result.stdout && (
            <pre className="whitespace-pre-wrap text-[#7BF1A8]">{result.stdout}</pre>
          )}
          {!result.stdout && result.ok && (
            <div className="text-white/40 italic">(Tidak ada output yang dicetak)</div>
          )}
          {result.stderr && (
            <pre className="whitespace-pre-wrap text-[#FF6BB5] mt-1">{result.stderr}</pre>
          )}
        </div>
      )}
    </div>
  );
}
