# Berkom Zine *(Latihan UAS Berkom)*

A single-session, pressure-free endless **UAS Berpikir Komputasional** drilling and Python learning studio built around **80 real past UAS questions** (Python 3, Flowcharts, Pseudocode, and OOP).

**Live:** [uasberkom.vercel.app](https://uasberkom.vercel.app)

## Features

- **Endless 1-Question-Per-Screen Practice** — Calm, timer-free drilling across Python, Flowchart, Pseudocode, and OOP questions
- **In-Browser Python Editor (Pyodide)** — Run and test Python snippets directly in the browser with no local setup
- **Step-by-Step Explanations** — Trace tables and structured solutions paired with concept review modules

## Tech Stack

- **Framework:** Next.js (App Router), React, TypeScript
- **UI:** Tailwind CSS, Lucide React
- **Runtime:** Pyodide (in-browser Python 3)

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Project Structure

```text
berkom-zine/
├── src/
│   ├── app/           # Next.js App Router entry
│   ├── components/    # Quiz, editor, and study UI components
│   ├── data/          # Question bank & module content
│   ├── hooks/         # Client state hooks
│   ├── lib/           # Helpers & Pyodide integration
│   └── types/         # TypeScript definitions
├── PRODUCT.md         # Product context and user flow
└── DESIGN.md          # Visual design guidelines
```
