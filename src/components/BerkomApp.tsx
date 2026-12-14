"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import {
  Palette,
  Shuffle,
  BookOpen,
  Zap,
  Filter,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { ZINE_THEMES, applyZineTheme } from "@/lib/themes";
import { AbstractCanvas } from "@/components/AbstractCanvas";
import { QuestionStage, QUESTION_TYPE_META } from "@/components/QuestionStage";
import { ModulesView } from "@/components/ModulesView";
import { TOPIC_LABELS } from "@/data/modules";
import { getNextEndlessQuestion, QuestionFilter } from "@/lib/questionGenerator";
import { QuizQuestion, TopicId, QuestionType } from "@/types/quiz";
import { usePyodide } from "@/hooks/usePyodide";
import { CURATED_QUESTIONS } from "@/data/curatedQuestions";

type AppView = "drill" | "modules";

export function BerkomApp() {
  const [view, setView] = useState<AppView>("drill");

  // Theme & Abstract Art State
  const [themeIndex, setThemeIndex] = useState(0);
  const [autoShiftTheme, setAutoShiftTheme] = useState(true);
  const [artSeed, setArtSeed] = useState(1);
  const [showThemeMenu, setShowThemeMenu] = useState(false);

  // Filter State
  const [filter, setFilter] = useState<QuestionFilter>({
    topic: "all",
    type: "all",
  });
  const [showFilters, setShowFilters] = useState(false);

  // Endless Queue History
  const [history, setHistory] = useState<QuizQuestion[]>(() => [
    CURATED_QUESTIONS[0],
  ]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const seenIdsRef = useRef<Set<string>>(new Set([CURATED_QUESTIONS[0].id]));

  // Relaxed Single-Session Stats (No Timer!)
  const [answeredMap, setAnsweredMap] = useState<Record<string, boolean>>({});

  // Pyodide Python Runner (on-demand + ready whenever Code Editor runs)
  const { status: pyStatus, runPython } = usePyodide(false);

  const activeTheme = ZINE_THEMES[themeIndex];
  const currentQuestion = history[currentIdx];

  useEffect(() => {
    applyZineTheme(activeTheme);
  }, [activeTheme]);

  // Apply a fresh filter and immediately load a matching question
  const applyFilter = useCallback(
    (nextFilter: QuestionFilter) => {
      setFilter(nextFilter);
      const q = getNextEndlessQuestion(
        seenIdsRef.current,
        nextFilter,
        history.length + 1
      );
      seenIdsRef.current.add(q.id);
      setHistory((prev) => [...prev.slice(0, currentIdx + 1), q]);
      setCurrentIdx((prev) => prev + 1);
      setArtSeed((s) => s + 1);
      if (autoShiftTheme) {
        setThemeIndex((idx) => (idx + 1) % ZINE_THEMES.length);
      }
    },
    [autoShiftTheme, currentIdx, history.length]
  );

  const handleNext = useCallback(() => {
    if (currentIdx < history.length - 1) {
      setCurrentIdx((idx) => idx + 1);
    } else {
      const nextQ = getNextEndlessQuestion(
        seenIdsRef.current,
        filter,
        history.length
      );
      seenIdsRef.current.add(nextQ.id);
      setHistory((prev) => [...prev, nextQ]);
      setCurrentIdx((idx) => idx + 1);
    }

    setArtSeed((s) => s + 1);
    if (autoShiftTheme) {
      setThemeIndex((idx) => (idx + 1) % ZINE_THEMES.length);
    }
  }, [autoShiftTheme, currentIdx, filter, history.length]);

  const handlePrev = useCallback(() => {
    if (currentIdx > 0) {
      setCurrentIdx((idx) => idx - 1);
      setArtSeed((s) => Math.max(1, s - 1));
    }
  }, [currentIdx]);

  const handleAnswered = useCallback((questionId: string, isCorrect: boolean) => {
    setAnsweredMap((prev) => {
      if (questionId in prev) return prev;
      return { ...prev, [questionId]: isCorrect };
    });
  }, []);

  const handleDrillTopic = useCallback(
    (topic: TopicId) => {
      setView("drill");
      applyFilter({ topic, type: "all" });
    },
    [applyFilter]
  );

  const totalAnswered = Object.keys(answeredMap).length;
  const totalCorrect = Object.values(answeredMap).filter(Boolean).length;

  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Generative Abstract Pinky Magazine Background */}
      <AbstractCanvas
        theme={activeTheme}
        seed={artSeed}
        issueNumber={currentIdx + 1}
      />

      {/* Editorial Masthead Header */}
      <header className="sticky top-0 z-30 backdrop-blur-md bg-[var(--zine-paper)]/85 border-b-2 border-[var(--zine-border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Brand Masthead */}
          <button
            type="button"
            onClick={() => setView("drill")}
            className="flex items-baseline gap-2 cursor-pointer group"
          >
            <span className="font-display italic font-black text-2xl sm:text-3xl tracking-tight text-[var(--zine-ink)]">
              BERKOM
            </span>
            <span
              className="px-2 py-0.5 rounded-md border-2 border-[var(--zine-border)] font-mono text-[10px] font-black uppercase tracking-widest -rotate-3 group-hover:rotate-0 transition-transform"
              style={{
                backgroundColor: "var(--zine-primary)",
                color: "var(--zine-primary-fg)",
              }}
            >
              ZINE
            </span>
          </button>

          {/* Center Navigation Tabs */}
          <nav className="flex items-center gap-1.5 p-1 rounded-2xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface)]">
            <button
              type="button"
              onClick={() => setView("drill")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                view === "drill"
                  ? "bg-[var(--zine-primary)] text-[var(--zine-primary-fg)]"
                  : "text-[var(--zine-ink)] hover:bg-[var(--zine-surface-alt)]"
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Drilling</span>
            </button>
            <button
              type="button"
              onClick={() => setView("modules")}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer ${
                view === "modules"
                  ? "bg-[var(--zine-primary)] text-[var(--zine-primary-fg)]"
                  : "text-[var(--zine-ink)] hover:bg-[var(--zine-surface-alt)]"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Modul</span>
            </button>
          </nav>

          {/* Right Controls: Session Score + Theme Studio */}
          <div className="flex items-center gap-2 relative">
            {/* Relaxed Session Progress Pill */}
            <div
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface)] font-mono text-xs font-bold"
              title="Progres sesi belajar ini"
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--zine-primary)]" />
              <span>
                {totalCorrect}/{totalAnswered}
              </span>
            </div>

            {/* Theme Picker Toggle */}
            <button
              type="button"
              onClick={() => setShowThemeMenu((v) => !v)}
              className="zine-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--zine-surface)] text-[var(--zine-ink)] text-xs font-bold cursor-pointer"
              title="Ubah tema warna majalah"
            >
              <Palette className="w-4 h-4 text-[var(--zine-primary)]" />
              <span className="hidden sm:inline">{activeTheme.issueName}</span>
            </button>

            {/* Theme Picker Popover */}
            {showThemeMenu && (
              <div className="absolute right-0 top-12 w-72 zine-card rounded-2xl p-4 space-y-3 z-50 animate-zine-enter">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider">
                    Edisi Warna Majalah
                  </span>
                  <button
                    type="button"
                    onClick={() => setArtSeed((s) => s + 1)}
                    className="inline-flex items-center gap-1 text-[11px] font-mono text-[var(--zine-primary)] hover:underline cursor-pointer"
                  >
                    <Shuffle className="w-3 h-3" /> Acak Abstrak
                  </button>
                </div>

                {/* Auto-Shift Toggle */}
                <label className="flex items-center justify-between gap-2 p-2.5 rounded-xl border border-[var(--zine-border)]/25 bg-[var(--zine-surface-alt)] cursor-pointer text-xs font-medium">
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[var(--zine-primary)]" />
                    Auto-shift tiap Next
                  </span>
                  <input
                    type="checkbox"
                    checked={autoShiftTheme}
                    onChange={(e) => setAutoShiftTheme(e.target.checked)}
                    className="accent-[var(--zine-primary)] w-4 h-4 cursor-pointer"
                  />
                </label>

                <div className="grid grid-cols-1 gap-1.5">
                  {ZINE_THEMES.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setThemeIndex(idx);
                        setShowThemeMenu(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-xl border-2 flex items-center justify-between transition cursor-pointer ${
                        idx === themeIndex
                          ? "border-[var(--zine-border)] bg-[var(--zine-surface-alt)] font-bold"
                          : "border-transparent hover:bg-[var(--zine-surface-alt)]/60"
                      }`}
                    >
                      <span className="text-xs">{t.issueName}</span>
                      <span className="flex items-center gap-1">
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/30"
                          style={{ backgroundColor: t.paper }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/30"
                          style={{ backgroundColor: t.primary }}
                        />
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-black/30"
                          style={{ backgroundColor: t.tertiary }}
                        />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-10 flex-1 w-full px-4 sm:px-6 py-6 sm:py-8 flex flex-col justify-center">
        {view === "drill" ? (
          <div className="w-full max-w-3xl mx-auto space-y-4">
            {/* Compact Filter Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowFilters((v) => !v)}
                  className="zine-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[var(--zine-surface)] text-[var(--zine-ink)] text-xs font-bold cursor-pointer"
                >
                  <Filter className="w-3.5 h-3.5 text-[var(--zine-primary)]" />
                  Filter Materi &amp; Tipe
                </button>
                {filter.topic !== "all" && (
                  <button
                    type="button"
                    onClick={() => applyFilter({ ...filter, topic: "all" })}
                    className="px-2.5 py-1 rounded-full border-2 border-[var(--zine-border)] bg-[var(--zine-secondary)] text-[#1a0d16] font-mono text-[11px] font-bold cursor-pointer"
                  >
                    {TOPIC_LABELS[filter.topic]} ×
                  </button>
                )}
                {filter.type !== "all" && (
                  <button
                    type="button"
                    onClick={() => applyFilter({ ...filter, type: "all" })}
                    className="px-2.5 py-1 rounded-full border-2 border-[var(--zine-border)] bg-[var(--zine-tertiary)] text-[#1a0d16] font-mono text-[11px] font-bold cursor-pointer"
                  >
                    {QUESTION_TYPE_META[filter.type].label} ×
                  </button>
                )}
              </div>

              <div className="font-mono text-[11px] text-[var(--zine-ink-muted)]">
                Mode Santai • Tanpa Timer
              </div>
            </div>

            {/* Expandable Filter Panel */}
            {showFilters && (
              <div className="zine-card-sm rounded-2xl p-4 space-y-3 animate-zine-enter">
                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--zine-ink-muted)]">
                    Pilih Bab Materi
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyFilter({ ...filter, topic: "all" })}
                      className={`px-3 py-1 rounded-full border-2 text-xs font-bold cursor-pointer ${
                        filter.topic === "all"
                          ? "border-[var(--zine-border)] bg-[var(--zine-primary)] text-[var(--zine-primary-fg)]"
                          : "border-[var(--zine-border)]/30 bg-[var(--zine-surface)]"
                      }`}
                    >
                      Semua Bab
                    </button>
                    {(Object.keys(TOPIC_LABELS) as TopicId[]).map((tid) => (
                      <button
                        key={tid}
                        type="button"
                        onClick={() => applyFilter({ ...filter, topic: tid })}
                        className={`px-3 py-1 rounded-full border-2 text-xs font-bold cursor-pointer ${
                          filter.topic === tid
                            ? "border-[var(--zine-border)] bg-[var(--zine-primary)] text-[var(--zine-primary-fg)]"
                            : "border-[var(--zine-border)]/30 bg-[var(--zine-surface)]"
                        }`}
                      >
                        {TOPIC_LABELS[tid]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-[var(--zine-ink-muted)]">
                    Pilih Tipe Soal
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => applyFilter({ ...filter, type: "all" })}
                      className={`px-3 py-1 rounded-full border-2 text-xs font-bold cursor-pointer ${
                        filter.type === "all"
                          ? "border-[var(--zine-border)] bg-[var(--zine-tertiary)] text-[#1a0d16]"
                          : "border-[var(--zine-border)]/30 bg-[var(--zine-surface)]"
                      }`}
                    >
                      Semua Tipe (Acak)
                    </button>
                    {(Object.keys(QUESTION_TYPE_META) as QuestionType[]).map(
                      (qtype) => (
                        <button
                          key={qtype}
                          type="button"
                          onClick={() => applyFilter({ ...filter, type: qtype })}
                          className={`px-3 py-1 rounded-full border-2 text-xs font-bold cursor-pointer ${
                            filter.type === qtype
                              ? "border-[var(--zine-border)] bg-[var(--zine-tertiary)] text-[#1a0d16]"
                              : "border-[var(--zine-border)]/30 bg-[var(--zine-surface)]"
                          }`}
                        >
                          {QUESTION_TYPE_META[qtype].label}
                        </button>
                      )
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* 1-Question-1-Screen Drilling Stage */}
            <QuestionStage
              key={currentQuestion.id}
              question={currentQuestion}
              questionNumber={currentIdx + 1}
              canGoPrev={currentIdx > 0}
              onPrev={handlePrev}
              onNext={handleNext}
              onAnswered={handleAnswered}
              pyStatus={pyStatus}
              onRunPython={runPython}
            />
          </div>
        ) : (
          <ModulesView onDrillTopic={handleDrillTopic} />
        )}
      </main>
    </div>
  );
}
