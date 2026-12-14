"use client";

import React from "react";
import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  ArrowRight,
  Table2,
} from "lucide-react";
import { QuestionExplanation } from "@/types/quiz";

interface ExplanationCardProps {
  isCorrect: boolean;
  explanation: QuestionExplanation;
  correctLabel?: string;
  onNext: () => void;
}

function renderInlineCode(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-[var(--zine-surface-tint)] text-[var(--zine-ink)] font-medium"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export function ExplanationCard({
  isCorrect,
  explanation,
  correctLabel,
  onNext,
}: ExplanationCardProps) {
  return (
    <section className="animate-spread mt-8 pt-6 rule-t space-y-5">
      {/* Status & Next Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-3">
          {isCorrect ? (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: "var(--zine-ok-tint)",
                color: "var(--zine-ok)",
              }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" /> Bener!
            </span>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: "var(--zine-err-tint)",
                color: "var(--zine-err)",
              }}
            >
              <XCircle className="w-3.5 h-3.5" /> Kurang tepat
            </span>
          )}

          {!isCorrect && correctLabel && (
            <span className="text-xs text-[var(--zine-ink-muted)]">
              Jawaban tepat:{" "}
              <code className="font-mono font-semibold text-[var(--zine-ink)] bg-[var(--zine-surface-tint)] px-2 py-0.5 rounded">
                {correctLabel}
              </code>
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--zine-accent)] hover:underline underline-offset-4 cursor-pointer"
        >
          Soal selanjutnya <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Editorial Explanation Copy */}
      <p className="text-[15px] leading-relaxed text-[var(--zine-ink)] max-w-[68ch]">
        {renderInlineCode(explanation.summary)}
      </p>

      {/* Step-by-Step Trace Table */}
      {explanation.traceTable && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--zine-ink-muted)]">
            <Table2 className="w-3.5 h-3.5 text-[var(--zine-accent)]" />
            <span>Alur nilainya</span>
          </div>
          <div className="overflow-x-auto rounded-lg rule-all bg-[var(--zine-surface)]">
            <table className="w-full text-left font-mono text-xs tabular-nums">
              <thead>
                <tr className="rule-b bg-[var(--zine-surface-tint)]/60">
                  {explanation.traceTable.headers.map((h, i) => (
                    <th
                      key={i}
                      className="px-3.5 py-2.5 font-semibold text-[var(--zine-ink)]"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {explanation.traceTable.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="border-b last:border-b-0 border-[var(--zine-hairline)]"
                  >
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className="px-3.5 py-2 text-[var(--zine-ink)]"
                      >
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

      {/* UAS Trap Highlight */}
      {explanation.uasTrap && (
        <div className="rounded-lg bg-[var(--zine-surface-tint)] px-4 py-3 text-xs leading-relaxed text-[var(--zine-ink)] flex items-start gap-2.5 max-w-[68ch]">
          <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--zine-accent)]" />
          <div>
            <span className="font-bold mr-1.5">Hati-hati:</span>
            {explanation.uasTrap}
          </div>
        </div>
      )}

      {/* Key Takeaway */}
      {explanation.keyTakeaway && (
        <p className="text-xs text-[var(--zine-ink-muted)] max-w-[68ch]">
          <span className="font-semibold text-[var(--zine-ink)]">Catatan: </span>
          {explanation.keyTakeaway}
        </p>
      )}
    </section>
  );
}
