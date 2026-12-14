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

  const tokens = codePart.split(
    /("[^"]*"|'[^']*'|\b[A-Za-z_][A-Za-z0-9_]*\b|\b\d+(?:\.\d+)?\b)/g
  );

  const nodes: React.ReactNode[] = tokens.map((tok, i) => {
    if (!tok) return null;
    if (
      (tok.startsWith('"') && tok.endsWith('"')) ||
      (tok.startsWith("'") && tok.endsWith("'"))
    ) {
      return (
        <span key={i} className="text-[#F4E04D]">
          {tok}
        </span>
      );
    }
    if (PY_KEYWORDS.has(tok)) {
      return (
        <span key={i} className="text-[#FF74B7] font-semibold">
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

export function CodeBlock({
  code,
  language = "python",
  label,
}: CodeBlockProps) {
  const lines = code.trimEnd().split("\n");

  return (
    <div
      className="rounded-xl overflow-hidden font-mono text-[13.5px] leading-6"
      style={{
        backgroundColor: "var(--zine-code-bg)",
        color: "var(--zine-code-fg)",
      }}
    >
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10 text-[11px] tracking-widest uppercase text-white/55">
        <span>{label || (language === "pseudocode" ? "Pseudocode" : "Python 3")}</span>
        <span className="tabular-nums">{lines.length} baris</span>
      </div>
      <div className="p-4 overflow-x-auto">
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, idx) => (
              <tr key={idx}>
                <td className="pr-4 select-none text-right text-xs text-white/25 align-top w-6 tabular-nums">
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
