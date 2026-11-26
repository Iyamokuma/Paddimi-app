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

Colour: two calm colours from the logo — plum (`brand`, logo purple ≈ `brand-600` #371f4e) and forest green (`green`, logo green ≈ `green-600` #0f6e4e) — on soft neutrals, with plum-black `ink` for dark surfaces. Plum carries primary buttons; green is the accent, success and WhatsApp colour. Gold appears only in the logo and "warning" states.

Useful building blocks:

- `buttonClasses({ variant, size })` — style a `<Link>` as a button (`primary` = plum pill, `light` = white pill on dark, plus `glass`, `dark`, `whatsapp`, …)
- `useScrollProgress(ref)` — writes a 0–1 scroll value to `--p` for scroll-linked CSS effects (the product-demo tilt and word-by-word statement on the homepage)
- `<CodeInput>` — 4-box redemption-code entry
- `<Reveal>` — fade-up on scroll (respects `prefers-reduced-motion`)
- `<SectionHeading>` / `<Eyebrow>` — consistent section titles
- Backgrounds: `bg-horizon` (homepage hero), `bg-aurora`, `bg-grid`, `bg-noise`; text: `text-gradient-light`, `text-gradient-brand`

The homepage search (`HeroCommand`) links into the wizards with `?service=<id>` and, for affidavits, `&state=<state>`.

## Build

```bash
npm run build
npm run preview
```
