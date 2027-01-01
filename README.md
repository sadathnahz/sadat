# sadat

Personal portfolio of **Sadath N**: product designer in India, founding/fractional designer for startups, and co-founder of [Outline](https://www.byoutline.co).

The story follows benlau.design's structure (hook → selected work → case studies told as Challenge / How we worked / Outcome → studio → about, with every page ending in an ask). The visual system follows beyza.io's patterns: a narrow column, small quiet type, a left dot nav, a full-bleed media strip, a full-screen viewer, a floating dock, light/dark themes and a blur-in on load. All copy is original.

## Stack

- Next.js 16 (App Router) + TypeScript, static export (`output: "export"`)
- Tailwind CSS v4, Motion (Framer Motion)
- [Allo](https://allo.joshpuckett.me) by Josh Puckett (SIL OFL 1.1, self-hosted in `app/fonts/allo/`) for all UI and body text; Geist Mono for small labels; Caveat as a placeholder handwritten accent

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
npm run lint
```

## Edit content

**All copy and project data lives in [`content/site.ts`](content/site.ts).** Components only handle layout and behaviour.

- **Images:** put source PNG/JPGs in a folder as `<slug>/<name>.png`, run `node scripts/optimize-images.mjs <folder>` (writes AVIF + WebP at 640/1280/1920 into `public/work/` and updates `content/work-images.json`), then set `image: "<slug>/<name>"` on the media in `content/site.ts`. Media with neither `image` nor `src` renders as a labelled wireframe placeholder.
- **Logos:** Experience rows use full-colour square tiles in `public/logos/*-tile.png` (120px; sources in `CREDITS.md`). Client logos in `public/logos/clients/` are single-colour SVGs, inverted in dark mode.
- **Effects:** synthesised Web Audio UI sounds (`components/sound.ts`, no audio files) on every link, button and `[data-sound]` element via one delegated listener (opt out with `data-sound="off"`); a quiet looping snowfall ambience while snow and sound are both on (starts after the first interaction, fades in/out, ducks under every UI sound); plus a canvas snow layer (`components/Effects.tsx`). Both have header toggles (beside the status pill), saved in localStorage. Defaults live in `effects` in `content/site.ts`. Snow has depth layers, gusts and cursor push; it never runs under prefers-reduced-motion.
- **Signature:** `components/Signature.tsx` draws a casual, upright monoline cursive "Sadath" stroke by stroke (header, hero sign-off, About, and on hovering the name in the hero).
- **Case studies:** add a `caseStudy` block to a project and it gets a page at `/work/<slug>/`. Projects without one open in the full-screen viewer.
- **Quotes:** `testimonials` in `content/site.ts` (Outline clients plus ADPList mentee reviews, verbatim). The carousel auto-advances (pauses on hover/focus, off under reduced motion). A quote without `text` is hidden.
- **Resume:** the dock's Resume button opens `person.resumePdf` (`/sadath-n-resume.pdf`, the 2025 resume from sadath.xyz) in a new tab. Replace the file in `public/` to update it.
- **Theme:** `person.defaultTheme` (`"dark" | "light" | "system"`). Visitors' choice is saved in `localStorage`.
- Search for `TODO` to find everything that still needs input; see [`TODO.md`](TODO.md).

## Routes

| Route | What |
|---|---|
| `/` | Home: intro hook, selected work strip, things I'm building, experience, contact |
| `/fractional/` | The fractional design offer |
| `/work/` | Project index (case studies, studio work, products) with hover previews |
| `/work/[slug]/` | Case study template: `nile-ui`, `tenurio`, `enfra`, `contractor-management` |
| `/studio/` | Outline: how to work together (spec card, services, quotes) |
| `/about/` | Auto-scrolling photo strip and the longer story |

## Deploy

It's a static export, so it deploys to any static host. On **Vercel**, import the repo and the defaults work. On other hosts, upload `out/`.

## Accessibility and motion

- Keyboard focus rings, skip link and focus-trapped dialogs (Esc closes them).
- Arrow keys work in the viewer.
- `prefers-reduced-motion` disables the reveals, traces and springs.
- The load reveal is pure CSS, so content never waits on JS.
- Lighthouse (mobile, throttled, gzip): home 91 / 100 / 100 / 100, case study 95 / 100 / 100 / 100. (Measured before the loader, cursor and About strip were added.)
- **Experience rows** open on mouse hover or keyboard focus; a click or tap pins them (`aria-expanded`).
- **First-visit loader** (`components/BootLoader.tsx`): an SVG football that bounces with squash and stretch, spins and casts a shadow that grows as it lands. Once per browser session, at least 1.4s (longer if fonts/DOM take longer, capped at 3.5s), then it fades and lifts into the hero. Driven by an inline script, so it never shows on client-side navigation or without JS. Under reduced motion it shows a still ball for 0.7s. `<html aria-busy>` while it shows. To replay it: open a private window, or run `sessionStorage.removeItem("booted")` in the console and reload.
- **Dot cursor** (`components/Cursor.tsx`): only on fine, hovering pointers. It never takes pointer events, hands back the native cursor over text fields, and tracks exactly under reduced motion.
- **About photo strip**: a CSS marquee that pauses on hover or focus and becomes a static, scrollable row under reduced motion.

Favicons are generated from the profile photo with `node scripts/make-favicons.mjs [photo]`. Photo and font credits are in `CREDITS.md`.
