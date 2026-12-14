"use client";

import React, { useState } from "react";
import { AlertTriangle, ArrowRight } from "lucide-react";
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
          className="font-mono text-[0.88em] px-1.5 py-0.5 rounded bg-[var(--zine-surface-tint)] text-[var(--zine-ink)] font-medium"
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

export function ModulesView({ onDrillTopic }: ModulesViewProps) {
  const [activeId, setActiveId] = useState<TopicId>("loops");
  const activeModule =
    LEARNING_MODULES.find((m) => m.id === activeId) || LEARNING_MODULES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-56px)] animate-spread">
      {/* Left Ruled Editorial Index */}
      <aside className="lg:col-span-4 xl:col-span-3 lg:border-r border-[var(--zine-hairline)] p-6 sm:p-8 lg:sticky lg:top-14 lg:h-[calc(100vh-56px)] overflow-y-auto">
        <div className="flex items-baseline justify-between pb-4 rule-b mb-2">
          <h2 className="font-serif italic text-2xl font-bold text-[var(--zine-ink)]">
            Daftar Materi
          </h2>
          <span className="font-mono text-xs text-[var(--zine-ink-muted)] tabular-nums">
            8 Bab
          </span>
        </div>

        <nav className="divide-y divide-[var(--zine-hairline)]">
          {LEARNING_MODULES.map((mod) => {
            const isActive = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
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
                  <div className="text-[11px] text-[var(--zine-ink-muted)] mt-0.5">
                    {mod.examWeight}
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
        className="lg:col-span-8 xl:col-span-9 px-6 sm:px-10 lg:px-14 py-8 sm:py-12 max-w-4xl animate-spread space-y-10"
      >
        <header className="pb-8 rule-b space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-serif italic text-sm text-[var(--zine-accent)] font-semibold">
              Bab {activeModule.issueNumber} · Bobot {activeModule.examWeight}
            </span>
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

          <h1 className="font-display text-3xl sm:text-4xl font-extrabold leading-tight tracking-[-0.025em] text-[var(--zine-ink)]">
            {activeModule.title}
          </h1>
          <p className="text-base text-[var(--zine-ink-muted)] leading-relaxed max-w-[65ch]">
            {renderInline(activeModule.summary)}
          </p>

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

        <div className="space-y-12">
          {activeModule.sections.map((sec, idx) => (
            <section
              key={idx}
              id={`sec-${activeModule.id}-${idx}`}
              className="space-y-4 scroll-mt-20"
            >
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--zine-ink)] tracking-[-0.015em]">
                {sec.heading}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--zine-ink)]/90 max-w-[68ch] whitespace-pre-line">
                {renderInline(sec.body)}
              </p>

              {sec.code && <CodeBlock code={sec.code} label="Contoh UAS" />}

              {sec.output && (
                <div className="rounded-lg bg-[var(--zine-surface-tint)]/75 px-4 py-3 font-mono text-xs">
                  <div className="text-[10px] uppercase tracking-widest text-[var(--zine-ink-muted)] mb-1">
                    Output Terminal
                  </div>
                  <pre className="whitespace-pre-wrap text-[var(--zine-ink)] font-medium">
                    {sec.output}
                  </pre>
                </div>
              )}

              {sec.trap && (
                <div className="rounded-lg bg-[var(--zine-surface-tint)] px-4 py-3 text-xs leading-relaxed text-[var(--zine-ink)] flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-[var(--zine-accent)]" />
                  <div>
                    <span className="font-bold mr-1.5">Hati-hati:</span>
                    {renderInline(sec.trap)}
                  </div>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Ruled Cheat-Sheet Table */}
        <section className="pt-8 rule-t space-y-4">
          <h2 className="font-serif italic text-2xl font-bold text-[var(--zine-ink)]">
            Poin penting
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
            Latihan soal {activeModule.title}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </article>
    </div>
  );
}
