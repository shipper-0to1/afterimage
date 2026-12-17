# Afterimage

**Capture the emotional residue of moments.**

Afterimage is a local-first journal for what *remains* after an experience ends — not the event itself, but the feeling that lingered. Each entry (a “residue”) has an intensity and a half-life. Cards fade in real time as the half-life passes. When a residue fully fades, it settles into **sediment**: a quiet, searchable archive of what once stayed with you.

No streaks. No productivity metrics. No guilt. Just a living map of afterimages.

## Why this exists

Most journals ask “what happened?”  
Afterimage asks **“what stayed?”**

The half-life mechanic makes time visible. A sharp argument might leave a week-long residue; a perfect cup of coffee might fade by evening. Over months you see the climate of your inner weather — storms, traces, still air.

## Features

- **Residues** — short entries with intensity (1–5) and half-life (fleeting → a month)
- **Live fading** — opacity decays according to the half-life curve
- **Emotional climate** — aggregate “weather” of currently active residues
- **Sediment** — fully faded residues become permanent archive
- **Local-first** — everything stays in your browser (Zustand + localStorage)
- **Color & place** — optional anchors for memory

## Stack

- Vite + React + TypeScript
- Tailwind CSS v4
- Zustand (persisted)
- date-fns
- Fraunces + IBM Plex Mono

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Philosophy

Residue is not data to optimize. It is evidence that something touched you. Let it fade.

---

MIT License
