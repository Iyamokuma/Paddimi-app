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
| Display headlines | Inter Tight | `font-display` (default for `h1`–`h3`) |
| Accent words | Inter Tight italic | `accent` |
| Body & UI | Inter | `font-sans` |
| Codes & labels | JetBrains Mono | `font-mono` |

Colour: a deep-navy night palette (`ink`) lit by `electric` blue, with indigo `brand` tints for light surfaces. Gold stays in the logo and for "warning" states.

Useful building blocks:

- `buttonClasses({ variant, size })` — style a `<Link>` as a button (`light` = white pill on dark, `electric` = blue pill on light, plus `primary`, `glass`, `dark`, `whatsapp`, …)
- `<Starfield>` — twinkling star canvas used behind dark headers (pauses off-screen, still frame for reduced motion)
- `useScrollProgress(ref)` — writes a 0–1 scroll value to `--p` for scroll-linked CSS effects (the product tilt and word-by-word statement on the homepage)
- `<CodeInput>` — 4-box redemption-code entry
- `<Reveal>` — fade-up on scroll (respects `prefers-reduced-motion`)
- `<SectionHeading>` / `<Eyebrow>` — consistent section titles
- Backgrounds: `bg-horizon` (homepage hero), `bg-aurora`, `bg-grid`, `bg-noise`; text: `text-gradient-sky`, `text-gradient-brand`

The homepage search (`HeroCommand`) links into the wizards with `?service=<id>` and, for affidavits, `&state=<state>`.

## Build

```bash
npm run build
npm run preview
```
