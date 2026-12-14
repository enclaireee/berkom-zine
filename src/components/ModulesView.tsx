"use client";

import React, { useState } from "react";
import { AlertTriangle, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { LEARNING_MODULES } from "@/data/modules";
import { TopicId } from "@/types/quiz";
import { CodeBlock } from "@/components/CodeBlock";

interface ModulesViewProps {
  onDrillTopic: (topic: TopicId) => void;
}

export function ModulesView({ onDrillTopic }: ModulesViewProps) {
  const [activeId, setActiveId] = useState<TopicId>("loops");
  const activeModule =
    LEARNING_MODULES.find((m) => m.id === activeId) || LEARNING_MODULES[0];

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-start animate-zine-enter">
      {/* Left Magazine Table of Contents */}
      <aside className="lg:col-span-4 zine-card rounded-3xl p-4 sm:p-5 space-y-3 lg:sticky lg:top-24">
        <div className="flex items-center justify-between pb-3 border-b-2 border-[var(--zine-border)]/20">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[var(--zine-primary)]" />
            <span className="font-mono text-xs font-bold uppercase tracking-widest">
              Daftar Edisi Materi
            </span>
          </div>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-[var(--zine-tertiary)] text-[#1a0d16] font-bold">
            8 BAB UAS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
          {LEARNING_MODULES.map((mod) => {
            const isActive = mod.id === activeModule.id;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveId(mod.id)}
                className={`w-full text-left px-3.5 py-3 rounded-2xl border-2 transition cursor-pointer flex items-center gap-3 ${
                  isActive
                    ? "border-[var(--zine-border)] bg-[var(--zine-primary)] text-[var(--zine-primary-fg)] shadow-[3px_3px_0px_var(--zine-border)]"
                    : "border-transparent hover:border-[var(--zine-border)]/40 bg-[var(--zine-surface-alt)]/55 text-[var(--zine-ink)]"
                }`}
              >
                <span
                  className={`font-display italic font-black text-lg w-7 shrink-0 ${
                    isActive ? "opacity-100" : "text-[var(--zine-primary)]"
                  }`}
                >
                  {mod.issueNumber}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-sm truncate">{mod.title}</div>
                  <div
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      isActive ? "opacity-85" : "text-[var(--zine-ink-muted)]"
                    }`}
                  >
                    {mod.examWeight}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Editorial Article Spread */}
      <section
        key={activeModule.id}
        className="lg:col-span-8 zine-card rounded-3xl p-6 sm:p-8 space-y-6 animate-zine-enter"
      >
        {/* Editorial Hero Header */}
        <div className="border-b-2 border-[var(--zine-border)] pb-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full border-2 border-[var(--zine-border)] bg-[var(--zine-secondary)] text-[#1a0d16] font-mono text-[11px] font-bold uppercase tracking-wider">
                ISSUE {activeModule.issueNumber} // {activeModule.accentTag}
              </span>
              <span className="px-3 py-1 rounded-full border-2 border-[var(--zine-border)] bg-[var(--zine-tertiary)] text-[#1a0d16] font-mono text-[11px] font-bold">
                Bobot {activeModule.examWeight}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onDrillTopic(activeModule.id)}
              className="zine-btn inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-bold text-xs cursor-pointer"
              style={{
                backgroundColor: "var(--zine-primary)",
                color: "var(--zine-primary-fg)",
              }}
            >
              Drill Bab Ini <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-black leading-tight text-[var(--zine-ink)]">
            {activeModule.title}
          </h1>
          <p className="text-sm sm:text-base text-[var(--zine-ink-muted)] leading-relaxed">
            {activeModule.summary}
          </p>
        </div>

        {/* Article Sections */}
        <div className="space-y-7">
          {activeModule.sections.map((sec, idx) => (
            <div key={idx} className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[var(--zine-ink)] flex items-baseline gap-2.5">
                <span className="font-mono text-xs px-2 py-0.5 rounded bg-[var(--zine-surface-alt)] border border-[var(--zine-border)]/30 text-[var(--zine-primary)]">
                  0{idx + 1}
                </span>
                {sec.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--zine-ink)]/90">
                {sec.body}
              </p>

              {sec.code && <CodeBlock code={sec.code} label="CONTOH UAS" />}

              {sec.output && (
                <div className="rounded-xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface-alt)] px-4 py-2.5 font-mono text-xs">
                  <span className="uppercase tracking-wider text-[10px] font-bold text-[var(--zine-primary)] block mb-1">
                    Output Terminal:
                  </span>
                  <pre className="whitespace-pre-wrap text-[var(--zine-ink)] font-semibold">
                    {sec.output}
                  </pre>
                </div>
              )}

              {sec.trap && (
                <div className="rounded-xl border-2 border-[var(--zine-border)] bg-[var(--zine-tertiary)] text-[#1a0d16] px-4 py-3 text-xs leading-relaxed flex items-start gap-2.5">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold uppercase tracking-wider mr-1.5">
                      Jebakan UAS:
                    </span>
                    {sec.trap}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Cheat Sheet Box */}
        <div className="rounded-2xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface-alt)] p-5 space-y-3">
          <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[var(--zine-primary)]">
            <Sparkles className="w-4 h-4" /> Cheat-Sheet Cepat Bab Ini
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {activeModule.cheatSheet.map((item, i) => (
              <div
                key={i}
                className="rounded-xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface)] p-3"
              >
                <div className="font-mono text-xs font-bold text-[var(--zine-primary)] mb-1">
                  {item.term}
                </div>
                <div className="text-xs text-[var(--zine-ink)] leading-relaxed">
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="pt-2 flex justify-end">
          <button
            type="button"
            onClick={() => onDrillTopic(activeModule.id)}
            className="zine-btn inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm cursor-pointer"
            style={{
              backgroundColor: "var(--zine-primary)",
              color: "var(--zine-primary-fg)",
            }}
          >
            Mulai Drilling Soal {activeModule.title}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
}
