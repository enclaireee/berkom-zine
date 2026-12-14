"use client";

import React from "react";
import { FlowchartId } from "@/types/quiz";

interface FlowchartViewerProps {
  id: FlowchartId;
}

export function FlowchartViewer({ id }: FlowchartViewerProps) {
  if (id === "odd-squares") {
    return (
      <div className="w-full rounded-xl rule-all bg-[var(--zine-surface-tint)]/50 p-5 flex justify-center overflow-x-auto">
        <svg
          viewBox="0 0 460 420"
          className="w-full max-w-[400px] h-auto font-mono text-[12px]"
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

          <rect
            x="145"
            y="10"
            width="130"
            height="34"
            rx="17"
            fill="var(--zine-accent)"
          />
          <text
            x="210"
            y="31"
            textAnchor="middle"
            fill="var(--zine-accent-fg)"
            fontWeight="600"
          >
            START
          </text>
          <line
            x1="210"
            y1="44"
            x2="210"
            y2="66"
            stroke="var(--zine-ink)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-ink)"
          />

          <polygon
            points="145,68 290,68 275,102 130,102"
            fill="var(--zine-pop)"
            stroke="var(--zine-ink)"
            strokeWidth="1.2"
          />
          <text x="210" y="89" textAnchor="middle" fill="#180B12" fontWeight="600">
            INPUT N
          </text>
          <line
            x1="210"
            y1="102"
            x2="210"
            y2="124"
            stroke="var(--zine-ink)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-ink)"
          />

          <rect
            x="130"
            y="126"
            width="160"
            height="36"
            rx="4"
            fill="var(--zine-surface)"
            stroke="var(--zine-ink)"
            strokeWidth="1.2"
          />
          <text x="210" y="149" textAnchor="middle" fill="var(--zine-ink)" fontWeight="600">
            X = 0 ; i = 1
          </text>
          <line
            x1="210"
            y1="162"
            x2="210"
            y2="188"
            stroke="var(--zine-ink)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-ink)"
          />

          <polygon
            points="210,190 278,226 210,262 142,226"
            fill="var(--zine-surface)"
            stroke="var(--zine-accent)"
            strokeWidth="1.8"
          />
          <text x="210" y="230" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">
            i &lt;= N ?
          </text>

          <text x="222" y="278" fill="var(--zine-accent)" fontWeight="700" fontSize="11">
            YES
          </text>
          <line
            x1="210"
            y1="262"
            x2="210"
            y2="294"
            stroke="var(--zine-ink)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-ink)"
          />

          <rect
            x="115"
            y="296"
            width="190"
            height="48"
            rx="4"
            fill="var(--zine-surface)"
            stroke="var(--zine-ink)"
            strokeWidth="1.2"
          />
          <text x="210" y="316" textAnchor="middle" fill="var(--zine-ink)" fontWeight="600">
            X = X + (i * i)
          </text>
          <text x="210" y="334" textAnchor="middle" fill="var(--zine-ink)" fontWeight="600">
            i = i + 2
          </text>

          <polyline
            points="115,320 48,320 48,176 204,176"
            fill="none"
            stroke="var(--zine-ink)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-ink)"
          />

          <text x="288" y="218" fill="var(--zine-ink)" fontWeight="700" fontSize="11">
            NO
          </text>
          <polyline
            points="278,226 392,226 392,292"
            fill="none"
            stroke="var(--zine-ink)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-ink)"
          />

          <polygon
            points="344,294 446,294 434,328 332,328"
            fill="var(--zine-pop)"
            stroke="var(--zine-ink)"
            strokeWidth="1.2"
          />
          <text x="389" y="315" textAnchor="middle" fill="#180B12" fontWeight="600">
            PRINT X
          </text>
          <line
            x1="389"
            y1="328"
            x2="389"
            y2="366"
            stroke="var(--zine-ink)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-ink)"
          />

          <rect
            x="339"
            y="368"
            width="100"
            height="34"
            rx="17"
            fill="var(--zine-accent)"
          />
          <text
            x="389"
            y="389"
            textAnchor="middle"
            fill="var(--zine-accent-fg)"
            fontWeight="600"
          >
            END
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full rounded-xl rule-all bg-[var(--zine-surface-tint)]/50 p-5 flex justify-center overflow-x-auto">
      <svg
        viewBox="0 0 460 410"
        className="w-full max-w-[400px] h-auto font-mono text-[11px]"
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

        <rect x="160" y="8" width="120" height="32" rx="16" fill="var(--zine-accent)" />
        <text x="220" y="28" textAnchor="middle" fill="var(--zine-accent-fg)" fontWeight="600">
          START
        </text>
        <line x1="220" y1="40" x2="220" y2="58" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />

        <rect x="145" y="60" width="150" height="32" rx="4" fill="var(--zine-surface)" stroke="var(--zine-ink)" strokeWidth="1.2" />
        <text x="220" y="80" textAnchor="middle" fill="var(--zine-ink)" fontWeight="600">
          n = 5 ; i = 1
        </text>
        <line x1="220" y1="92" x2="220" y2="112" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />

        <polygon points="220,114 282,146 220,178 158,146" fill="var(--zine-surface)" stroke="#2563EB" strokeWidth="1.8" />
        <text x="220" y="150" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">
          i &lt;= n ?
        </text>

        <text x="292" y="139" fill="var(--zine-ink)" fontWeight="700">NO</text>
        <polyline points="282,146 390,146 390,192" fill="none" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />
        <rect x="342" y="194" width="96" height="32" rx="16" fill="var(--zine-accent)" />
        <text x="390" y="214" textAnchor="middle" fill="var(--zine-accent-fg)" fontWeight="600">END</text>

        <text x="230" y="192" fill="var(--zine-accent)" fontWeight="700">YES</text>
        <line x1="220" y1="178" x2="220" y2="202" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />
        <rect x="170" y="204" width="100" height="30" rx="4" fill="var(--zine-surface)" stroke="var(--zine-ink)" strokeWidth="1.2" />
        <text x="220" y="223" textAnchor="middle" fill="var(--zine-ink)" fontWeight="600">j = 1</text>
        <line x1="220" y1="234" x2="220" y2="254" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />

        <polygon points="220,256 282,288 220,320 158,288" fill="var(--zine-surface)" stroke="var(--zine-accent)" strokeWidth="1.8" />
        <text x="220" y="292" textAnchor="middle" fill="var(--zine-ink)" fontWeight="700">j &lt;= i ?</text>

        <text x="230" y="335" fill="var(--zine-accent)" fontWeight="700">YES</text>
        <line x1="220" y1="320" x2="220" y2="344" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />
        <rect x="132" y="346" width="176" height="44" rx="4" fill="var(--zine-surface)" stroke="var(--zine-ink)" strokeWidth="1.2" />
        <text x="220" y="365" textAnchor="middle" fill="var(--zine-ink)" fontWeight="600">
          PRINT(j, end=&quot; &quot;)
        </text>
        <text x="220" y="382" textAnchor="middle" fill="var(--zine-ink)" fontWeight="600">
          j = j + 1
        </text>

        <polyline points="308,368 350,368 350,244 226,244" fill="none" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />

        <text x="128" y="280" fill="var(--zine-ink)" fontWeight="700">NO</text>
        <polyline points="158,288 70,288 70,244" fill="none" stroke="var(--zine-ink)" strokeWidth="1.5" markerEnd="url(#arrow-bug)" />
        <rect x="18" y="204" width="104" height="36" rx="4" fill="var(--zine-pop)" stroke="var(--zine-ink)" strokeWidth="1.2" />
        <text x="70" y="226" textAnchor="middle" fill="#180B12" fontWeight="600">
          PRINT(&quot;\n&quot;)
        </text>
        <polyline
          points="70,204 70,104 214,104"
          fill="none"
          stroke="var(--zine-accent)"
          strokeWidth="2"
          strokeDasharray="5 4"
          markerEnd="url(#arrow-bug)"
        />
      </svg>
    </div>
  );
}
