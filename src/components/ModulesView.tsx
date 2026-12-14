"use client";

import React, { useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  HelpCircle,
  Lightbulb,
  XCircle,
} from "lucide-react";
import { LEARNING_MODULES } from "@/data/modules";
import { TopicId } from "@/types/quiz";
import { CodeBlock } from "@/components/CodeBlock";

interface ModulesViewProps {
  onDrillTopic: (topic: TopicId) => void;
}

function renderInline(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("`") && part.endsWith("`") && part.length > 2) {
      return (
        <code
          key={i}
          className="font-mono text-[0.87em] px-1.5 py-0.5 rounded bg-[var(--zine-surface-tint)] text-[var(--zine-ink)] font-medium"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-bold text-[var(--zine-ink)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function QuickCheckBox({
  question,
  answer,
}: {
  question: string;
  answer: string;
}) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="rounded-xl rule-all bg-[var(--zine-surface)]/80 overflow-hidden">
      <div className="px-4 sm:px-5 py-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[var(--zine-accent)]">
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Coba tebak dulu</span>
          </div>
          <button
            type="button"
            onClick={() => setRevealed((prev) => !prev)}
            aria-expanded={revealed}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full rule-all text-[var(--zine-ink)] hover:bg-[var(--zine-surface-tint)] transition cursor-pointer"
          >
            <span>{revealed ? "Sembunyikan jawaban" : "Lihat jawaban"}</span>
            <ChevronDown
              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                revealed ? "rotate-180" : ""
              }`}
            />
          </button>
        </div>

        <p className="text-[14.5px] leading-relaxed text-[var(--zine-ink)] font-medium whitespace-pre-line">
          {renderInline(question)}
        </p>
      </div>

      {revealed && (
        <div className="rule-t bg-[var(--zine-surface-tint)]/55 px-4 sm:px-5 py-3.5 text-[14px] leading-relaxed text-[var(--zine-ink)]/95 whitespace-pre-line">
          <span className="font-mono text-[11px] uppercase tracking-wider font-bold text-[var(--zine-accent)] block mb-1">
            Pembahasan
          </span>
          {renderInline(answer)}
        </div>
      )}
    </div>
  );
}

export function ModulesView({ onDrillTopic }: ModulesViewProps) {
  const [activeId, setActiveId] = useState<TopicId>("loops");
  const activeModule =
    LEARNING_MODULES.find((m) => m.id === activeId) || LEARNING_MODULES[0];

  const handleSelectModule = (id: TopicId) => {
    setActiveId(id);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-56px)] animate-spread">
      {/* Left Ruled Editorial Index */}
      <aside className="lg:col-span-4 xl:col-span-3 lg:border-r border-[var(--zine-hairline)] p-6 sm:p-8 lg:sticky lg:top-14 lg:h-[calc(100vh-56px)] overflow-y-auto">
        <div className="flex items-baseline justify-between pb-4 rule-b mb-2">
          <h2 className="font-serif italic text-2xl font-bold text-[var(--zine-ink)]">
            Daftar Materi
          </h2>
          <span className="font-mono text-xs text-[var(--zine-ink-muted)] tabular-nums">
            {LEARNING_MODULES.length} Bab
          </span>
        </div>

        <nav className="divide-y divide-[var(--zine-hairline)]">
          {LEARNING_MODULES.map((mod) => {
            const isActive = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleSelectModule(mod.id)}
                className={`w-full text-left py-3.5 px-2 flex items-baseline gap-3.5 transition-colors cursor-pointer ${
                  isActive
                    ? "text-[var(--zine-accent)]"
                    : "text-[var(--zine-ink)] hover:text-[var(--zine-accent)]"
                }`}
              >
                <span className="font-serif italic text-lg font-bold w-6 shrink-0 tabular-nums opacity-75">
                  {mod.issueNumber}
                </span>
                <div className="min-w-0 flex-1">
                  <div
                    className={`text-sm leading-snug ${
                      isActive ? "font-bold" : "font-medium"
                    }`}
                  >
                    {mod.title}
                  </div>
                  <div className="text-[11px] text-[var(--zine-ink-muted)] mt-0.5 flex items-center gap-1.5 flex-wrap">
                    <span>{mod.examWeight}</span>
                    {mod.readingMinutes && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>~{mod.readingMinutes} mnt</span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Right Editorial Feature Spread */}
      <article
        key={activeModule.id}
        className="lg:col-span-8 xl:col-span-9 px-6 sm:px-10 lg:px-14 py-8 sm:py-12 max-w-4xl animate-spread space-y-12"
      >
        <header className="pb-8 rule-b space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="font-serif italic text-[var(--zine-accent)] font-semibold">
                Bab {activeModule.issueNumber} · Bobot {activeModule.examWeight}
              </span>
              {activeModule.readingMinutes && (
                <span className="inline-flex items-center gap-1 text-xs font-mono text-[var(--zine-ink-muted)] tabular-nums">
                  <span aria-hidden="true">·</span>
                  <Clock className="w-3.5 h-3.5" />~{activeModule.readingMinutes}{" "}
                  menit baca
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={() => onDrillTopic(activeModule.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition hover:opacity-92 cursor-pointer"
              style={{
                backgroundColor: "var(--zine-accent)",
                color: "var(--zine-accent-fg)",
              }}
            >
              Latihan bab ini <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2.5">
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight tracking-[-0.025em] text-[var(--zine-ink)]">
              {activeModule.title}
            </h1>
            <p className="text-base text-[var(--zine-ink-muted)] leading-relaxed max-w-[65ch]">
              {renderInline(activeModule.summary)}
            </p>
          </div>

          {/* Warm Opening Intro Paragraphs */}
          {activeModule.introParagraphs &&
            activeModule.introParagraphs.length > 0 && (
              <div className="pt-3 rule-t space-y-3.5 max-w-[66ch]">
                {activeModule.introParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="text-[15.5px] leading-[1.8] text-[var(--zine-ink)]/90"
                  >
                    {renderInline(para)}
                  </p>
                ))}
              </div>
            )}

          {/* Quick Jump Sub-chapter Links */}
          <div className="pt-2 flex flex-wrap gap-2">
            {activeModule.sections.map((sec, idx) => (
              <a
                key={idx}
                href={`#sec-${activeModule.id}-${idx}`}
                className="text-xs px-3 py-1 rounded-full rule-all text-[var(--zine-ink-muted)] hover:text-[var(--zine-ink)] hover:bg-[var(--zine-surface-tint)] transition"
              >
                {sec.heading}
              </a>
            ))}
          </div>
        </header>

        {/* Textbook Chapter Sections */}
        <div className="space-y-14">
          {activeModule.sections.map((sec, idx) => {
            const bodyParagraphs =
              sec.paragraphs && sec.paragraphs.length > 0
                ? sec.paragraphs
                : sec.body
                  ? [sec.body]
                  : [];

            return (
              <section
                key={idx}
                id={`sec-${activeModule.id}-${idx}`}
                className="space-y-5 scroll-mt-20"
              >
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zine-ink)] tracking-[-0.015em]">
                  {sec.heading}
                </h2>

                {/* Flowing Multi-Paragraph Narrative */}
                {bodyParagraphs.length > 0 && (
                  <div className="space-y-3.5 max-w-[68ch]">
                    {bodyParagraphs.map((para, pIdx) => (
                      <p
                        key={pIdx}
                        className="text-[15.5px] leading-[1.8] text-[var(--zine-ink)]/90 whitespace-pre-line"
                      >
                        {renderInline(para)}
                      </p>
                    ))}
                  </div>
                )}

                {/* Editorial Analogy Callout */}
                {sec.analogy && (
                  <aside className="border-l-2 border-[var(--zine-accent)] bg-[var(--zine-surface-tint)]/50 rounded-r-xl px-4 sm:px-5 py-4 space-y-1.5 max-w-[68ch]">
                    <div className="flex items-center gap-2 text-[var(--zine-accent)]">
                      <Lightbulb className="w-4 h-4 shrink-0" />
                      <span className="font-serif italic font-bold text-[15px] text-[var(--zine-ink)]">
                        {sec.analogy.title}
                      </span>
                    </div>
                    <p className="text-[14.5px] leading-[1.75] text-[var(--zine-ink)]/90 whitespace-pre-line">
                      {renderInline(sec.analogy.text)}
                    </p>
                  </aside>
                )}

                {/* Code Block + Optional Caption */}
                {sec.code && (
                  <figure className="space-y-2">
                    <CodeBlock code={sec.code} label="Contoh Kode" />
                    {sec.codeCaption && (
                      <figcaption className="text-xs italic text-[var(--zine-ink-muted)] leading-relaxed px-1">
                        {renderInline(sec.codeCaption)}
                      </figcaption>
                    )}
                  </figure>
                )}

                {/* Terminal Output */}
                {sec.output && (
                  <div className="rounded-xl bg-[var(--zine-surface-tint)]/75 rule-all px-4 py-3 font-mono text-xs">
                    <div className="text-[10px] uppercase tracking-widest text-[var(--zine-ink-muted)] mb-1">
                      Output Terminal
                    </div>
                    <pre className="whitespace-pre-wrap text-[var(--zine-ink)] font-medium leading-relaxed">
                      {sec.output}
                    </pre>
                  </div>
                )}

                {/* Crisp Monospace Editorial Trace Table */}
                {sec.traceTable && (
                  <div className="space-y-2">
                    <div className="text-[11px] font-mono uppercase tracking-widest text-[var(--zine-ink-muted)]">
                      Tabel Tracing (Langkah demi Langkah)
                    </div>
                    <div className="overflow-x-auto rounded-xl rule-all bg-[var(--zine-surface)]/80">
                      <table className="w-full text-left border-collapse font-mono text-xs tabular-nums">
                        <thead>
                          <tr className="bg-[var(--zine-surface-tint)]/70 rule-b">
                            {sec.traceTable.headers.map((header, hIdx) => (
                              <th
                                key={hIdx}
                                className="px-3.5 py-2.5 font-semibold text-[var(--zine-ink)] whitespace-nowrap"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--zine-hairline)]">
                          {sec.traceTable.rows.map((row, rIdx) => (
                            <tr
                              key={rIdx}
                              className="hover:bg-[var(--zine-surface-tint)]/35 transition-colors"
                            >
                              {row.map((cell, cIdx) => (
                                <td
                                  key={cIdx}
                                  className="px-3.5 py-2.5 text-[var(--zine-ink)]/90 whitespace-nowrap"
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

                {/* 2-Column Salah vs Benar Comparison */}
                {sec.wrongVsRight && (
                  <div className="rounded-xl rule-all overflow-hidden bg-[var(--zine-surface)]/85">
                    <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--zine-hairline)]">
                      {/* Salah */}
                      <div className="flex flex-col">
                        <div
                          className="px-4 py-2 flex items-center gap-1.5 text-xs font-semibold rule-b"
                          style={{
                            backgroundColor: "var(--zine-err-tint)",
                            color: "var(--zine-err)",
                          }}
                        >
                          <XCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>Salah</span>
                        </div>
                        <pre className="p-4 font-mono text-[12.5px] leading-relaxed text-[var(--zine-ink)] whitespace-pre-wrap overflow-x-auto flex-1">
                          {sec.wrongVsRight.wrong}
                        </pre>
                      </div>

                      {/* Benar */}
                      <div className="flex flex-col">
                        <div
                          className="px-4 py-2 flex items-center gap-1.5 text-xs font-semibold rule-b"
                          style={{
                            backgroundColor: "var(--zine-ok-tint)",
                            color: "var(--zine-ok)",
                          }}
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span>Benar</span>
                        </div>
                        <pre className="p-4 font-mono text-[12.5px] leading-relaxed text-[var(--zine-ink)] whitespace-pre-wrap overflow-x-auto flex-1">
                          {sec.wrongVsRight.right}
                        </pre>
                      </div>
                    </div>

                    <div className="rule-t bg-[var(--zine-surface-tint)]/40 px-4 py-3 text-[13.5px] leading-relaxed text-[var(--zine-ink)]/90">
                      <span className="font-bold text-[var(--zine-ink)] mr-1.5">
                        Kenapa?
                      </span>
                      {renderInline(sec.wrongVsRight.why)}
                    </div>
                  </div>
                )}

                {/* UAS Trap Callout */}
                {sec.trap && (
                  <div className="rounded-xl bg-[var(--zine-surface-tint)] px-4 py-3.5 text-[13.5px] leading-relaxed text-[var(--zine-ink)] flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--zine-accent)]" />
                    <div>
                      <span className="font-bold mr-1.5">Jebakan UAS:</span>
                      {renderInline(sec.trap)}
                    </div>
                  </div>
                )}

                {/* Interactive Quick Check */}
                {sec.quickCheck && (
                  <QuickCheckBox
                    question={sec.quickCheck.question}
                    answer={sec.quickCheck.answer}
                  />
                )}
              </section>
            );
          })}
        </div>

        {/* Ruled Cheat-Sheet Table */}
        <section className="pt-8 rule-t space-y-4">
          <h2 className="font-serif italic text-2xl font-bold text-[var(--zine-ink)]">
            Ringkasan bab
          </h2>
          <dl className="divide-y divide-[var(--zine-hairline)] rule-t rule-b">
            {activeModule.cheatSheet.map((item, i) => (
              <div
                key={i}
                className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
              >
                <dt className="sm:col-span-4 font-mono text-xs font-semibold text-[var(--zine-accent)]">
                  {item.term}
                </dt>
                <dd className="sm:col-span-8 text-sm text-[var(--zine-ink)] leading-relaxed">
                  {renderInline(item.detail)}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={() => onDrillTopic(activeModule.id)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition hover:opacity-92 cursor-pointer"
            style={{
              backgroundColor: "var(--zine-accent)",
              color: "var(--zine-accent-fg)",
            }}
          >
            Latihan bab ini
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </article>
    </div>
  );
}
