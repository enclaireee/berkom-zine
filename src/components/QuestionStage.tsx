"use client";

import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Terminal,
  Bug,
  Code2,
  CheckSquare,
  ListChecks,
  HelpCircle,
  Infinity as InfinityIcon,
} from "lucide-react";
import { QuizQuestion, QuestionType } from "@/types/quiz";
import { TOPIC_LABELS } from "@/data/modules";
import { CodeBlock } from "@/components/CodeBlock";
import { FlowchartViewer } from "@/components/FlowchartViewer";
import { PythonCodeEditor } from "@/components/PythonCodeEditor";
import { ExplanationCard } from "@/components/ExplanationCard";
import { PyodideRunResult, PyodideStatus } from "@/hooks/usePyodide";

export const QUESTION_TYPE_META: Record<
  QuestionType,
  { label: string; icon: React.ReactNode }
> = {
  mcq: { label: "Pilihan Ganda", icon: <ListChecks className="w-3.5 h-3.5" /> },
  "multi-select": {
    label: "Pilih Semua Benar",
    icon: <CheckSquare className="w-3.5 h-3.5" />,
  },
  "predict-output": {
    label: "Tebak Output",
    icon: <Terminal className="w-3.5 h-3.5" />,
  },
  "code-editor": {
    label: "Code Editor",
    icon: <Code2 className="w-3.5 h-3.5" />,
  },
  "spot-bug": { label: "Spot the Bug", icon: <Bug className="w-3.5 h-3.5" /> },
  "true-false": {
    label: "Benar / Salah",
    icon: <HelpCircle className="w-3.5 h-3.5" />,
  },
};

interface QuestionStageProps {
  question: QuizQuestion;
  questionNumber: number;
  canGoPrev: boolean;
  onPrev: () => void;
  onNext: () => void;
  onAnswered: (questionId: string, isCorrect: boolean) => void;
  pyStatus: PyodideStatus;
  onRunPython: (code: string) => Promise<PyodideRunResult>;
}

export function QuestionStage({
  question,
  questionNumber,
  canGoPrev,
  onPrev,
  onNext,
  onAnswered,
  pyStatus,
  onRunPython,
}: QuestionStageProps) {
  // Per-question interaction states (reset automatically via key={question.id} from parent)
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

  // Submit handlers per type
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
    if (submitted || question.type !== "predict-output" || !textInput.trim()) return;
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

  // Keyboard shortcuts (1-4 for MCQ, Right arrow to Next)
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

  const typeMeta = QUESTION_TYPE_META[question.type];

  const getCorrectLabel = (): string | undefined => {
    if (question.type === "mcq") {
      const opt = question.options.find((o) => o.id === question.correctOptionId);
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
      return question.correctAnswer ? "BENAR (True)" : "SALAH (False)";
    }
    if (question.type === "code-editor") {
      return question.expectedStdout;
    }
    return undefined;
  };

  return (
    <article className="animate-zine-enter w-full max-w-3xl mx-auto">
      {/* Main Magazine Spread Card */}
      <div className="zine-card rounded-3xl p-5 sm:p-8 relative overflow-hidden">
        {/* Top Editorial Meta Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b-2 border-dashed border-[var(--zine-border)]/25">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[var(--zine-border)] font-mono text-[11px] font-bold uppercase tracking-wider"
              style={{
                backgroundColor: "var(--zine-primary)",
                color: "var(--zine-primary-fg)",
              }}
            >
              {typeMeta.icon}
              {typeMeta.label}
            </span>
            <span className="inline-flex items-center px-3 py-1 rounded-full border-2 border-[var(--zine-border)] bg-[var(--zine-secondary)] text-[#1a0d16] font-mono text-[11px] font-bold uppercase tracking-wider">
              {TOPIC_LABELS[question.topic]}
            </span>
            {question.isGenerated && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-[var(--zine-border)]/40 bg-[var(--zine-tertiary)] text-[#1a0d16] font-mono text-[10px] font-bold uppercase">
                <Sparkles className="w-3 h-3" /> Endless Gen
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-[var(--zine-ink-muted)]">
            {question.uasTag && (
              <span className="hidden sm:inline opacity-75">{question.uasTag}</span>
            )}
            <span className="px-2.5 py-0.5 rounded-lg bg-[var(--zine-surface-alt)] border border-[var(--zine-border)]/30 font-bold text-[var(--zine-ink)]">
              #{String(questionNumber).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Question Prompt */}
        <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug text-[var(--zine-ink)] mb-5">
          {question.prompt}
        </h2>

        {/* Optional Flowchart Diagram */}
        {question.flowchartId && (
          <div className="mb-5">
            <FlowchartViewer id={question.flowchartId} />
          </div>
        )}

        {/* Optional Static Code Block */}
        {question.code && question.type !== "code-editor" && (
          <div className="mb-5">
            <CodeBlock
              code={question.code}
              language={question.codeLanguage || "python"}
            />
          </div>
        )}

        {/* ===================================================== */}
        {/* INTERACTIVE ANSWER SURFACES BY QUESTION TYPE          */}
        {/* ===================================================== */}

        {/* 1. MCQ SINGLE SELECT */}
        {question.type === "mcq" && (
          <div className="grid grid-cols-1 gap-3">
            {question.options.map((opt, idx) => {
              const isSelected = selectedMcq === opt.id;
              const isRightOpt = opt.id === question.correctOptionId;
              let cardStyle =
                "bg-[var(--zine-surface)] hover:bg-[var(--zine-surface-alt)] text-[var(--zine-ink)]";

              if (submitted) {
                if (isRightOpt) {
                  cardStyle = "bg-[#7BF1A8] text-[#0E241C]";
                } else if (isSelected && !isRightOpt) {
                  cardStyle = "bg-[#FF4DA6]/25 text-[var(--zine-ink)]";
                } else {
                  cardStyle = "bg-[var(--zine-surface)] opacity-60 text-[var(--zine-ink)]";
                }
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleMcqClick(opt.id)}
                  className={`zine-btn w-full text-left px-4 py-3.5 rounded-2xl flex items-start gap-3.5 cursor-pointer disabled:cursor-default ${cardStyle}`}
                >
                  <span className="shrink-0 w-7 h-7 rounded-lg border-2 border-[var(--zine-border)] bg-[var(--zine-surface)] text-[var(--zine-ink)] font-mono text-xs font-bold flex items-center justify-center uppercase">
                    {opt.id}
                  </span>
                  <span
                    className={`flex-1 text-sm sm:text-[15px] leading-relaxed pt-0.5 ${
                      opt.isCode ? "font-mono font-semibold" : "font-medium"
                    }`}
                  >
                    {opt.label}
                  </span>
                  {!submitted && (
                    <span className="hidden sm:inline text-[10px] font-mono opacity-40 pt-1">
                      [{idx + 1}]
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}

        {/* 2. MULTI-SELECT CHECKBOX */}
        {question.type === "multi-select" && (
          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-[var(--zine-ink-muted)]">
              Pilih lebih dari satu opsi jika perlu, lalu klik Cek Jawaban:
            </p>
            <div className="grid grid-cols-1 gap-2.5">
              {question.options.map((opt) => {
                const checked = selectedMulti.includes(opt.id);
                const isRightOpt = question.correctOptionIds.includes(opt.id);
                let style = checked
                  ? "bg-[var(--zine-secondary)] text-[#1a0d16]"
                  : "bg-[var(--zine-surface)] hover:bg-[var(--zine-surface-alt)] text-[var(--zine-ink)]";

                if (submitted) {
                  if (isRightOpt) {
                    style = "bg-[#7BF1A8] text-[#0E241C]";
                  } else if (checked && !isRightOpt) {
                    style = "bg-[#FF4DA6]/25 text-[var(--zine-ink)]";
                  } else {
                    style = "bg-[var(--zine-surface)] opacity-60 text-[var(--zine-ink)]";
                  }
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
                    className={`zine-btn w-full text-left px-4 py-3 rounded-2xl flex items-start gap-3 cursor-pointer disabled:cursor-default ${style}`}
                  >
                    <span
                      className={`shrink-0 w-6 h-6 mt-0.5 rounded-md border-2 border-[var(--zine-border)] flex items-center justify-center ${
                        checked ? "bg-[var(--zine-primary)] text-white" : "bg-[var(--zine-surface)]"
                      }`}
                    >
                      {checked && <Check className="w-4 h-4 stroke-[3]" />}
                    </span>
                    <span
                      className={`text-sm leading-relaxed ${
                        opt.isCode ? "font-mono font-semibold" : "font-medium"
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
            {!submitted && (
              <div className="pt-2 flex justify-end">
                <button
                  type="button"
                  disabled={selectedMulti.length === 0}
                  onClick={handleMultiSubmit}
                  className="zine-btn px-5 py-2.5 rounded-xl font-bold text-sm cursor-pointer disabled:opacity-45"
                  style={{
                    backgroundColor: "var(--zine-primary)",
                    color: "var(--zine-primary-fg)",
                  }}
                >
                  Cek Pilihan ({selectedMulti.length})
                </button>
              </div>
            )}
          </div>
        )}

        {/* 3. PREDICT OUTPUT (TERMINAL INPUT) */}
        {question.type === "predict-output" && (
          <form onSubmit={handlePredictSubmit} className="space-y-3">
            {question.hint && (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowHint((v) => !v)}
                  className="text-xs font-mono underline decoration-dotted text-[var(--zine-ink-muted)] hover:text-[var(--zine-primary)] cursor-pointer"
                >
                  {showHint ? "Sembunyikan Hint" : "Butuh Hint?"}
                </button>
              </div>
            )}
            {showHint && question.hint && (
              <div className="rounded-xl border border-[var(--zine-border)]/40 bg-[var(--zine-tertiary)]/50 text-[var(--zine-ink)] px-3.5 py-2 text-xs">
                💡 {question.hint}
              </div>
            )}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1 flex items-center gap-2.5 rounded-2xl border-2 border-[var(--zine-border)] bg-[var(--zine-code-bg)] text-[var(--zine-code-fg)] px-4 py-3 font-mono text-sm">
                <span className="text-[#FF4DA6] font-bold select-none">&gt;&gt;&gt;</span>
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
                  className="zine-btn px-6 py-3 rounded-2xl font-bold text-sm cursor-pointer disabled:opacity-45 shrink-0"
                  style={{
                    backgroundColor: "var(--zine-primary)",
                    color: "var(--zine-primary-fg)",
                  }}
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

        {/* 5. SPOT THE BUG (CLICKABLE CODE LINES) */}
        {question.type === "spot-bug" && (
          <div
            className="rounded-2xl border-2 border-[var(--zine-border)] overflow-hidden font-mono text-sm"
            style={{
              backgroundColor: "var(--zine-code-bg)",
              color: "var(--zine-code-fg)",
            }}
          >
            <div className="px-4 py-2 border-b border-white/10 text-[11px] uppercase tracking-wider text-white/60 flex items-center justify-between">
              <span>Klik baris kode yang mengandung bug / error</span>
              <span>PYTHON 3</span>
            </div>
            <div className="py-2">
              {question.codeLines.map((line, idx) => {
                const isBug = idx === question.bugLineIndex;
                const isPicked = idx === selectedBugLine;
                let rowBg = "hover:bg-[#FF4DA6]/20 cursor-pointer";
                if (submitted) {
                  if (isBug) rowBg = "bg-[#7BF1A8]/25 text-[#7BF1A8] font-bold";
                  else if (isPicked) rowBg = "bg-[#FF4DA6]/30 text-[#FFB6D3]";
                  else rowBg = "opacity-55 cursor-default";
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitted}
                    onClick={() => handleSpotBugClick(idx)}
                    className={`w-full text-left px-4 py-2 flex items-center gap-4 transition ${rowBg}`}
                  >
                    <span className="w-5 text-right text-xs text-white/35 select-none">
                      {idx + 1}
                    </span>
                    <span className="whitespace-pre flex-1">{line}</span>
                    {submitted && isBug && (
                      <span className="text-[10px] uppercase px-2 py-0.5 rounded bg-[#7BF1A8] text-[#0E241C] font-bold">
                        BUG DI SINI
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
          <div className="grid grid-cols-2 gap-4">
            {[
              { val: true, title: "BENAR", sub: "True" },
              { val: false, title: "SALAH", sub: "False" },
            ].map((item) => {
              const isPicked = selectedTF === item.val;
              const isRight = item.val === question.correctAnswer;
              let style =
                "bg-[var(--zine-surface)] hover:bg-[var(--zine-surface-alt)] text-[var(--zine-ink)]";
              if (submitted) {
                if (isRight) style = "bg-[#7BF1A8] text-[#0E241C]";
                else if (isPicked) style = "bg-[#FF4DA6]/25 text-[var(--zine-ink)]";
                else style = "bg-[var(--zine-surface)] opacity-55";
              }
              return (
                <button
                  key={item.title}
                  type="button"
                  disabled={submitted}
                  onClick={() => handleTFClick(item.val)}
                  className={`zine-btn py-5 px-4 rounded-2xl text-center cursor-pointer disabled:cursor-default ${style}`}
                >
                  <div className="font-display text-2xl font-black tracking-tight">
                    {item.title}
                  </div>
                  <div className="font-mono text-xs opacity-65 mt-0.5">
                    {item.sub}
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* EXPLANATION DRAWER */}
        {submitted && (
          <ExplanationCard
            isCorrect={isCorrect}
            explanation={question.explanation}
            correctLabel={getCorrectLabel()}
            onNext={onNext}
          />
        )}
      </div>

      {/* Bottom Endless Navigation Bar */}
      <div className="mt-5 flex items-center justify-between gap-3 px-1">
        <button
          type="button"
          disabled={!canGoPrev}
          onClick={onPrev}
          className="zine-btn inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-[var(--zine-surface)] text-[var(--zine-ink)] font-semibold text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <ArrowLeft className="w-4 h-4" /> Sebelumnya
        </button>

        <div className="hidden sm:flex items-center gap-1.5 font-mono text-xs text-[var(--zine-ink-muted)]">
          <InfinityIcon className="w-4 h-4 text-[var(--zine-primary)]" />
          <span>Mode Endless • Tekan</span>
          <kbd className="px-1.5 py-0.5 rounded border border-[var(--zine-border)]/40 bg-[var(--zine-surface)] text-[10px]">
            →
          </kbd>
          <span>untuk lanjut</span>
        </div>

        <button
          type="button"
          onClick={onNext}
          className="zine-btn inline-flex items-center gap-2 px-6 py-2.5 rounded-2xl font-bold text-sm cursor-pointer"
          style={{
            backgroundColor: "var(--zine-primary)",
            color: "var(--zine-primary-fg)",
          }}
        >
          {submitted ? "Next Soal" : "Skip / Next"}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </article>
  );
}
