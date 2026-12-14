"use client";

import React from "react";
import { ZineTheme } from "@/lib/themes";

interface AbstractCanvasProps {
  theme: ZineTheme;
  seed: number;
  issueNumber: number;
}

/**
 * Deterministic pseudo-random helper so every question spread
 * gets a unique, curated-looking abstract magazine collage composition.
 */
function seeded(seed: number, offset: number): number {
  const x = Math.sin((seed + 1) * 9301 + offset * 49297) * 233280;
  return x - Math.floor(x);
}

export function AbstractCanvas({ theme, seed, issueNumber }: AbstractCanvasProps) {
  const [c1, c2, c3, c4] = theme.blobs;

  const rot1 = Math.round((seeded(seed, 1) - 0.5) * 34);
  const rot2 = Math.round((seeded(seed, 2) - 0.5) * 44);
  const rot3 = Math.round((seeded(seed, 3) - 0.5) * 28);
  const topLeftY = 4 + Math.round(seeded(seed, 4) * 14);
  const rightMidY = 18 + Math.round(seeded(seed, 5) * 30);
  const bottomLeftX = 2 + Math.round(seeded(seed, 6) * 12);
  const variant = seed % 3;

  const paddedIssue = String(issueNumber).padStart(2, "0");

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 select-none"
    >
      {/* Subtle Paper Grain */}
      <div className="absolute inset-0 zine-grain opacity-80" />

      {/* Top-Left Abstract Magazine Cutout */}
      <svg
        viewBox="0 0 320 320"
        className="absolute -left-20 w-72 h-72 md:w-96 md:h-96 transition-all duration-700 ease-out"
        style={{
          top: `${topLeftY}%`,
          transform: `rotate(${rot1}deg)`,
          opacity: theme.isDark ? 0.24 : 0.34,
        }}
      >
        {variant === 0 && (
          <path
            d="M44,158 C34,82 112,26 196,42 C270,56 294,132 262,202 C230,272 132,292 78,244 C52,220 48,190 44,158 Z"
            fill={c1}
          />
        )}
        {variant === 1 && (
          <>
            <circle cx="155" cy="155" r="115" fill={c2} />
            <rect
              x="120"
              y="70"
              width="140"
              height="90"
              rx="45"
              fill={c1}
              transform="rotate(-18 190 115)"
            />
          </>
        )}
        {variant === 2 && (
          <>
            <path
              d="M35,165 Q90,25 190,65 T295,180 Q245,295 125,275 T35,165 Z"
              fill={c4}
            />
            <circle cx="215" cy="120" r="46" fill={c3} />
          </>
        )}
      </svg>

      {/* Top-Right Halftone + Geometric Cutout */}
      <div
        className="absolute -right-12 w-56 h-56 md:w-80 md:h-80 rounded-full zine-halftone transition-all duration-700"
        style={{
          top: `${rightMidY - 14}%`,
          opacity: theme.isDark ? 0.25 : 0.22,
          transform: `rotate(${rot2}deg)`,
        }}
      />

      <svg
        viewBox="0 0 280 280"
        className="absolute -right-16 w-64 h-64 md:w-88 md:h-88 transition-all duration-700 ease-out"
        style={{
          top: `${rightMidY}%`,
          transform: `rotate(${rot2}deg)`,
          opacity: theme.isDark ? 0.22 : 0.36,
        }}
      >
        {variant === 0 && (
          <>
            <path
              d="M140 20 L250 100 L210 235 L70 235 L30 100 Z"
              fill={c3}
            />
            <circle cx="140" cy="145" r="56" fill={c1} />
          </>
        )}
        {variant === 1 && (
          <path
            d="M40,60 C120,10 250,40 245,140 C240,240 120,270 55,215 C10,175 10,80 40,60 Z"
            fill={c3}
          />
        )}
        {variant === 2 && (
          <>
            <rect
              x="55"
              y="35"
              width="175"
              height="175"
              rx="32"
              fill={c2}
              transform="rotate(14 142 122)"
            />
            <path
              d="M40 210 Q140 140 240 210"
              stroke={c1}
              strokeWidth="26"
              strokeLinecap="round"
              fill="none"
            />
          </>
        )}
      </svg>

      {/* Bottom-Left Artistic Ribbon / Arch */}
      <svg
        viewBox="0 0 320 220"
        className="absolute -bottom-14 w-64 h-48 md:w-96 md:h-64 transition-all duration-700 ease-out"
        style={{
          left: `${bottomLeftX}%`,
          transform: `rotate(${rot3}deg)`,
          opacity: theme.isDark ? 0.22 : 0.32,
        }}
      >
        <path
          d="M25,195 C25,85 110,35 170,35 C230,35 295,85 295,195 Z"
          fill={c2}
        />
        <path
          d="M65,195 C65,120 120,82 170,82 C220,82 255,120 255,195"
          stroke={c1}
          strokeWidth="16"
          fill="none"
        />
        <circle cx="265" cy="58" r="24" fill={c3} />
      </svg>

      {/* Oversized Ghost Magazine Page Numeral */}
      <div
        className="hidden lg:block fixed bottom-6 right-8 font-display italic font-black leading-none tracking-tighter transition-all duration-700"
        style={{
          fontSize: "clamp(7rem, 15vw, 13rem)",
          color: theme.primary,
          opacity: theme.isDark ? 0.12 : 0.1,
        }}
      >
        {paddedIssue}
      </div>

      {/* Left Vertical Editorial Spine Stamp */}
      <div
        className="hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 -rotate-90 origin-center items-center gap-3 font-mono text-[10px] tracking-[0.28em] uppercase opacity-45"
        style={{ color: theme.ink }}
      >
        <span>BERKOM ZINE</span>
        <span className="inline-block w-6 h-[1.5px] bg-current" />
        <span>ISSUE NO.{paddedIssue}</span>
        <span className="inline-block w-6 h-[1.5px] bg-current" />
        <span>{theme.issueName}</span>
      </div>

      {/* Subtle Editorial Registration Crop Marks */}
      <div
        className="hidden md:block fixed top-20 left-6 font-mono text-xs opacity-30"
        style={{ color: theme.ink }}
      >
        +
      </div>
      <div
        className="hidden md:block fixed bottom-6 left-6 font-mono text-xs opacity-30"
        style={{ color: theme.ink }}
      >
        +
      </div>
    </div>
  );
}
