# BERKOM ZINE — Design System (`DESIGN.md`)

## Visual World
**Avant-Garde Pinky Art Magazine / Risograph Editorial Spread.**
A full-bleed asymmetric two-column magazine spread:
- **Left Column (Drenched Art Plate):** Saturated, color-committed risograph art field (38–42% of desktop width) featuring generative layered SVG compositions (`mix-blend-multiply` / `screen` overprints, diagonal engraving hatch patterns, halftone dot screens), monumental italic `Bodoni Moda` spread numerals, and tactile palette swatches.
- **Right Column (Editorial Working Spread):** Quiet, high-contrast reading and working paper separated strictly by `1px` hairlines (`--zine-hairline`), generous editorial whitespace, and zero floating/nested card shells or hard offset shadows.

## Typography
- **Display:** `Bricolage Grotesque` (weights 500–800) — expressive contemporary editorial headlines and question prompts (`max-w-[60ch]`, tight `-0.02em` tracking).
- **Editorial Serif Accent:** `Bodoni Moda` (italic 400–900) — monumental spread numerals, option indices (`a.`, `b.`, `c.`), and masthead flair.
- **UI & Body:** `Manrope` (400–700) — crisp reading clarity with `tabular-nums`.
- **Code & Trace Tables:** `JetBrains Mono` (400–600) — reserved strictly for Python code, terminal output, and step-by-step trace tables.

## Color Strategy (Committed — 6 Rotating Editions)
1. **ED.01 Magenta Press** — Plate `#E91E78`, Paper `#FCF6F8`, Ink `#1D0B14`, Pop `#F4E04D` / `#FF6B4A`
2. **ED.02 Orchid & Vermilion** — Plate `#C233B2`, Paper `#FDF5FA`, Ink `#1A0E26`, Pop `#FF5A3C` / `#FFBD7A`
3. **ED.03 Berry & Chartreuse** — Plate `#D61F69`, Paper `#FAF8F3`, Ink `#14201A`, Pop `#CBEF43` / `#67E8F9`
4. **ED.04 Flamingo & Cobalt** — Plate `#FF3B6B`, Paper `#FFF7F4`, Ink `#121733`, Pop `#2948E6` / `#FDE047`
5. **ED.05 Rose & Lavender** — Plate `#F0428A`, Paper `#F8F4FC`, Ink `#1E102C`, Pop `#A78BFA` / `#5EEAD4`
6. **ED.06 Noir Magenta (Darkroom)** — Plate `#E6227A`, Paper `#120911`, Ink `#F8EDF3`, Pop `#E8F551` / `#A855F7`

## Craft & Interaction Rules
- **Hairlines over boxes:** Interactive options use full-width `1px` hairline-ruled rows with soft surface tint shifts (`--zine-surface-tint`).
- **One authored motion:** Subtle `360ms cubic-bezier(0.16, 1, 0.3, 1)` page-spread reveal (`animate-spread`) and smooth `520ms` color-field transitions on every Next flip.
- **Themed browser surfaces:** Custom `::selection`, `caret-color`, `:focus-visible`, `tabular-nums`, and palette-tinted scrollbars.
