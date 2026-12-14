export interface ZineTheme {
  id: string;
  issueName: string;
  tagline: string;
  isDark?: boolean;
  paper: string;
  surface: string;
  surfaceAlt: string;
  ink: string;
  inkMuted: string;
  primary: string;
  primaryFg: string;
  secondary: string;
  tertiary: string;
  border: string;
  codeBg: string;
  codeFg: string;
  blobs: [string, string, string, string];
}

export const ZINE_THEMES: ZineTheme[] = [
  {
    id: "rose-riso",
    issueName: "Rose Risograph",
    tagline: "Hot Magenta & Blush Cream",
    paper: "#FFF2F6",
    surface: "#FFFFFF",
    surfaceAlt: "#FFE2EC",
    ink: "#240A18",
    inkMuted: "#6F3A56",
    primary: "#FF2E88",
    primaryFg: "#FFFFFF",
    secondary: "#FFB6D3",
    tertiary: "#FFE36E",
    border: "#240A18",
    codeBg: "#1B0D18",
    codeFg: "#FDE7F3",
    blobs: ["#FF2E88", "#FF85B8", "#FFE36E", "#D946EF"],
  },
  {
    id: "peach-orchid",
    issueName: "Peach & Orchid",
    tagline: "Warm Apricot & Electric Lilac",
    paper: "#FFF4EE",
    surface: "#FFFFFF",
    surfaceAlt: "#FFE4D6",
    ink: "#1E0F28",
    inkMuted: "#65406B",
    primary: "#F43F8E",
    primaryFg: "#FFFFFF",
    secondary: "#FFA878",
    tertiary: "#C49BFF",
    border: "#1E0F28",
    codeBg: "#1A1024",
    codeFg: "#FAF0FF",
    blobs: ["#F43F8E", "#FFA878", "#C49BFF", "#FDE047"],
  },
  {
    id: "mint-berry",
    issueName: "Mint & Raspberry",
    tagline: "Acid Pistachio & Berry Ink",
    paper: "#F1FCF5",
    surface: "#FFFFFF",
    surfaceAlt: "#D9F7E6",
    ink: "#0E241C",
    inkMuted: "#396354",
    primary: "#E11D74",
    primaryFg: "#FFFFFF",
    secondary: "#7BF1A8",
    tertiary: "#FF9E6D",
    border: "#0E241C",
    codeBg: "#0F1E1A",
    codeFg: "#EBFDF4",
    blobs: ["#E11D74", "#7BF1A8", "#FF85B3", "#FF9E6D"],
  },
  {
    id: "lavender-coral",
    issueName: "Lavender Zine",
    tagline: "Soft Lilac & Coral Pink",
    paper: "#F6F2FF",
    surface: "#FFFFFF",
    surfaceAlt: "#EAE0FF",
    ink: "#1A1032",
    inkMuted: "#55437D",
    primary: "#FF3B7F",
    primaryFg: "#FFFFFF",
    secondary: "#C4B5FD",
    tertiary: "#5EEAD4",
    border: "#1A1032",
    codeBg: "#16102B",
    codeFg: "#F3EFFF",
    blobs: ["#FF3B7F", "#A78BFA", "#5EEAD4", "#F472B6"],
  },
  {
    id: "marigold-flamingo",
    issueName: "Flamingo Press",
    tagline: "Butter Paper & Flamingo Pink",
    paper: "#FFF9EA",
    surface: "#FFFFFF",
    surfaceAlt: "#FDEEC8",
    ink: "#26121C",
    inkMuted: "#6D4353",
    primary: "#FF2E7E",
    primaryFg: "#FFFFFF",
    secondary: "#FBBF24",
    tertiary: "#93C5FD",
    border: "#26121C",
    codeBg: "#1F1219",
    codeFg: "#FFF5F8",
    blobs: ["#FF2E7E", "#FBBF24", "#FB7185", "#93C5FD"],
  },
  {
    id: "noir-bubblegum",
    issueName: "Noir Bubblegum",
    tagline: "Midnight Ink & Neon Pink",
    isDark: true,
    paper: "#140914",
    surface: "#211021",
    surfaceAlt: "#311831",
    ink: "#FFF0F7",
    inkMuted: "#D1A3BE",
    primary: "#FF4DA6",
    primaryFg: "#140914",
    secondary: "#A855F7",
    tertiary: "#FDE047",
    border: "#FF85C2",
    codeBg: "#0D060D",
    codeFg: "#FFE4F2",
    blobs: ["#FF4DA6", "#A855F7", "#FDE047", "#FB7185"],
  },
];

export function applyZineTheme(theme: ZineTheme) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.style.setProperty("--zine-paper", theme.paper);
  root.style.setProperty("--zine-surface", theme.surface);
  root.style.setProperty("--zine-surface-alt", theme.surfaceAlt);
  root.style.setProperty("--zine-ink", theme.ink);
  root.style.setProperty("--zine-ink-muted", theme.inkMuted);
  root.style.setProperty("--zine-primary", theme.primary);
  root.style.setProperty("--zine-primary-fg", theme.primaryFg);
  root.style.setProperty("--zine-secondary", theme.secondary);
  root.style.setProperty("--zine-tertiary", theme.tertiary);
  root.style.setProperty("--zine-border", theme.border);
  root.style.setProperty("--zine-code-bg", theme.codeBg);
  root.style.setProperty("--zine-code-fg", theme.codeFg);
}
