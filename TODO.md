# Open questions & TODOs for Sadath

Everything below is marked in `content/site.ts` (search `TODO`). Nothing unconfirmed shows on the site: no TBC or Placeholder chips. Unconfirmed values below either show their best-guess value or are hidden until filled in.

## Career history (LinkedIn wasn't readable; history comes from the 2025 resume on sadath.xyz)
- [ ] **OneTrust start date.** Experience shows just "Present" until it's confirmed (it started in 2026).
- [ ] **Outline start date.** Experience shows just "Present" until it's confirmed.
- [ ] **Uplittle title:** the resume says "Digital Manager", Dribbble says "Visual Designer". Which is right?
- [ ] **Logos:** every Experience row now has a real, full-colour logo tile (sources in `CREDITS.md`). Please check two of them:
  - **Uplittle:** taken from the "Uplittle" design agency's Facebook page (uplittledesign). Its Dribbble profile says "design agency based in Calicut & Bangalore". Confirm it's the right company.
  - **Impetors:** the orange rocket mark from the "Impetors | Basildon" Facebook page. Confirm it's the right company.
  - Tridz and Toolstash are sharper than before but still raster (480px and 512px sources). Vector files would be better.
- [ ] **Experience hover copy** (`details` in `content/site.ts`) is condensed from the 2025 resume. Guessed or unsourced parts:
  - OneTrust: the whole paragraph (privacy and data-governance platform, enterprise compliance workflows) is written without a source.
  - Outline: the description comes from byoutline.co and Studio copy, not the resume.
  - Tridz and Uplittle: "Bengaluru" comes from the resume; the metrics (25%, 15%, 18%, 30%) are the resume's own numbers.
- [ ] **Nile timeline:** the resume says Nile began 02/2022 but the Aquera role began 09/2022. The site shows 2022 – 2026.

## Fractional (new primary offer at /fractional)
- [ ] **Ticket values to confirm:** engagement length (shows "3 months or longer") and capacity (shows "1 spot open"). Both are live with no TBC label, so please confirm or correct them in `fractional.ticket` in `content/site.ts`.
- [ ] **Copy check:** the three Fractional paragraphs are written from your background; tweak anything that doesn't sound like you.
- [ ] **Positioning:** the hero leads with the independent fractional practice, while Experience and About still list OneTrust as current. Confirm how to present both.
- [ ] **Testimonials:** Kind words has 9: three Outline client quotes (byoutline.co) plus six public ADPList mentee reviews, verbatim. The carousel auto-advances every 6s. The Hyper (Zach Sherman) quote was removed everywhere at your request; /fractional now shows Harini Raa (FleetPanda).
- [ ] **Testimonial drafts awaiting approval:** see `TESTIMONIAL_DRAFTS.md` for four drafts plus ready-to-send messages. Aquera, Manafa and ZestMoney are live at your request (credited by company only) before the people approved, so please send the messages and update their wording and titles. Kinn is hidden until you supply the person's name.
- [ ] **Missing testimonials, please paste the exact text with name, role and company.** These four aren't on sadath.xyz, byoutline.co (including the case-study pages), Dribbble or ADPList (all 34 public reviews checked). LinkedIn is blocked, so they're probably LinkedIn recommendations:
  - Ahimanikya Satapathy, Aquera
  - Rizwan, Manafa
  - Abid, ZestMoney
  - Kinn. This is a client company (the animal-hospital dashboard, and a client logo on sadath.xyz). Who at Kinn gave the feedback?

## Content gaps
- [ ] **Signature:** the header, sign-off and hover animation use a script "Sadath" signature drawn for this site (a casual, upright monoline cursive). Swap in your real signature path if you have one (`components/Signature.tsx`).
- [ ] **Toolstash:** the icon now comes from its Product Hunt page. toolstash.co no longer resolves, so the row links to Product Hunt. Restore the link when the site is back. It's now marked "Discontinued" (home and /work); remove `discontinued: true` if it comes back.
- [ ] **OneCV launch year** (shows 2026).
- [ ] **OneCV product screens:** everything in app.onecv.co past sign-in (dashboard, resume editor, analytics) needs an account, and I didn't find a public demo or shared-CV page. So the gallery adds the only public app screen (the resume-styled 404, desktop and mobile) and keeps the marketing crops. Send dashboard/editor screenshots or a public share link you're happy to show, and they'll replace the crops.
- [ ] **OneCV "builder" link:** onecv.co links to onecv.app, which now shows a Lovable "Website Takedown Notice". Fix or remove that link on onecv.co.
- [ ] **Lightnote video:** the YouTube video (Outline Studio channel) is the first slide in Lightnote's viewer. The poster is YouTube's own thumbnail, self-hosted.
- [ ] **About, first line:** "I lead design at Aquera…" is used exactly as you wrote it, but Experience says Aquera ended Apr 2026 and OneTrust is current. Confirm which is right.
- [ ] **About, "10+ years":** the resume starts in Jul 2017 (about 9.5 years). Keep "10+"?
- [ ] **Tenurio:** role is "Co-founder" (from your X bio). Confirm your design/build scope and timeline. Screens now come from tenurio.com and Outline's Tenurio shot.
- [ ] **Enfra:** the new cover shows the current site ("AI agents that find you customers"), but the descriptor still says "AI agents for non-technical teams". Update it?
- [ ] **Enfra:** challenge, approach and outcome are hidden until written. The descriptor ("AI agents for non-technical teams") comes from the pitch deck.
- [ ] **Contractor Management:** time, outcome and the lifecycle diagram are hidden until supplied. It's a case study on /work but not on the home strip.
- [ ] **Capsule Workflow** (was "Workflow Builder"): the screens are branded "Capsule", but sadath.xyz and the Medium case study call it Workflow Builder, and the site still credits it to Aquera. Is Capsule a client, or the product name in the mockups? Fix `meta`/`org` if it isn't Aquera.
- [ ] **Outcome metrics** for Tenurio, Enfra and Contractor Management are hidden until supplied. Nile uses the resume figures (80% adoption, 50% fewer inconsistencies, 30% faster builds).
- [ ] **Dribbble shots without context** (org "Other"): 100ms, Meeting Scheduler, Deductive AI, ZestMoney, Gadgets Reborn, Kinn, Manafa, Prop, Neurophaai, Bsset, Asset. Who was each for, and what year?
- [ ] **Asset Tracking, Manafa, ZestMoney** (Manafa and ZestMoney are on the home strip; Asset Tracking is on /work): each has one image, its sadath.xyz cover. None is on Dribbble. Send more screens if you want a gallery in the viewer, plus client, year and context (they show as "Other" / no year).
- [ ] **Bsset** (home strip): one image, its sadath.xyz cover (not on Dribbble or byoutline.co). Client, year and more screens? **Upzy** (home strip) now has a second screen from byoutline.co and is credited to Outline; year still missing.
- [ ] **Outline (byoutline.co)** is on the home strip, after Enfra (your order starts with Enfra). The cover is your screenshot; the gallery adds the "You shipped it fast" and services sections, captured fresh. I left out the "Two ways to work" pricing section (see Studio pricing below) and the testimonials row (it includes the Hyper quote you removed). Year isn't shown until you confirm it.
- [ ] **Location mismatch:** the share description now says "Based in Dubai, UAE", but the site still says India in these places: About ("I am based in India and working with teams globally." and the "Product Designer, India" line under your name), `person.location` ("Bengaluru, India", not shown on the page), and the /about meta description ("product designer in India"). Which is right?
- [ ] **Go Fractional:** the Dribbble image is a blank video still, so it's skipped. Supply a still if you want it shown.

## Assets
- [ ] **About photo strip:** 10 free Pexels photos (landscapes, cats, football) stand in for your own. Swap in your photos (see `CREDITS.md` and `about.photos` in `content/site.ts`). The headshot is 200px, so it's only used at avatar sizes and as the favicon.
- [ ] **Resume PDF:** the dock serves the 2025 resume (`public/sadath-n-resume.pdf`), kept as is by your choice. It still lists Aquera as current; swap in an updated file when you have one.
- [x] Share image: your "Link thumbnail" (1200×630) is the Open Graph and Twitter card for every page. (Favicon is done too: built from your profile photo by `scripts/make-favicons.mjs`.)
- [ ] **Production domain:** sadath.xyz is served by Netlify (site `sadathn`). Canonical links and the sitemap use `person.siteUrl` (`https://sadath.xyz`); share images follow the host's URL. Every Vercel URL (projects sadat, sadath, sadath_n) is behind Vercel Deployment Protection, so don't share those links: bots get a Vercel login page and no preview.

## NDAs and permissions
- [ ] Is Aquera OK with public Nile UI, Capsule Workflow (Workflow Builder) and Contractor Management screens? (Nile screens are captured from the public docs at nile.aqueralabs.com.)
- [ ] Outline client work (Enfra, Neokred, FleetPanda, Petavue, Tamanna, Upzy): how should credit be shared with Nihal?

## Decisions
- [ ] **Effects defaults:** UI sounds ("Soft") are on by default and snow is on (`effects` in `content/site.ts`). The snowfall ambience sound is gone. Snow is seasonal, so turn it off after winter. Sound levels are the `gain` values in `components/sound.ts`.
- [ ] **Studio pricing:** show the public Outline prices? Capacity shows "1 spot open" (unconfirmed, no label).
- [ ] **Default theme:** currently dark.
