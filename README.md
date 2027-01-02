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
- **Effects** (`components/sound.ts`, `components/Effects.tsx`, `components/prefs.ts`):
  - **UI sounds, "Soft" character** (synthesised Web Audio, no files) on every link, button and `[data-sound]` element via one delegated listener (opt out with `data-sound="off"`). Warm, rounded and quiet: sine and triangle tones at about 400–900 Hz, a few ms of soft attack, a short exponential tail, a low-pass on each voice and on the bus (1.6 kHz). Hover is a barely-there sine breath; a click is a warm soft tap; toggles are a soft rising (on) or falling (off) fifth. They stay silent until the browser allows audio (the first click, tap or key); sounds requested before that are dropped, not queued.
  - **Sound switch**: the header speaker icon turns the UI sounds on or off. On by default (`effects.soundsDefault`), saved as `fx-sounds`. Speaker with waves = on, speaker with a cross = off; `aria-pressed` carries the state. Turning sounds off still plays the soft "off" notes once.
  - **Snow**: the header snowflake icon, saved as `fx-snow`. A canvas with depth layers, gusts and cursor push; it never runs under prefers-reduced-motion.
  - Migration: the removed snowfall ambience's `fx-ambience` key is deleted on first read. The original `fx-sound` switch (which muted everything) becomes `fx-sounds`, so anyone who had chosen silence stays silent.
- **First-visit loader** (`components/BootLoader.tsx`, mark in `components/outline-mark.ts`): Outline's page loader from byoutline.co, recreated. A plain theme-coloured veil with the Outline mark (48px) in the middle. The mark fades in after 420ms (so fast loads never flash it), its four arcs start dim and light clockwise as the page gets ready (DOM parsed, fonts ready, above-the-fold images loaded, window load), and once all four are lit (and the mark has shown for at least 740ms) the veil fades out in 360ms. Failsafes: the script ends it at 6s, CSS hides it at 8s. Once per browser session (`sessionStorage.booted`), driven by an inline head script, so it never shows on client-side navigation or without JS. The hero's entrance animations wait for it. Under reduced motion: the fully lit mark with no fade-in, then a 240ms fade. To replay: open a private window, or run `sessionStorage.removeItem("booted")` and reload.
- **Hero headline glitch** (`HeroIdentity` in `components/Signature.tsx`, CSS in `app/globals.css`): hovering "I’m Sadath, founding designer for startups." flicks an RGB split through jittering horizontal slices for 480ms, then a softer 220ms flicker every 2.6s while the pointer stays. The effect is two `aria-hidden` colour copies over the real text, which never moves. Hovering the name "Sadath" writes the signature instead and cancels the glitch, so the two never play together. Mouse only; off under reduced motion.
- **Mobile header** (below 640px): signature on the left; the status pill, speaker, snowflake and a burger on the right. The burger (`components/MobileMenu.tsx`) opens a small sheet with the page links: focus moves to the first link and is trapped inside, Esc or a tap outside closes it and returns focus to the burger, a link tap closes it, the bars animate to an ✕, and it carries `aria-expanded` and the toggle click sound. Below 360px the pill shortens to "Open" (`person.status.short`).
- **Home hero contact row:** just the email chip and "Book a call". X and LinkedIn are in the dock on every page (About also links X).
- **Discontinued products:** set `discontinued: true` on a product (and its project) in `content/site.ts` to get a muted "Discontinued" badge and a dimmed row on the home page and `/work` (Toolstash).
- **Share image:** `public/og.jpg` (1200×630 baseline JPEG, ~100 KB) at the plain URL `/og.jpg`, with no query string. `lib/meta.ts` sets `og:image` (with `secure_url`, type, size and alt), `twitter:image`, `summary_large_image`, `og:type`, `og:site_name`, and a per-page `og:url` and title on every page. Image and `og:url` use the origin the build is served from (`siteOrigin()`): Netlify's `URL` in production and `DEPLOY_PRIME_URL` on previews, Vercel's production or branch URL, otherwise `person.siteUrl`. Canonical links always point at `person.siteUrl`. To replace the image, save a new 1200×630 JPEG over `public/og.jpg`, set `OG_VERSION` in `lib/meta.ts` (e.g. `"-2"`) and rename the file to match (`og-2.jpg`), so X and Telegram treat it as a new image. To refresh a preview already cached: on X, share the link with a new query (`https://sadath.xyz/?v=2`); on Telegram, send the link to @WebpageBot.
- **Booking dialog** (`components/BookingModal.tsx`, `CalEmbed.tsx`): every "Book a call" trigger (hero chip, status pill, Fractional, case-study and contact buttons, "say hello!") is a real link to `person.bookingUrl` (`https://cal.com/sadath/sync`; the embed's Cal link `sadath/sync` is derived from it, so change it only there) marked `data-booking`. A plain click opens Cal.com's official inline booker (`@calcom/embed-react`) in a native modal `<dialog>`; a modifier or middle click, or no JS, still opens Cal.com in a new tab. The dialog has `aria-modal`, a labelled title, a focus trap (the page behind is inert, so this holds even inside Cal's iframe), scroll lock and the click sound. Esc, ✕ and a backdrop click close it; it goes full-screen below 640px. The booker's code and Cal's `embed.js` load on first open only, and it follows the site theme. If Cal doesn't load within 15s, it shows a link to Cal.com instead. Two things the embed can't do: hide the Cal.com footer (that's a paid Cal account setting, not an embed option), and see Esc pressed while focus is inside the booker (Esc then goes to Cal, e.g. to close its timezone menu).
- **Signature:** `components/Signature.tsx` draws a casual, upright monoline cursive "Sadath" stroke by stroke (header, hero sign-off, About, and on hovering the name in the hero).
- **Project videos:** give a project a `video` media with `video: { youtube: "<id>", title }` and a `image` poster (Lightnote). It becomes the first slide in the viewer, and the card gets a small ▶ Video badge. It shows the self-hosted poster with a play button; only a click loads the `youtube-nocookie.com` player, and it unmounts (stopping playback) when the slide changes or the viewer closes.
- **Selected Work strip** (`components/WorkStrip.tsx`): order is `homeWorkOrder` in `content/site.ts`, with "See more work" closing each loop. It drifts right to left as an infinite, seamless loop (34 px/s; `SPEED`). The cards are rendered three times and the scroll position wraps by one set; only the middle copy is focusable and read out (the copies are `inert`). It eases to a stop on hover, on focus, while the viewer is open, when the pause button is pressed, off-screen and in hidden tabs, and never moves under prefers-reduced-motion (the pause button is hidden there). Any wheel, touch, key or button input takes over, and the drift eases back in 2s after the input stops (`IDLE_MS`). A vertical mouse wheel over the strip scrolls it sideways with momentum (1:1 with the wheel), for up to 1,100px of wheel travel per gesture (`WHEEL_BUDGET`, about two cards); after that, or when a page scroll drifts onto the strip, the page scrolls as normal. Shift+wheel and trackpad swipes scroll it sideways natively.
- **Case studies:** add a `caseStudy` block to a project and it gets a page at `/work/<slug>/`. Projects without one open in the full-screen viewer.
- **Quotes:** `testimonials` in `content/site.ts` (Outline clients plus ADPList mentee reviews, verbatim). The carousel auto-advances (pauses on hover/focus, off under reduced motion). A quote without `text` is hidden.
- **Resume:** the dock's Resume button opens `person.resumePdf` (`/sadath-n-resume.pdf`, the 2025 resume from sadath.xyz) in a new tab. Replace the file in `public/` to update it.
- **Theme:** `person.defaultTheme` (`"dark" | "light" | "system"`). Visitors' choice is saved in `localStorage`.
- Search for `TODO` to find everything that still needs input; see [`TODO.md`](TODO.md).

## Routes

| Route | What |
|---|---|
| `/` | Home: intro hook, selected work strip, things I'm building, experience, contact |
| `/fractional/` | The fractional design offer (same single column as /about and /studio: copy, buttons, ticket card, then the quote) |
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
- Lighthouse (mobile, throttled, gzip): home 91 / 100 / 100 / 100, case study 95 / 100 / 100 / 100. (Measured before the cursor and About strip were added.)
- **Experience rows** open on mouse hover or keyboard focus; a click or tap pins them (`aria-expanded`).
- **Dot cursor** (`components/Cursor.tsx`): only on fine, hovering pointers. It never takes pointer events, hands back the native cursor over text fields, and tracks exactly under reduced motion.
- **About photo strip**: a CSS marquee that pauses on hover or focus and becomes a static, scrollable row under reduced motion.

Favicons are generated from the profile photo with `node scripts/make-favicons.mjs [photo]`. Photo and font credits are in `CREDITS.md`.
