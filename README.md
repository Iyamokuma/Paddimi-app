# PaddimiGlobal

Nigerian-focused web application for requesting legal affidavits and newspaper publications online — no account required.

## Tech Stack

- **React 19** + TypeScript
- **Vite** for build tooling
- **Tailwind CSS v4** for styling
- **React Router** for navigation
- **Lucide React** for icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with service overview |
| `/affidavit` | 4-step affidavit request wizard |
| `/newspaper` | 4-step newspaper publication wizard |
| `/track` | Track request status by redemption code |

## Design System

Tokens, fonts and effect utilities live in `src/index.css` (Tailwind v4 `@theme`).

| Role | Font | Utility |
|------|------|---------|
| Display headlines | Bricolage Grotesque | `font-display` (default for `h1`–`h3`) |
| Accent words | Instrument Serif italic | `accent` |
| Body & UI | Plus Jakarta Sans | `font-sans` |
| Codes & labels | JetBrains Mono | `font-mono` |

Useful building blocks:

- `buttonClasses({ variant, size })` — style a `<Link>` as a button (variants: `gold`, `primary`, `glass`, `dark`, `whatsapp`, …)
- `<CodeInput>` — 4-box redemption-code entry
- `<Reveal>` — fade-up on scroll (respects `prefers-reduced-motion`)
- `<SectionHeading>` / `<Eyebrow>` — consistent section titles
- Backgrounds: `bg-aurora`, `bg-grid`, `bg-grid-light`, `bg-noise`; text: `text-gradient-gold`, `text-gradient-aurora`

## Build

```bash
npm run build
npm run preview
```
