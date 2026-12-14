"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { ZINE_THEMES, applyZineTheme } from "@/lib/themes";
import { ArtPlate } from "@/components/ArtPlate";
import {
  QuestionStage,
  QUESTION_TYPE_LABELS,
} from "@/components/QuestionStage";
import { ModulesView } from "@/components/ModulesView";
import { TOPIC_LABELS } from "@/data/modules";
import { getNextEndlessQuestion, QuestionFilter } from "@/lib/questionGenerator";
import { QuizQuestion, TopicId, QuestionType } from "@/types/quiz";
import { usePyodide } from "@/hooks/usePyodide";
import { CURATED_QUESTIONS } from "@/data/curatedQuestions";

type AppView = "drill" | "modules";

export function BerkomApp() {
  const [view, setView] = useState<AppView>("drill");

  const [themeIndex, setThemeIndex] = useState(0);
  const [autoShiftTheme, setAutoShiftTheme] = useState(true);
  const [artSeed, setArtSeed] = useState(1);

  const [filter, setFilter] = useState<QuestionFilter>({
    topic: "all",
    type: "all",
  });
  const [showFilters, setShowFilters] = useState(false);

  const [history, setHistory] = useState<QuizQuestion[]>(() => [
    CURATED_QUESTIONS[0],
  ]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const seenIdsRef = useRef<Set<string>>(new Set([CURATED_QUESTIONS[0].id]));

  const [answeredMap, setAnsweredMap] = useState<Record<string, boolean>>({});
  const { status: pyStatus, runPython } = usePyodide(false);

  const activeTheme = ZINE_THEMES[themeIndex];
  const currentQuestion = history[currentIdx];

  useEffect(() => {
    applyZineTheme(activeTheme);
  }, [activeTheme]);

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

  const handleAnswered = useCallback(
    (questionId: string, isCorrect: boolean) => {
      setAnsweredMap((prev) => {
        if (questionId in prev) return prev;
        return { ...prev, [questionId]: isCorrect };
      });
    },
    []
  );

  const handleDrillTopic = useCallback(
    (topic: TopicId) => {
      setView("drill");
      applyFilter({ topic, type: "all" });
    },
    [applyFilter]
  );

  const totalAnswered = Object.keys(answeredMap).length;
  const totalCorrect = Object.values(answeredMap).filter(Boolean).length;
  const hasActiveFilter = filter.topic !== "all" || filter.type !== "all";

  return (
    <div className="min-h-screen flex flex-col">
      {/* Crisp Editorial Masthead */}
      <header className="sticky top-0 z-30 h-14 px-5 sm:px-8 flex items-center justify-between gap-4 bg-[var(--zine-paper)]/92 backdrop-blur-md rule-b">
        <button
          type="button"
          onClick={() => setView("drill")}
          className="flex items-baseline gap-1.5 cursor-pointer"
        >
          <span className="font-display font-extrabold text-xl tracking-[-0.03em] text-[var(--zine-ink)]">
            berkom
          </span>
          <span className="font-serif italic text-lg text-[var(--zine-accent)] font-semibold">
            latihan
          </span>
        </button>

        {/* Minimal Editorial Underline Tabs */}
        <nav className="flex items-center gap-6 h-full">
          <button
            type="button"
            onClick={() => setView("drill")}
            className={`h-full inline-flex items-center text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              view === "drill"
                ? "border-[var(--zine-accent)] text-[var(--zine-ink)]"
                : "border-transparent text-[var(--zine-ink-muted)] hover:text-[var(--zine-ink)]"
            }`}
          >
            Latihan
          </button>
          <button
            type="button"
            onClick={() => setView("modules")}
            className={`h-full inline-flex items-center text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
              view === "modules"
                ? "border-[var(--zine-accent)] text-[var(--zine-ink)]"
                : "border-transparent text-[var(--zine-ink-muted)] hover:text-[var(--zine-ink)]"
            }`}
          >
            Materi
          </button>
        </nav>

        {/* Right Session Counter + Filter Trigger */}
        <div className="flex items-center gap-4 text-xs">
          <span
            className="hidden sm:inline font-mono tabular-nums text-[var(--zine-ink-muted)]"
            title="Jumlah jawaban benar"
          >
            Benar{" "}
            <strong className="text-[var(--zine-ink)]">
              {totalCorrect}/{totalAnswered}
            </strong>
          </span>

          {view === "drill" && (
            <button
              type="button"
              onClick={() => setShowFilters((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                showFilters || hasActiveFilter
                  ? "bg-[var(--zine-accent)] text-[var(--zine-accent-fg)]"
                  : "rule-all text-[var(--zine-ink)] hover:bg-[var(--zine-surface-tint)]"
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filter</span>
            </button>
          )}
        </div>
      </header>

      {/* Main Full-Bleed Magazine Spread */}
      <main className="flex-1 w-full">
        {view === "drill" ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100vh-56px)]">
            {/* Left Drenched Avant-Garde Art Plate */}
            <div className="lg:col-span-5 xl:col-span-4">
              <ArtPlate
                theme={activeTheme}
                themeIndex={themeIndex}
                seed={artSeed}
                issueNumber={currentIdx + 1}
                topicLabel={TOPIC_LABELS[currentQuestion.topic]}
                questionTypeLabel={QUESTION_TYPE_LABELS[currentQuestion.type]}
                uasTag={currentQuestion.uasTag}
                isGenerated={currentQuestion.isGenerated}
                autoShift={autoShiftTheme}
                onToggleAutoShift={() => setAutoShiftTheme((v) => !v)}
                onSelectTheme={(idx) => setThemeIndex(idx)}
                onShuffleArt={() => setArtSeed((s) => s + 1)}
              />
            </div>

            {/* Right Clean Editorial Working Spread */}
            <div className="lg:col-span-7 xl:col-span-8 px-6 sm:px-10 lg:px-14 xl:px-20 py-8 sm:py-10 flex flex-col">
              {/* Collapsible Filter Drawer */}
              {showFilters && (
                <div className="mb-8 pb-6 rule-b space-y-4 animate-spread">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[var(--zine-ink-muted)]">
                      Pilih Bab &amp; Tipe Soal
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowFilters(false)}
                      className="text-[var(--zine-ink-muted)] hover:text-[var(--zine-ink)] cursor-pointer"
                      aria-label="Tutup filter"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-medium text-[var(--zine-ink-muted)]">
                      Bab Materi
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyFilter({ ...filter, topic: "all" })}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                          filter.topic === "all"
                            ? "bg-[var(--zine-accent)] text-[var(--zine-accent-fg)]"
                            : "rule-all text-[var(--zine-ink)] hover:bg-[var(--zine-surface-tint)]"
                        }`}
                      >
                        Semua Bab
                      </button>
                      {(Object.keys(TOPIC_LABELS) as TopicId[]).map((tid) => (
                        <button
                          key={tid}
                          type="button"
                          onClick={() => applyFilter({ ...filter, topic: tid })}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                            filter.topic === tid
                              ? "bg-[var(--zine-accent)] text-[var(--zine-accent-fg)]"
                              : "rule-all text-[var(--zine-ink)] hover:bg-[var(--zine-surface-tint)]"
                          }`}
                        >
                          {TOPIC_LABELS[tid]}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[11px] font-medium text-[var(--zine-ink-muted)]">
                      Tipe Soal
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <button
                        type="button"
                        onClick={() => applyFilter({ ...filter, type: "all" })}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                          filter.type === "all"
                            ? "bg-[var(--zine-ink)] text-[var(--zine-paper)]"
                            : "rule-all text-[var(--zine-ink)] hover:bg-[var(--zine-surface-tint)]"
                        }`}
                      >
                        Semua Tipe
                      </button>
                      {(
                        Object.keys(QUESTION_TYPE_LABELS) as QuestionType[]
                      ).map((qt) => (
                        <button
                          key={qt}
                          type="button"
                          onClick={() => applyFilter({ ...filter, type: qt })}
                          className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
                            filter.type === qt
                              ? "bg-[var(--zine-ink)] text-[var(--zine-paper)]"
                              : "rule-all text-[var(--zine-ink)] hover:bg-[var(--zine-surface-tint)]"
                          }`}
                        >
                          {QUESTION_TYPE_LABELS[qt]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Active Filter Chips when Filter Drawer is Closed */}
              {!showFilters && hasActiveFilter && (
                <div className="mb-6 flex flex-wrap items-center gap-2 text-xs">
                  {filter.topic !== "all" && (
                    <button
                      type="button"
                      onClick={() => applyFilter({ ...filter, topic: "all" })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--zine-surface-tint)] text-[var(--zine-ink)] font-medium cursor-pointer"
                    >
                      {TOPIC_LABELS[filter.topic]} <X className="w-3 h-3" />
                    </button>
                  )}
                  {filter.type !== "all" && (
                    <button
                      type="button"
                      onClick={() => applyFilter({ ...filter, type: "all" })}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--zine-surface-tint)] text-[var(--zine-ink)] font-medium cursor-pointer"
                    >
                      {QUESTION_TYPE_LABELS[filter.type]}{" "}
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              )}

              <div className="flex-1 flex flex-col justify-center max-w-2xl w-full">
                <QuestionStage
                  key={currentQuestion.id}
                  question={currentQuestion}
                  canGoPrev={currentIdx > 0}
                  onPrev={handlePrev}
                  onNext={handleNext}
                  onAnswered={handleAnswered}
                  pyStatus={pyStatus}
                  onRunPython={runPython}
                />
              </div>
            </div>
          </div>
        ) : (
          <ModulesView onDrillTopic={handleDrillTopic} />
        )}
      </main>
    </div>
  );
}
