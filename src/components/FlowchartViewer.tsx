"use client";

import React from "react";
import { FlowchartId } from "@/types/quiz";

interface FlowchartViewerProps {
  id: FlowchartId;
}

export function FlowchartViewer({ id }: FlowchartViewerProps) {
  if (id === "odd-squares") {
    return (
      <div className="w-full rounded-2xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface-alt)] p-4 flex justify-center overflow-x-auto">
        <svg
          viewBox="0 0 420 420"
          className="w-full max-w-[380px] h-auto font-mono text-[12px]"
        >
          <defs>
            <marker
              id="arrow-ink"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--zine-ink)" />
            </marker>
          </defs>

          {/* START */}
          <rect
            x="145"
            y="10"
            width="130"
            height="34"
            rx="17"
            fill="var(--zine-primary)"
            stroke="var(--zine-border)"
            strokeWidth="2"
          />
          <text x="210" y="31" textAnchor="middle" fill="var(--zine-primary-fg)" fontWeight="700">
            START
          </text>
          <line x1="210" y1="44" x2="210" y2="66" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* INPUT N */}
          <polygon
            points="145,68 290,68 275,102 130,102"
            fill="var(--zine-tertiary)"
            stroke="var(--zine-border)"
            strokeWidth="2"
          />
          <text x="210" y="89" textAnchor="middle" fill="#1a0d16" fontWeight="700">
            INPUT N
          </text>
          <line x1="210" y1="102" x2="210" y2="124" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* X=0, i=1 */}
          <rect
            x="130"
            y="126"
            width="160"
            height="36"
            rx="6"
            fill="var(--zine-surface)"
            stroke="var(--zine-border)"
            strokeWidth="2"
          />
          <text x="210" y="149" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">
            X = 0 ; i = 1
          </text>
          <line x1="210" y1="162" x2="210" y2="188" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* Decision i <= N? */}
          <polygon
            points="210,190 278,226 210,262 142,226"
            fill="var(--zine-secondary)"
            stroke="var(--zine-border)"
            strokeWidth="2"
          />
          <text x="210" y="230" textAnchor="middle" fill="#1a0d16" fontWeight="700">
            i &lt;= N ?
          </text>

          {/* YES branch down */}
          <text x="222" y="278" fill="var(--zine-primary)" fontWeight="700" fontSize="11">
            YES
          </text>
          <line x1="210" y1="262" x2="210" y2="294" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* Process X = X + i*i, i = i + 2 */}
          <rect
            x="115"
            y="296"
            width="190"
            height="48"
            rx="6"
            fill="var(--zine-surface)"
            stroke="var(--zine-border)"
            strokeWidth="2"
          />
          <text x="210" y="316" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">
            X = X + (i * i)
          </text>
          <text x="210" y="334" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">
            i = i + 2
          </text>

          {/* Loop back left */}
          <polyline
            points="115,320 48,320 48,176 204,176"
            fill="none"
            stroke="var(--zine-ink)"
            strokeWidth="2"
            markerEnd="url(#arrow-ink)"
          />

          {/* NO branch right */}
          <text x="288" y="218" fill="var(--zine-ink)" fontWeight="700" fontSize="11">
            NO
          </text>
          <polyline
            points="278,226 355,226 355,292"
            fill="none"
            stroke="var(--zine-ink)"
            strokeWidth="2"
            markerEnd="url(#arrow-ink)"
          />

          {/* PRINT X */}
          <polygon
            points="308,294 410,294 398,328 296,328"
            fill="var(--zine-tertiary)"
            stroke="var(--zine-border)"
            strokeWidth="2"
          />
          <text x="353" y="315" textAnchor="middle" fill="#1a0d16" fontWeight="700">
            PRINT X
          </text>
          <line x1="353" y1="328" x2="353" y2="366" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-ink)" />

          {/* END */}
          <rect
            x="303"
            y="368"
            width="100"
            height="34"
            rx="17"
            fill="var(--zine-primary)"
            stroke="var(--zine-border)"
            strokeWidth="2"
          />
          <text x="353" y="389" textAnchor="middle" fill="var(--zine-primary-fg)" fontWeight="700">
            END
          </text>
        </svg>
      </div>
    );
  }

  // triangle-bug flowchart (adapted from UAS #9)
  return (
    <div className="w-full rounded-2xl border-2 border-[var(--zine-border)] bg-[var(--zine-surface-alt)] p-4 flex justify-center overflow-x-auto">
      <svg
        viewBox="0 0 460 410"
        className="w-full max-w-[420px] h-auto font-mono text-[11px]"
      >
        <defs>
          <marker
            id="arrow-bug"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--zine-ink)" />
          </marker>
        </defs>

        {/* START */}
        <rect x="160" y="8" width="120" height="32" rx="16" fill="var(--zine-primary)" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="220" y="28" textAnchor="middle" fill="var(--zine-primary-fg)" fontWeight="700">START</text>
        <line x1="220" y1="40" x2="220" y2="58" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />

        {/* n = 5, i = 1 */}
        <rect x="145" y="60" width="150" height="32" rx="6" fill="var(--zine-surface)" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="220" y="80" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">n = 5 ; i = 1</text>
        <line x1="220" y1="92" x2="220" y2="112" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />

        {/* Outer Decision i <= n */}
        <polygon points="220,114 282,146 220,178 158,146" fill="#93C5FD" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="220" y="150" textAnchor="middle" fill="#0f172a" fontWeight="700">i &lt;= n ?</text>

        {/* Outer NO -> END */}
        <text x="292" y="139" fill="var(--zine-ink)" fontWeight="700">NO</text>
        <polyline points="282,146 390,146 390,192" fill="none" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />
        <rect x="342" y="194" width="96" height="32" rx="16" fill="var(--zine-primary)" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="390" y="214" textAnchor="middle" fill="var(--zine-primary-fg)" fontWeight="700">END</text>

        {/* Outer YES -> j = 1 */}
        <text x="230" y="192" fill="var(--zine-primary)" fontWeight="700">YES</text>
        <line x1="220" y1="178" x2="220" y2="202" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />
        <rect x="170" y="204" width="100" height="30" rx="6" fill="var(--zine-surface)" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="220" y="223" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">j = 1</text>
        <line x1="220" y1="234" x2="220" y2="254" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />

        {/* Inner Decision j <= i */}
        <polygon points="220,256 282,288 220,320 158,288" fill="#FDA4AF" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="220" y="292" textAnchor="middle" fill="#1a0d16" fontWeight="700">j &lt;= i ?</text>

        {/* Inner YES -> PRINT(j), j += 1 */}
        <text x="230" y="335" fill="var(--zine-primary)" fontWeight="700">YES</text>
        <line x1="220" y1="320" x2="220" y2="344" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />
        <rect x="132" y="346" width="176" height="44" rx="6" fill="var(--zine-surface)" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="220" y="365" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">PRINT(j, end=&quot; &quot;)</text>
        <text x="220" y="382" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">j = j + 1</text>

        {/* Inner loop back right */}
        <polyline points="308,368 350,368 350,244 226,244" fill="none" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />

        {/* Inner NO -> PRINT newline -> back to outer (MISSING i += 1!) */}
        <text x="128" y="280" fill="var(--zine-ink)" fontWeight="700">NO</text>
        <polyline points="158,288 70,288 70,244" fill="none" stroke="var(--zine-ink)" strokeWidth="2" markerEnd="url(#arrow-bug)" />
        <rect x="18" y="204" width="104" height="36" rx="6" fill="var(--zine-tertiary)" stroke="var(--zine-border)" strokeWidth="2" />
        <text x="70" y="226" textAnchor="middle" fill="#1a0d16" fontWeight="700">PRINT(&quot;\n&quot;)</text>
        <polyline points="70,204 70,104 214,104" fill="none" stroke="var(--zine-primary)" strokeWidth="2.5" strokeDasharray="5 3" markerEnd="url(#arrow-bug)" />
      </svg>
    </div>
  );
}
