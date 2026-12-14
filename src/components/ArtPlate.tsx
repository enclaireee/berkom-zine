"use client";

import React from "react";
import { Shuffle } from "lucide-react";
import { ZineTheme, ZINE_THEMES } from "@/lib/themes";

interface ArtPlateProps {
  theme: ZineTheme;
  themeIndex: number;
  seed: number;
  issueNumber: number;
  topicLabel: string;
  questionTypeLabel: string;
  uasTag?: string;
  isGenerated?: boolean;
  autoShift: boolean;
  onToggleAutoShift: () => void;
  onSelectTheme: (idx: number) => void;
  onShuffleArt: () => void;
}

function prng(seed: number, step: number): number {
  const x = Math.sin((seed + 3) * 12.9898 + step * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Full-bleed drenched Avant-Garde Art Magazine Plate.
 * Uses layered risograph overprints (mix-blend-mode), SVG print hatching/halftone
 * patterns, hairline registration guides, and monumental Bodoni Moda numerals.
 */
export function ArtPlate({
  theme,
  themeIndex,
  seed,
  issueNumber,
  topicLabel,
  questionTypeLabel,
  uasTag,
  isGenerated,
  autoShift,
  onToggleAutoShift,
  onSelectTheme,
  onShuffleArt,
}: ArtPlateProps) {
  const [c1, c2, c3, c4] = theme.artColors;
  const composition = seed % 4;
  const shiftX = Math.round((prng(seed, 1) - 0.5) * 44);
  const shiftY = Math.round((prng(seed, 2) - 0.5) * 44);
  const rotA = Math.round((prng(seed, 3) - 0.5) * 32);
  const rotB = Math.round((prng(seed, 4) - 0.5) * 48);
  const padded = String(issueNumber).padStart(2, "0");

  return (
    <aside
      className="relative overflow-hidden flex flex-col justify-between p-6 sm:p-8 lg:p-10 min-h-[250px] lg:min-h-[calc(100vh-56px)] transition-colors duration-500 select-none"
      style={{
        backgroundColor: theme.plate,
        color: theme.plateInk,
      }}
    >
      {/* Fine Risograph Paper Grain */}
      <div className="pointer-events-none absolute inset-0 editorial-grain opacity-90" />

      {/* Generative Abstract Editorial Print Composition */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 620"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 w-full h-full transition-all duration-700 ease-out"
      >
        <defs>
          {/* Fine diagonal engraving/risograph hatch */}
          <pattern
            id={`hatch-${seed}`}
            width="10"
            height="10"
            patternUnits="userSpaceOnUse"
            patternTransform={`rotate(${35 + (seed % 4) * 15})`}
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="10"
              stroke={theme.plateInk}
              strokeWidth="1.2"
              strokeOpacity="0.28"
            />
          </pattern>

          {/* Fine risograph halftone dot screen */}
          <pattern
            id={`dots-${seed}`}
            width="12"
            height="12"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="3" cy="3" r="1.6" fill={c3} fillOpacity="0.34" />
          </pattern>
        </defs>

        {/* Subtle editorial structural grid hairlines */}
        <line x1="36" y1="0" x2="36" y2="620" stroke={theme.plateInk} strokeOpacity="0.16" strokeWidth="1" />
        <line x1="384" y1="0" x2="384" y2="620" stroke={theme.plateInk} strokeOpacity="0.16" strokeWidth="1" />
        <line x1="0" y1="430" x2="420" y2="430" stroke={theme.plateInk} strokeOpacity="0.16" strokeWidth="1" />

        {/* Composition 0: Matisse Cutout + Halftone Disc + Overprint Arch */}
        {composition === 0 && (
          <g transform={`translate(${shiftX * 0.4}, ${shiftY * 0.4})`}>
            <path
              d="M-20,390 C40,210 210,165 315,245 C405,315 390,485 265,545 C140,605 -60,520 -20,390 Z"
              fill={c1}
              fillOpacity="0.86"
              style={{ mixBlendMode: "multiply" }}
              transform={`rotate(${rotA} 195 360)`}
            />
            <circle
              cx="305"
              cy="195"
              r="118"
              fill={c2}
              fillOpacity="0.78"
              style={{ mixBlendMode: "screen" }}
            />
            <circle cx="305" cy="195" r="118" fill={`url(#hatch-${seed})`} />
            <path
              d="M65,110 Q210,45 350,145"
              fill="none"
              stroke={c3}
              strokeWidth="22"
              strokeLinecap="round"
              strokeOpacity="0.52"
              transform={`rotate(${rotB * 0.4} 210 120)`}
            />
            <rect
              x="48"
              y="320"
              width="145"
              height="210"
              rx="72"
              fill={`url(#dots-${seed})`}
              stroke={theme.plateInk}
              strokeOpacity="0.45"
              strokeWidth="1.2"
              transform={`rotate(${-14 + rotA * 0.3} 120 425)`}
            />
          </g>
        )}

        {/* Composition 1: Sweeping Bauhaus Ribbons & Sliced Orb */}
        {composition === 1 && (
          <g transform={`translate(${shiftX * 0.35}, ${shiftY * 0.35})`}>
            <circle
              cx="145"
              cy="285"
              r="155"
              fill={c2}
              fillOpacity="0.72"
              style={{ mixBlendMode: "soft-light" }}
            />
            <path
              d="M250,40 L440,240 L260,460 L90,260 Z"
              fill={c1}
              fillOpacity="0.82"
              style={{ mixBlendMode: "multiply" }}
              transform={`rotate(${rotA * 0.5} 260 250)`}
            />
            <circle
              cx="275"
              cy="375"
              r="95"
              fill={c4}
              fillOpacity="0.75"
              style={{ mixBlendMode: "multiply" }}
            />
            <circle cx="145" cy="285" r="155" fill={`url(#hatch-${seed})`} />
            <path
              d="M20,490 C120,410 260,550 400,445"
              fill="none"
              stroke={theme.plateInk}
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeOpacity="0.55"
            />
          </g>
        )}

        {/* Composition 2: Layered Editorial Arches & Swiss Cutout */}
        {composition === 2 && (
          <g transform={`translate(${shiftX * 0.35}, ${shiftY * 0.35})`}>
            <path
              d="M60,560 L60,245 A150,150 0 0,1 360,245 L360,560 Z"
              fill={c3}
              fillOpacity="0.42"
              style={{ mixBlendMode: "multiply" }}
            />
            <path
              d="M110,560 L110,275 A110,110 0 0,1 330,275 L330,560 Z"
              fill={c1}
              fillOpacity="0.82"
              style={{ mixBlendMode: "multiply" }}
              transform={`rotate(${rotA * 0.3} 220 380)`}
            />
            <circle
              cx="115"
              cy="175"
              r="88"
              fill={c4}
              fillOpacity="0.85"
              style={{ mixBlendMode: "screen" }}
            />
            <rect
              x="195"
              y="120"
              width="170"
              height="170"
              fill={`url(#dots-${seed})`}
              transform={`rotate(${18 + rotB * 0.25} 280 205)`}
            />
            <circle
              cx="285"
              cy="410"
              r="62"
              fill="none"
              stroke={theme.plateInk}
              strokeWidth="1.5"
              strokeOpacity="0.55"
            />
          </g>
        )}

        {/* Composition 3: Kinetic Spiral Waves & Constructivist Blocks */}
        {composition === 3 && (
          <g transform={`translate(${shiftX * 0.35}, ${shiftY * 0.35})`}>
            <ellipse
              cx="210"
              cy="310"
              rx="185"
              ry="115"
              fill={c1}
              fillOpacity="0.8"
              style={{ mixBlendMode: "multiply" }}
              transform={`rotate(${-28 + rotA * 0.5} 210 310)`}
            />
            <ellipse
              cx="225"
              cy="285"
              rx="160"
              ry="90"
              fill={c2}
              fillOpacity="0.65"
              style={{ mixBlendMode: "screen" }}
              transform={`rotate(${36 + rotB * 0.4} 225 285)`}
            />
            <path
              d="M40,140 C150,70 280,210 390,120"
              fill="none"
              stroke={c3}
              strokeWidth="28"
              strokeOpacity="0.45"
              strokeLinecap="round"
            />
            <rect
              x="70"
              y="350"
              width="250"
              height="140"
              fill={`url(#hatch-${seed})`}
              transform={`rotate(${rotA * 0.25} 195 420)`}
            />
            <circle cx="325" cy="185" r="46" fill={c4} fillOpacity="0.88" />
          </g>
        )}
      </svg>

      {/* Top Row: Issue Folio + Shuffle Art */}
      <div className="relative z-10 flex items-center justify-between gap-2 text-xs font-medium">
        <div className="flex items-center gap-2.5 tracking-wide">
          <span className="font-mono uppercase tracking-[0.2em] opacity-90">
            {theme.editionCode}
          </span>
          <span className="w-5 h-px bg-current opacity-50" />
          <span className="opacity-90">{theme.issueName}</span>
        </div>

        <button
          type="button"
          onClick={onShuffleArt}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/18 hover:bg-black/30 backdrop-blur-xs text-[11px] font-medium transition cursor-pointer"
          title="Acak tampilan"
        >
          <Shuffle className="w-3 h-3" />
          <span>Acak</span>
        </button>
      </div>

      {/* Center Monumental Editorial Spread Number & Topic Title */}
      <div className="relative z-10 my-6 lg:my-0 space-y-2">
        <div
          className="font-serif italic font-black leading-[0.82] tracking-[-0.04em] tabular-nums"
          style={{ fontSize: "clamp(4.5rem, 10vw, 8.5rem)" }}
        >
          {padded}
        </div>
        <div className="pt-2 space-y-1 max-w-xs">
          <div className="font-display text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.02em]">
            {topicLabel}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs opacity-90 pt-0.5">
            <span className="font-semibold">{questionTypeLabel}</span>
            {isGenerated ? (
              <>
                <span className="opacity-50">·</span>
                <span className="opacity-85">Soal acak</span>
              </>
            ) : uasTag ? (
              <>
                <span className="opacity-50">·</span>
                <span className="opacity-85">Mirip UAS</span>
              </>
            ) : null}
          </div>
        </div>
      </div>

      {/* Bottom Row: Tactile Palette Swatches + Auto-Shift Toggle */}
      <div className="relative z-10 pt-4 pb-6 lg:pb-4 border-t border-white/25 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {ZINE_THEMES.map((t, idx) => {
            const active = idx === themeIndex;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(idx)}
                title={`${t.editionCode} — ${t.issueName}`}
                aria-label={`Pilih tema ${t.issueName}`}
                className={`w-5 h-5 rounded-full transition-transform cursor-pointer border ${
                  active
                    ? "scale-125 border-white ring-2 ring-white/60"
                    : "border-white/40 hover:scale-110 opacity-85 hover:opacity-100"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${t.plate} 55%, ${t.pop} 55%)`,
                }}
              />
            );
          })}
        </div>

        <label className="inline-flex items-center gap-2 text-[11px] font-medium cursor-pointer opacity-90 hover:opacity-100">
          <input
            type="checkbox"
            checked={autoShift}
            onChange={onToggleAutoShift}
            className="accent-white w-3.5 h-3.5 cursor-pointer"
          />
          <span>Ganti warna tiap next</span>
        </label>
      </div>
    </aside>
  );
}
