export interface ZineTheme {
  id: string;
  issueName: string;
  editionCode: string;
  isDark?: boolean;
  paper: string;
  surface: string;
  surfaceTint: string;
  ink: string;
  inkMuted: string;
  hairline: string;
  plate: string;
  plateInk: string;
  accent: string;
  accentFg: string;
  pop: string;
  popAlt: string;
  codeBg: string;
  codeFg: string;
  ok: string;
  okTint: string;
  err: string;
  errTint: string;
  artColors: [string, string, string, string];
}

export const ZINE_THEMES: ZineTheme[] = [
  {
    id: "magenta-press",
    issueName: "Magenta Press",
    editionCode: "ED.01",
    paper: "#FCF6F8",
    surface: "#FFFFFF",
    surfaceTint: "#F5E4EB",
    ink: "#1D0B14",
    inkMuted: "#6B4356",
    hairline: "rgba(29, 11, 20, 0.14)",
    plate: "#E91E78",
    plateInk: "#FFF7FA",
    accent: "#D9166C",
    accentFg: "#FFFFFF",
    pop: "#F4E04D",
    popAlt: "#FF6B4A",
    codeBg: "#170C13",
    codeFg: "#F9EBF2",
    ok: "#107C51",
    okTint: "#E4F6EE",
    err: "#C91C57",
    errTint: "#FDE7EF",
    artColors: ["#F4E04D", "#FF8AC4", "#361229", "#FF6B4A"],
  },
  {
    id: "orchid-vermilion",
    issueName: "Orchid & Vermilion",
    editionCode: "ED.02",
    paper: "#FDF5FA",
    surface: "#FFFFFF",
    surfaceTint: "#F2E2F0",
    ink: "#1A0E26",
    inkMuted: "#624675",
    hairline: "rgba(26, 14, 38, 0.14)",
    plate: "#C233B2",
    plateInk: "#FFF7FE",
    accent: "#B829A8",
    accentFg: "#FFFFFF",
    pop: "#FF5A3C",
    popAlt: "#FFBD7A",
    codeBg: "#160E21",
    codeFg: "#F7EEFF",
    ok: "#117D59",
    okTint: "#E3F6EF",
    err: "#D42A5E",
    errTint: "#FDE8EE",
    artColors: ["#FF5A3C", "#FFBD7A", "#220D38", "#F9A8D4"],
  },
  {
    id: "berry-chartreuse",
    issueName: "Berry & Chartreuse",
    editionCode: "ED.03",
    paper: "#FAF8F3",
    surface: "#FFFFFF",
    surfaceTint: "#EFECE1",
    ink: "#14201A",
    inkMuted: "#4B6156",
    hairline: "rgba(20, 32, 26, 0.14)",
    plate: "#D61F69",
    plateInk: "#FFF7FA",
    accent: "#C81960",
    accentFg: "#FFFFFF",
    pop: "#CBEF43",
    popAlt: "#67E8F9",
    codeBg: "#111B16",
    codeFg: "#ECF9F2",
    ok: "#0E7A4E",
    okTint: "#E2F6EC",
    err: "#C81E56",
    errTint: "#FCE7EE",
    artColors: ["#CBEF43", "#FF9EC4", "#12261E", "#67E8F9"],
  },
  {
    id: "flamingo-cobalt",
    issueName: "Flamingo & Cobalt",
    editionCode: "ED.04",
    paper: "#FFF7F4",
    surface: "#FFFFFF",
    surfaceTint: "#F8E5DE",
    ink: "#121733",
    inkMuted: "#4E557A",
    hairline: "rgba(18, 23, 51, 0.14)",
    plate: "#FF3B6B",
    plateInk: "#FFF8F9",
    accent: "#E32959",
    accentFg: "#FFFFFF",
    pop: "#2948E6",
    popAlt: "#FDE047",
    codeBg: "#11142B",
    codeFg: "#EEF1FF",
    ok: "#107C55",
    okTint: "#E3F6EE",
    err: "#D42653",
    errTint: "#FDE7EC",
    artColors: ["#2948E6", "#FDE047", "#18143B", "#FFB3C6"],
  },
  {
    id: "rose-lavender",
    issueName: "Rose & Lavender",
    editionCode: "ED.05",
    paper: "#F8F4FC",
    surface: "#FFFFFF",
    surfaceTint: "#ECE2F7",
    ink: "#1E102C",
    inkMuted: "#5E4975",
    hairline: "rgba(30, 16, 44, 0.14)",
    plate: "#F0428A",
    plateInk: "#FFF7FB",
    accent: "#D92D75",
    accentFg: "#FFFFFF",
    pop: "#A78BFA",
    popAlt: "#5EEAD4",
    codeBg: "#170F24",
    codeFg: "#F5EEFF",
    ok: "#0E7E5A",
    okTint: "#E1F6EF",
    err: "#CC215E",
    errTint: "#FDE8F0",
    artColors: ["#5EEAD4", "#C4B5FD", "#291042", "#FDE68A"],
  },
  {
    id: "noir-darkroom",
    issueName: "Noir Magenta",
    editionCode: "ED.06",
    isDark: true,
    paper: "#120911",
    surface: "#1B0F1A",
    surfaceTint: "#291627",
    ink: "#F8EDF3",
    inkMuted: "#C2A1B5",
    hairline: "rgba(248, 237, 243, 0.14)",
    plate: "#E6227A",
    plateInk: "#FFF6FA",
    accent: "#FF52A1",
    accentFg: "#140812",
    pop: "#E8F551",
    popAlt: "#A855F7",
    codeBg: "#0B050B",
    codeFg: "#FBEAF3",
    ok: "#4ADE80",
    okTint: "rgba(74, 222, 128, 0.14)",
    err: "#FF6B9D",
    errTint: "rgba(255, 107, 157, 0.16)",
    artColors: ["#E8F551", "#1B0819", "#A855F7", "#FF99C8"],
  },
];

export function applyZineTheme(theme: ZineTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--zine-paper", theme.paper);
  root.style.setProperty("--zine-surface", theme.surface);
  root.style.setProperty("--zine-surface-tint", theme.surfaceTint);
  root.style.setProperty("--zine-ink", theme.ink);
  root.style.setProperty("--zine-ink-muted", theme.inkMuted);
  root.style.setProperty("--zine-hairline", theme.hairline);
  root.style.setProperty("--zine-plate", theme.plate);
  root.style.setProperty("--zine-plate-ink", theme.plateInk);
  root.style.setProperty("--zine-accent", theme.accent);
  root.style.setProperty("--zine-accent-fg", theme.accentFg);
  root.style.setProperty("--zine-pop", theme.pop);
  root.style.setProperty("--zine-pop-alt", theme.popAlt);
  root.style.setProperty("--zine-code-bg", theme.codeBg);
  root.style.setProperty("--zine-code-fg", theme.codeFg);
  root.style.setProperty("--zine-ok", theme.ok);
  root.style.setProperty("--zine-ok-tint", theme.okTint);
  root.style.setProperty("--zine-err", theme.err);
  root.style.setProperty("--zine-err-tint", theme.errTint);
}
