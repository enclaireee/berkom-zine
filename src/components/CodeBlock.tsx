"use client";

import React from "react";

interface CodeBlockProps {
  code: string;
  language?: "python" | "pseudocode";
  label?: string;
}

const PY_KEYWORDS = new Set([
  "def",
  "class",
  "return",
  "if",
  "elif",
  "else",
  "for",
  "while",
  "in",
  "not",
  "and",
  "or",
  "break",
  "continue",
  "import",
  "from",
  "lambda",
  "True",
  "False",
  "None",
  "self",
  "FUNCTION",
  "RETURN",
  "IF",
  "ELSE",
  "FOR",
  "FROM",
  "TO",
  "SWAP",
  "AND",
]);

function highlightLine(line: string): React.ReactNode[] {
  const commentIdx = line.indexOf("#");
  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : "";

  const tokens = codePart.split(/("[^"]*"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g);

  const nodes: React.ReactNode[] = tokens.map((tok, i) => {
    if (!tok) return null;
    if ((tok.startsWith('"') && tok.endsWith('"')) || (tok.startsWith("'") && tok.endsWith("'"))) {
      return (
        <span key={i} className="text-[#FFE36E]">
          {tok}
        </span>
      );
    }
    if (PY_KEYWORDS.has(tok)) {
      return (
        <span key={i} className="text-[#FF6BB5] font-semibold">
          {tok}
        </span>
      );
    }
    if (/^\d+(\.\d+)?$/.test(tok)) {
      return (
        <span key={i} className="text-[#7BF1A8]">
          {tok}
        </span>
      );
    }
    return <span key={i}>{tok}</span>;
  });

  if (commentPart) {
    nodes.push(
      <span key="comment" className="text-[#B88CA6] italic">
        {commentPart}
      </span>
    );
  }

  return nodes;
}

export function CodeBlock({ code, language = "python", label }: CodeBlockProps) {
  const lines = code.trimEnd().split("\n");

  return (
    <div
      className="rounded-xl border-2 border-[var(--zine-border)] overflow-hidden font-mono text-sm leading-relaxed"
      style={{
        backgroundColor: "var(--zine-code-bg)",
        color: "var(--zine-code-fg)",
      }}
    >
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-white/10 text-[11px] uppercase tracking-widest text-white/60">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF4DA6]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FFE36E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#7BF1A8]" />
        </div>
        <span>{label || (language === "pseudocode" ? "PSEUDOCODE" : "PYTHON 3")}</span>
      </div>
      <div className="p-4 overflow-x-auto">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx}>
                <td className="pr-4 select-none text-right text-xs text-white/30 align-top w-6">
                  {idx + 1}
                </td>
                <td className="whitespace-pre">{highlightLine(line)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
