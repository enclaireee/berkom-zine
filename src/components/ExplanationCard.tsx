"use client";

import React from "react";
import { CheckCircle2, XCircle, Sparkles, AlertTriangle, ArrowRight } from "lucide-react";
import { QuestionExplanation } from "@/types/quiz";

interface ExplanationCardProps {
  isCorrect: boolean;
  explanation: QuestionExplanation;
  correctLabel?: string;
  onNext: () => void;
}

export function ExplanationCard({
  isCorrect,
  explanation,
  correctLabel,
  onNext,
}: ExplanationCardProps) {
  return (
    <div
      className="animate-zine-enter mt-5 rounded-2xl border-2 border-[var(--zine-border)] p-5 space-y-4"
      style={{
        backgroundColor: "var(--zine-surface-alt)",
        boxShadow: "4px 4px 0px var(--zine-border)",
      }}
    >
      {/* Status Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          {isCorrect ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[var(--zine-border)] bg-[#7BF1A8] text-[#0E241C] font-bold text-xs uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" /> Benar Banget!
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-[var(--zine-border)] bg-[#FF4DA6] text-white font-bold text-xs uppercase tracking-wider">
              <XCircle className="w-4 h-4" /> Belum Tepat — Yuk Pelajari!
            </span>
          )}
          {!isCorrect && correctLabel && (
            <span className="text-xs font-mono font-semibold text-[var(--zine-ink)]">
              Jawaban:{" "}
              <code className="px-1.5 py-0.5 rounded bg-[var(--zine-surface)] border border-[var(--zine-border)]">
                {correctLabel}
              </code>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="zine-btn inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl font-bold text-xs cursor-pointer"
          style={{
            backgroundColor: "var(--zine-primary)",
            color: "var(--zine-primary-fg)",
          }}
        >
          Soal Berikutnya <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Main Summary */}
      <p className="text-sm leading-relaxed text-[var(--zine-ink)]">
        {explanation.summary}
      </p>

      {/* Step-by-Step Trace Table */}
      {explanation.traceTable && (
        <div className="rounded-xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface)] overflow-hidden">
          <div className="px-3.5 py-2 border-b-2 border-[var(--zine-border)] bg-[var(--zine-secondary)] text-[#1a0d16] font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Step-by-Step Trace Table
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left font-mono text-xs">
              <thead>
                <tr className="border-b border-[var(--zine-border)]/20 bg-[var(--zine-surface-alt)]/60">
                  {explanation.traceTable.headers.map((h, i) => (
                    <th key={i} className="px-3 py-2 font-bold text-[var(--zine-ink)]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {explanation.traceTable.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b last:border-b-0 border-[var(--zine-border)]/15"
                  >
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-3 py-1.5 text-[var(--zine-ink)]">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* UAS Trap Callout */}
      {explanation.uasTrap && (
        <div className="rounded-xl border-2 border-[var(--zine-border)] bg-[var(--zine-tertiary)] text-[#1a0d16] px-3.5 py-2.5 text-xs leading-relaxed flex items-start gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
          <div>
            <span className="font-bold uppercase tracking-wider mr-1.5">
              Jebakan UAS:
            </span>
            {explanation.uasTrap}
          </div>
        </div>
      )}

      {/* Key Takeaway */}
      {explanation.keyTakeaway && (
        <div className="text-xs font-mono text-[var(--zine-ink-muted)] border-l-4 border-[var(--zine-primary)] pl-3">
          {explanation.keyTakeaway}
        </div>
      )}
    </div>
  );
}
