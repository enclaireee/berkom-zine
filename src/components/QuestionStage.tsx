"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Lightbulb,
  Infinity as InfinityIcon,
} from "lucide-react";
import { QuizQuestion, QuestionType } from "@/types/quiz";
import { CodeBlock } from "@/components/CodeBlock";
import { FlowchartViewer } from "@/components/FlowchartViewer";
import { PythonCodeEditor } from "@/components/PythonCodeEditor";
import { ExplanationCard } from "@/components/ExplanationCard";
import { PyodideRunResult, PyodideStatus } from "@/hooks/usePyodide";

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  mcq: "Pilihan Ganda",
  "multi-select": "Pilih Semua Benar",
  "predict-output": "Tebak Output",
  "code-editor": "Code Editor",
  "spot-bug": "Spot the Bug",
  "true-false": "Benar / Salah",
};

interface QuestionStageProps {
  question: QuizQuestion;
  canGoPrev: boolean;
  onPrev: () => void;
  onNext: () => void;
  onAnswered: (questionId: string, isCorrect: boolean) => void;
  pyStatus: PyodideStatus;
  onRunPython: (code: string) => Promise<PyodideRunResult>;
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="font-mono text-[0.86em] px-1.5 py-0.5 rounded bg-[var(--zine-surface-tint)] text-[var(--zine-ink)] font-medium"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function QuestionStage({
  question,
  canGoPrev,
  onPrev,
  onNext,
  onAnswered,
  pyStatus,
  onRunPython,
}: QuestionStageProps) {
  const [selectedMcq, setSelectedMcq] = useState<string | null>(null);
  const [selectedMulti, setSelectedMulti] = useState<string[]>([]);
  const [textInput, setTextInput] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [editorCode, setEditorCode] = useState(
    question.type === "code-editor" ? question.starterCode : ""
  );
  const [selectedBugLine, setSelectedBugLine] = useState<number | null>(null);
  const [selectedTF, setSelectedTF] = useState<boolean | null>(null);

  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  const finalize = (correct: boolean) => {
    setIsCorrect(correct);
    setSubmitted(true);
    onAnswered(question.id, correct);
  };

  const handleMcqClick = (optionId: string) => {
    if (submitted || question.type !== "mcq") return;
    setSelectedMcq(optionId);
    finalize(optionId === question.correctOptionId);
  };

  const handleMultiSubmit = () => {
    if (submitted || question.type !== "multi-select") return;
    const expected = [...question.correctOptionIds].sort().join(",");
    const actual = [...selectedMulti].sort().join(",");
    finalize(expected === actual);
  };

  const handlePredictSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (submitted || question.type !== "predict-output" || !textInput.trim())
      return;
    const cleaned = textInput.trim().replace(/\s+/g, " ");
    const ok = question.expectedOutputs.some(
      (exp) => exp.trim().replace(/\s+/g, " ") === cleaned
    );
    finalize(ok);
  };

  const handleSpotBugClick = (lineIdx: number) => {
    if (submitted || question.type !== "spot-bug") return;
    setSelectedBugLine(lineIdx);
    finalize(lineIdx === question.bugLineIndex);
  };

  const handleTFClick = (val: boolean) => {
    if (submitted || question.type !== "true-false") return;
    setSelectedTF(val);
    finalize(val === question.correctAnswer);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;

      if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
      } else if (e.key === "ArrowLeft" && canGoPrev) {
        e.preventDefault();
        onPrev();
      } else if (question.type === "mcq" && !submitted) {
        const idx = ["1", "2", "3", "4", "5"].indexOf(e.key);
        if (idx >= 0 && idx < question.options.length) {
          handleMcqClick(question.options[idx].id);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const getCorrectLabel = (): string | undefined => {
    if (question.type === "mcq") {
      const opt = question.options.find(
        (o) => o.id === question.correctOptionId
      );
      return opt ? `${opt.id.toUpperCase()}. ${opt.label}` : undefined;
    }
    if (question.type === "multi-select") {
      return question.correctOptionIds.map((id) => id.toUpperCase()).join(", ");
    }
    if (question.type === "predict-output") {
      return question.expectedOutputs[0];
    }
    if (question.type === "spot-bug") {
      return `Baris ${question.bugLineIndex + 1} — ${question.fixSummary}`;
    }
    if (question.type === "true-false") {
      return question.correctAnswer ? "Benar (True)" : "Salah (False)";
    }
    if (question.type === "code-editor") {
      return question.expectedStdout;
    }
    return undefined;
  };

  return (
    <div className="animate-spread flex flex-col justify-between min-h-full">
      <div className="space-y-6">
        {/* Question Heading — carries its own weight, no eyebrow/kicker */}
        <h1 className="font-display text-2xl sm:text-[28px] font-bold leading-[1.3] tracking-[-0.02em] text-[var(--zine-ink)] max-w-[60ch]">
          {renderInlineCode(question.prompt)}
        </h1>

        {/* Flowchart Diagram */}
        {question.flowchartId && <FlowchartViewer id={question.flowchartId} />}

        {/* Static Code Block */}
        {question.code && question.type !== "code-editor" && (
          <CodeBlock
            code={question.code}
            language={question.codeLanguage || "python"}
          />
        )}

        {/* 1. MCQ — Clean Editorial Hairline Rows */}
        {question.type === "mcq" && (
          <div className="rule-t">
            {question.options.map((opt, idx) => {
              const isSelected = selectedMcq === opt.id;
              const isRightOpt = opt.id === question.correctOptionId;

              let rowClasses =
                "hover:bg-[var(--zine-surface-tint)]/65 text-[var(--zine-ink)]";
              if (submitted) {
                if (isRightOpt) {
                  rowClasses = "bg-[var(--zine-ok-tint)] text-[var(--zine-ink)]";
                } else if (isSelected && !isRightOpt) {
                  rowClasses = "bg-[var(--zine-err-tint)] text-[var(--zine-ink)]";
                } else {
                  rowClasses = "opacity-45";
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleMcqClick(opt.id)}
                  className={`w-full text-left py-4 px-3 sm:px-4 rule-b flex items-baseline gap-4 transition-colors cursor-pointer disabled:cursor-default ${rowClasses}`}
                >
                  <span
                    className={`font-serif italic font-bold text-lg w-6 shrink-0 uppercase ${
                      submitted && isRightOpt
                        ? "text-[var(--zine-ok)]"
                        : submitted && isSelected && !isRightOpt
                        ? "text-[var(--zine-err)]"
                        : "text-[var(--zine-accent)]"
                    }`}
                  >
                    {opt.id}.
                  </span>
                  <span
                    className={`flex-1 text-[15px] leading-relaxed ${
                      opt.isCode ? "font-mono text-sm font-medium" : "font-medium"
                    }`}
                  >
                    {opt.label}
                  </span>
                  {!submitted && (
                    <span className="hidden sm:inline font-mono text-[11px] text-[var(--zine-ink-muted)] opacity-50 tabular-nums">
                      {idx + 1}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* 2. MULTI-SELECT */}
        {question.type === "multi-select" && (
          <div className="space-y-4">
            <p className="text-xs text-[var(--zine-ink-muted)]">
              Pilih semua jawaban yang menurutmu bener, terus cek.
            </p>
            <div className="rule-t">
              {question.options.map((opt) => {
                const checked = selectedMulti.includes(opt.id);
                const isRightOpt = question.correctOptionIds.includes(opt.id);
                let rowStyle = checked
                  ? "bg-[var(--zine-surface-tint)]"
                  : "hover:bg-[var(--zine-surface-tint)]/55";
                if (submitted) {
                  if (isRightOpt) rowStyle = "bg-[var(--zine-ok-tint)]";
                  else if (checked) rowStyle = "bg-[var(--zine-err-tint)]";
                  else rowStyle = "opacity-45";
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={submitted}
                    onClick={() =>
                      setSelectedMulti((prev) =>
                        prev.includes(opt.id)
                          ? prev.filter((x) => x !== opt.id)
                          : [...prev, opt.id]
                      )
                    }
                    className={`w-full text-left py-3.5 px-3 sm:px-4 rule-b flex items-start gap-3.5 transition-colors cursor-pointer disabled:cursor-default ${rowStyle}`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 rounded border flex items-center justify-center shrink-0 transition ${
                        checked
                          ? "bg-[var(--zine-accent)] border-[var(--zine-accent)] text-[var(--zine-accent-fg)]"
                          : "border-[var(--zine-ink-muted)]/50 bg-transparent"
                      }`}
                    >
                      {checked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-[15px] leading-relaxed ${
                        opt.isCode ? "font-mono text-sm" : "font-medium"
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {!submitted && (
              <div className="flex justify-end">
                <button
                  type="button"
                  disabled={selectedMulti.length === 0}
                  onClick={handleMultiSubmit}
                  className="px-5 py-2.5 rounded-full text-sm font-semibold transition hover:opacity-92 cursor-pointer disabled:opacity-40"
                  style={{
                    backgroundColor: "var(--zine-accent)",
                    color: "var(--zine-accent-fg)",
                  }}
                >
                  Cek Pilihan ({selectedMulti.length})
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. PREDICT OUTPUT */}
        {question.type === "predict-output" && (
          <form onSubmit={handlePredictSubmit} className="space-y-3">
            {question.hint && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="inline-flex items-center gap-1.5 text-xs text-[var(--zine-ink-muted)] hover:text-[var(--zine-accent)] transition cursor-pointer"
                >
                  <Lightbulb className="w-3.5 h-3.5" />
                  {showHint ? "Tutup hint" : "Kasih hint"}
                </button>
              </div>
            )}

            {showHint && question.hint && (
              <div className="rounded-lg bg-[var(--zine-surface-tint)] px-4 py-2.5 text-xs text-[var(--zine-ink)] flex items-center gap-2">
                <Lightbulb className="w-3.5 h-3.5 text-[var(--zine-accent)] shrink-0" />
                <span>{question.hint}</span>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center gap-2.5 rounded-xl px-4 py-3.5 font-mono text-sm bg-[var(--zine-code-bg)] text-[var(--zine-code-fg)]">
                <span className="text-[#FF74B7] font-semibold select-none">
                  &gt;&gt;&gt;
                </span>
                <input
                  type="text"
                  value={textInput}
                  disabled={submitted}
                  onChange={(e) => setTextInput(e.target.value)}
                  placeholder={question.placeholder || "Ketik output persis..."}
                  className="w-full bg-transparent focus:outline-none placeholder:text-white/35"
                  autoComplete="off"
                />
              </div>
              {!submitted && (
                <button
                  type="submit"
                  disabled={!textInput.trim()}
                  className="px-6 py-3.5 rounded-xl font-semibold text-sm transition cursor-pointer shrink-0 disabled:cursor-not-allowed"
                  style={
                    textInput.trim()
                      ? {
                          backgroundColor: "var(--zine-accent)",
                          color: "var(--zine-accent-fg)",
                        }
                      : {
                          backgroundColor: "var(--zine-surface-tint)",
                          color: "var(--zine-ink-muted)",
                        }
                  }
                >
                  Cek Output
                </button>
              )}
            </div>
          </form>
        )}

        {/* 4. CODE EDITOR (PYODIDE) */}
        {question.type === "code-editor" && (
          <PythonCodeEditor
            question={question}
            code={editorCode}
            onChange={setEditorCode}
            pyStatus={pyStatus}
            onRunPython={onRunPython}
            onVerified={(ok) => finalize(ok)}
            submitted={submitted}
          />
        )}

        {/* 5. SPOT THE BUG */}
        {question.type === "spot-bug" && (
          <div
            className="rounded-xl overflow-hidden font-mono text-[13.5px]"
            style={{
              backgroundColor: "var(--zine-code-bg)",
              color: "var(--zine-code-fg)",
            }}
          >
            <div className="px-4 py-2.5 border-b border-white/10 text-[11px] uppercase tracking-wider text-white/55 flex items-center justify-between">
              <span>Klik baris yang menyebabkan error</span>
              <span>Python 3</span>
            </div>
            <div className="py-2">
              {question.codeLines.map((line, idx) => {
                const isBug = idx === question.bugLineIndex;
                const isPicked = idx === selectedBugLine;
                let rowBg = "hover:bg-white/10 cursor-pointer";
                if (submitted) {
                  if (isBug) rowBg = "bg-[#107C51]/40 text-[#7BF1A8] font-semibold";
                  else if (isPicked)
                    rowBg = "bg-[#D92662]/35 text-[#FFB6D3]";
                  else rowBg = "opacity-45 cursor-default";
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSpotBugClick(idx)}
                    className={`w-full text-left px-4 py-2 flex items-center gap-4 transition ${rowBg}`}
                  >
                    <span className="w-5 text-right text-xs text-white/30 select-none tabular-nums">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre flex-1">{line}</span>
                    {submitted && isBug && (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-[#7BF1A8] text-[#0E241C] font-bold">
                        Bug
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* 6. TRUE / FALSE */}
        {question.type === "true-false" && (
          <div className="grid grid-cols-2 rule-t rule-b divide-x divide-[var(--zine-hairline)]">
            {[
              { val: true, label: "Benar", sub: "True" },
              { val: false, label: "Salah", sub: "False" },
            ].map((item) => {
              const isPicked = selectedTF === item.val;
              const isRight = item.val === question.correctAnswer;
              let style = "hover:bg-[var(--zine-surface-tint)]/65";
              if (submitted) {
                if (isRight) style = "bg-[var(--zine-ok-tint)]";
                else if (isPicked) style = "bg-[var(--zine-err-tint)]";
                else style = "opacity-40";
              }
              return (
                <button
                  key={item.label}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleTFClick(item.val)}
                  className={`py-6 px-4 text-center transition-colors cursor-pointer disabled:cursor-default ${style}`}
                >
                  <div className="font-serif italic text-2xl sm:text-3xl font-bold text-[var(--zine-ink)]">
                    {item.label}
                  </div>
                  <div className="text-xs text-[var(--zine-ink-muted)] mt-1">
                    {item.sub}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* Instant Explanation & Trace Table */}
        {submitted && (
          <ExplanationCard
            isCorrect={isCorrect}
            explanation={question.explanation}
            correctLabel={getCorrectLabel()}
            onNext={onNext}
          />
        )}
      </div>

      {/* Bottom Editorial Folio Navigation */}
      <footer className="mt-10 pt-5 rule-t flex items-center justify-between gap-4">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={onPrev}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--zine-ink-muted)] hover:text-[var(--zine-ink)] transition cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Balik</span>
        </button>

        <div className="hidden sm:flex items-center gap-1.5 text-xs text-[var(--zine-ink-muted)]">
          <InfinityIcon className="w-3.5 h-3.5 text-[var(--zine-accent)]" />
          <span>tekan</span>
          <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded rule-all">
            →
          </kbd>
          <span>buat lanjut</span>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition hover:opacity-92 cursor-pointer"
          style={{
            backgroundColor: "var(--zine-accent)",
            color: "var(--zine-accent-fg)",
          }}
        >
          <span>{submitted ? "Lanjut" : "Lewati"}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </footer>
    </div>
  );
}
