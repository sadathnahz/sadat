/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  All copy and project data for the site lives in this one file.
 *  Edit text here; components only handle layout and behaviour.
 *
 *  Conventions
 *  - `todo` fields are notes for Sadath. They never render as body copy, but
 *    placeholders that depend on them are clearly labelled in the UI.
 *  - Images: run `node scripts/optimize-images.mjs <dir>` on originals laid out
 *    as <slug>/<name>.png, then reference them here as `image: "<slug>/<name>"`.
 *    Media without `image` (or `src`) renders as a labelled placeholder stage.
 *  - Search this file for "TODO" to find everything that still needs input.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type PlaceholderKind =
  | "browser"
  | "phone"
  | "components"
  | "tokens"
  | "flow"
  | "dashboard"
  | "brand"
  | "photo";

export type Media = {
  /** Shape of the placeholder drawn when there is no image. */
  kind: PlaceholderKind;
  /** Short caption under the stage (also used as alt text if `alt` is empty). */
  caption: string;
  alt?: string;
  /** Optimised image key from content/work-images.json, e.g. "nile-ui/hero". */
  image?: string;
  /** Raw path under /public (not optimised). Prefer `image`. */
  src?: string;
  /** Force the image to fill and crop ("cover") or sit inside the stage ("contain"). Default: auto by aspect. */
  fit?: "cover" | "contain";
  /** What the real asset should be. Shown on the placeholder. */
  todo?: string;
  /** A YouTube video shown in the viewer (lazy; `image` is its self-hosted poster). */
  video?: { youtube: string; title: string };
};

export type Quote = {
  name: string;
  /** Role and company exactly as credited, e.g. "Founder, Enfra". */
  title: string;
  /** Company wordmark under /public (black on transparent; inverted in dark mode). */
  logo?: string;
  /** Verbatim quote. Quotes without text never render. */
  text?: string;
  todo?: string;
  /** Where the quote was published, e.g. an ADPList mentee review. */
  source?: { label: string; href: string };
  /**
   * Only approved quotes render. Drafts (written for the person to approve or edit, see
   * TESTIMONIAL_DRAFTS.md) stay `false` until they sign off on the exact text and title.
   */
  approved: boolean;
};

export type Link = { label: string; href: string };

export type CaseStudy = {
  /** One-line "what it is", used as the page title. */
  title: string;
  links: Link[];
  time: string;
  role: string;
  /** Initials for the team avatar stack. */
  team: { name: string; initials: string }[];
  teamExtra?: number;
  challenge: string;
  approach: string;
  outcome: string;
  /** Outcome metrics. `value` empty = placeholder chip. */
  metrics: { label: string; value?: string }[];
  quote?: Quote;
  media: Media[];
  beforeAfter?: { before: Media; after: Media };
  todo?: string[];
};

export type Project = {
  slug: string;
  name: string;
  /** Retired product: shown dimmed with a "Discontinued" badge in lists. */
  discontinued?: boolean;
  /** 3–5 words, shown next to the name in lists. */
  descriptor: string;
  /** Card subtitle, e.g. "Design system · Aquera". */
  meta: string;
  /** Where the work was done. "Other" = context not confirmed yet. */
  org: "Aquera" | "Outline" | "Personal" | "Other";
  year: string;
  tags: string[];
  cover: Media;
  /** Extra images shown after the cover in the full-screen viewer. */
  gallery?: Media[];
  /** A video slide shown first in the viewer (before the cover); the card gets a ▶ badge. */
  video?: Media;
  /** Two short paragraphs for the full-screen viewer. */
  viewer: string[];
  /** External link for visual-only entries (Dribbble, Medium, live site). */
  href?: Link;
  /** Show in the home page strip (case studies always show). */
  featured?: boolean;
  /** Present = has an on-site case study at /work/<slug>. */
  caseStudy?: CaseStudy;
};

export const LIGHTNOTE_URL =
  "https://chromewebstore.google.com/detail/lightnote-%E2%80%93-notes-on-any/pimndcjgceihdobalhhffpiiacacbilh";

// ─── Person ──────────────────────────────────────────────────────────────────

export const person = {
  name: "Sadath",
  fullName: "Sadath N",
  role: "Senior Product Designer",
  company: "OneTrust",
  location: "Bengaluru, India",
  email: "sadathn6@gmail.com", // Public on sadath.xyz and the 2025 resume.
  bookingUrl: "https://cal.com/sadath/sync",
  siteUrl: "https://sadath.xyz", // TODO: confirm the production domain.
  /** Header status pill. Set `show: false` to hide it. */
  status: {
    show: true,
    label: "Open to work",
    /** Used on very narrow phones (under 360px) so the header pill fits beside the signature. */
    short: "Open",
  },
  /** Path under /public. Leave empty to hide the PDF button in the resume dialog. */
  // The 2025 resume from sadath.xyz, self-hosted. TODO: it still lists Aquera as current; swap in an updated PDF.
  resumePdf: "/sadath-n-resume.pdf",
  /** Default colour theme when the visitor hasn't picked one. */
  defaultTheme: "dark" as "dark" | "light" | "system",
  footerYear: 2026,
};

/** Ambient effects. Visitors' choices are saved in localStorage and override these defaults. */
export const effects = {
  /** UI hover/click/toggle sounds ("Soft"), toggled by the header speaker icon. On by default. */
  soundsDefault: true,
  /** Falling snow (seasonal). Never runs under prefers-reduced-motion. */
  snowDefault: true,
};

export const socials = {
  x: { label: "X", handle: "@Sadathn_", href: "https://x.com/Sadathn_" },
  linkedin: { label: "LinkedIn", handle: "in/sadathn", href: "https://www.linkedin.com/in/sadathn/" },
  dribbble: { label: "Dribbble", handle: "sadathn", href: "https://dribbble.com/sadathn" },
  medium: { label: "Medium", handle: "@sadat.n", href: "https://medium.com/@sadat.n" },
  github: { label: "GitHub", handle: "sadathnahz", href: "https://github.com/sadathnahz" },
  outline: { label: "Outline", handle: "byoutline.co", href: "https://www.byoutline.co" },
} as const;

export const seo = {
  title: "Sadath — Founding designer for startups",
  description:
    "Product designer for early-stage startups and small-to-mid-sized B2B businesses. Based in Dubai, UAE.",
};

// ─── Home ────────────────────────────────────────────────────────────────────

export const home = {
  /** Sections for the left dot nav, in page order. */
  nav: [
    { id: "overview", label: "Overview" },
    { id: "work", label: "Selected work" },
    { id: "building", label: "Building" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
  intro: {
    // Copy from Sadath, verbatim. "Sadath" in the headline plays the signature on hover.
    identity: { before: "I’m ", name: "Sadath", after: ", founding designer for startups." },
    // The `circled` phrase gets a hand-drawn ring and links to `circledHref`.
    what: {
      before: "I run an independent ",
      circled: "fractional design",
      circledHref: "/fractional/",
      after: " practice for early/mid-stage teams, where I help shape what to build and ship 0→1 products that scale.",
    },
    belief: ["I believe good design should feel obvious. Intentional in every choice, crafted with care."],
  },
  workHeading: "Selected work",
  workBlurb: "Products I’ve designed for startups, enterprise teams, and myself.",
  buildingHeading: "Things I’m building",
  experienceHeading: "Experience",
  contact: {
    // Copy from Sadath, verbatim.
    heading: "What shall we create next?",
    body: "Have something in mind? Let’s make it happen together.",
    signoff: "say hello!",
  },

};

// ─── Projects ────────────────────────────────────────────────────────────────

export const projects: Project[] = [
  {
    slug: "nile-ui",
    name: "Nile UI",
    descriptor: "Aquera’s design system",
    meta: "Design system · Aquera",
    org: "Aquera",
    year: "2022 – 2026",
    tags: ["Design system", "Enterprise", "Accessibility"],
    cover: { kind: "components", caption: "Nile design system: one system, every product", image: "nile-ui/hero" },
    gallery: [
      { kind: "dashboard", caption: "A workspace built entirely from Nile components", image: "nile-ui/workspace" },
      { kind: "components", caption: "Live components: toggles, toasts, KPI charts, progress and status", image: "nile-ui/components-grid" },
    ],
    viewer: [
      "Nile UI was the design system behind Aquera’s identity and HR-integration products: tokens, components and patterns for setup flows, sync status and permissions.",
      "I established and led it, from foundations to the public docs at nile.aqueralabs.com.",
    ],
    caseStudy: {
      title: "The design system behind Aquera’s identity and HR-integration products",
      links: [{ label: "View the docs", href: "https://nile.aqueralabs.com" }],
      time: "2022 – 2026", // TODO: resume lists Nile from 02/2022 but Aquera from 09/2022; confirm.
      role: "Established and led the system",
      team: [
        { name: "Sadath", initials: "SN" },
        { name: "TODO: teammate", initials: "··" },
      ],
      teamExtra: 2, // TODO: real team size.
      challenge:
        "Aquera connects HR systems to identity platforms, so the product is full of field mappings, sync rules and permission states. Screens had been built one feature at a time, and the same problems kept getting solved in slightly different ways.",
      approach:
        "I set up Nile as the shared language between design and engineering: design tokens, interaction models and accessibility guidelines first, then components and patterns for the hard parts. Structured docs, a governance model and a Figma plugin that tracked adoption kept teams on it, and workshops spread the habits.",
      outcome:
        "Nile became the default way Aquera’s products were built. Adoption reached 80%, UI inconsistencies fell by half, UI build time dropped 30%, and the system met WCAG 2.2 AA.",
      metrics: [
        { label: "Adoption across teams", value: "80%" },
        { label: "Fewer UI inconsistencies", value: "50%" },
        { label: "Faster UI build time", value: "30%" },
      ],
      media: [
        { kind: "components", caption: "nile.aqueralabs.com: tokens, components and patterns for enterprise screens", image: "nile-ui/hero" },
        { kind: "dashboard", caption: "A full workspace assembled from Nile components", image: "nile-ui/workspace" },
        { kind: "components", caption: "Components in context: approvals, toasts, KPI charts and progress", image: "nile-ui/components-grid" },
        { kind: "dashboard", caption: "Visualizations: one config API for 54 chart types", image: "nile-ui/visualizations" },
        { kind: "flow", caption: "Flow: a node-based editor for workflows and org charts", image: "nile-ui/flow" },
        { kind: "components", caption: "AI components for chat, tool calls and agent runs", image: "nile-ui/ai-components" },
        { kind: "components", caption: "The component library docs", image: "nile-ui/components" },
      ],
      todo: ["Confirm Aquera is OK with a public case study and screenshots (NDA)."],
    },
  },
  {
    slug: "tenurio",
    name: "Tenurio",
    descriptor: "Contractor access, automated",
    meta: "IAM product · Outline",
    org: "Outline",
    year: "2026",
    tags: ["Identity & access", "B2B SaaS", "Own product"],
    cover: { kind: "dashboard", caption: "Tenurio dashboard: active, expiring and overdue contractors", image: "tenurio/dashboard" },
    gallery: [
      { kind: "browser", caption: "tenurio.com: contractor identity with lifecycle control", image: "tenurio/hero" },
      { kind: "flow", caption: "How it works: add contractors, assign a sponsor and an end date", image: "tenurio/how-it-works" },
    ],
    viewer: [
      "Tenurio manages contractor identity and access for IT and Security teams. Every contractor gets a sponsor and an end date; access is revoked automatically when it passes.",
      "Built at Outline as the studio’s own product. Live at tenurio.com.",
    ],
    href: { label: "Try Tenurio", href: "https://tenurio.com" },
    caseStudy: {
      title: "Contractor identity and access, with an end date built in",
      links: [{ label: "Try it", href: "https://tenurio.com" }],
      time: "2026", // TODO: confirm timeline (blog started Mar 2026).
      role: "Co-founder", // From Sadath's X bio ("Cofounder of … tenurio.com"). TODO: confirm design/build scope.
      team: [
        { name: "Sadath", initials: "SN" },
        { name: "Nihal Abdul Bari", initials: "NA" },
      ],
      challenge:
        "Contractors get access on day one and often keep it long after the contract ends. IT and Security teams track them in spreadsheets, and every forgotten account is a risk that shows up at audit time.",
      approach:
        "Tenurio is Outline’s own product, so the studio was its own client. The model stays small on purpose: each contractor has a sponsor and an end date. The directory syncs from Google Workspace, reminders and extensions are approved in Slack, and every decision lands in an audit trail.",
      outcome:
        "Live at tenurio.com with a free trial and demo bookings. Access is revoked automatically at expiry, so nobody has to remember to do it.",
      metrics: [{ label: "Teams onboarded" }, { label: "Accounts auto-revoked" }, { label: "Launch date" }],
      media: [
        { kind: "dashboard", caption: "The dashboard: who’s active, who’s expiring, and what’s overdue", image: "tenurio/dashboard" },
        { kind: "browser", caption: "The site: a sponsor, an end date and enforced access for every contractor", image: "tenurio/hero" },
        { kind: "flow", caption: "Assigning ownership and expiry, step by step", image: "tenurio/how-it-works" },
        { kind: "browser", caption: "Orphan accounts revoked automatically, with an audit trail", image: "tenurio/why" },
        { kind: "browser", caption: "One lifecycle view per team: IT, Security, Compliance and Ops", image: "tenurio/use-cases" },
      ],
      todo: ["Tenurio metrics and an early-customer quote."],
    },
  },
  {
    slug: "enfra",
    name: "Enfra",
    descriptor: "AI agents for non-technical teams",
    meta: "Website & product · Outline",
    org: "Outline",
    year: "2024",
    tags: ["AI", "B2B SaaS", "Outline client"],
    featured: true,
    cover: { kind: "browser", caption: "Enfra website hero", image: "enfra/cover" },
    viewer: [
      "Enfra is a platform for building AI agents for business teams who don’t write code.",
      "Website and product UI, designed at Outline.",
    ],
    caseStudy: {
      title: "Website and product UI for Enfra, a platform for building AI agents without code",
      links: [{ label: "View the pitch deck", href: "https://pitch.com/v/case-study-enfra-ai---sadath-uva8bc" }],
      time: "2024", // Dribbble shots posted 2024. TODO: confirm engagement dates.
      role: "Design lead at Outline", // TODO: confirm.
      team: [
        { name: "Sadath", initials: "SN" },
        { name: "Nihal Abdul Bari", initials: "NA" },
      ],
      challenge:
        "TODO: the founder's problem in 2–3 sentences. What existed before Outline, and why it wasn't working.",
      approach:
        "TODO: how the engagement ran. Sprint or retainer, who was in the room, what was designed and what was shipped in code.",
      outcome: "TODO: what changed after launch, ideally with a number.",
      metrics: [{ label: "Outcome metric" }, { label: "Timeline" }],
      quote: { name: "Siddharth Deswal", title: "Founder, Enfra", text: "Looks incredible.", logo: "/logos/clients/enfra.svg", approved: true },
      media: [
        { kind: "browser", caption: "Hero: AI agents that find you customers", image: "enfra/cover" },
        { kind: "browser", caption: "How it works: pick the skills your agent needs", image: "enfra/how-it-works" },
        { kind: "browser", caption: "Playbooks for common agent jobs", image: "enfra/playbooks" },
        { kind: "dashboard", caption: "Product: building a workflow from a trigger and instructions", image: "enfra/product" },
      ],
      todo: ["Challenge, approach and outcome are still TODO — the pitch deck may cover them."],
    },
  },
  {
    slug: "contractor-management",
    name: "Contractor Management",
    descriptor: "An enterprise identity workflow",
    meta: "Product design · Aquera",
    org: "Aquera",
    year: "TODO",
    tags: ["Enterprise", "Identity", "Workflow"],
    cover: { kind: "dashboard", caption: "Contractor overview dashboard", image: "contractor-management/cover" },
    viewer: [
      "Contractors don’t fit the employee lifecycle that HR systems are built around. This workflow gave them a proper start, sponsor and end inside Aquera.",
      "Designed with Nile components.",
    ],
    href: { label: "View on Dribbble", href: "https://dribbble.com/sadathn" },
    caseStudy: {
      title: "Bringing contractors into an identity product built for employees",
      links: [{ label: "View on Dribbble", href: "https://dribbble.com/sadathn" }],
      time: "TODO",
      role: "Product designer", // TODO: confirm.
      team: [{ name: "Sadath", initials: "SN" }],
      teamExtra: 1, // TODO
      challenge:
        "HR systems are built around employees. Contractors start and end on their own schedules, answer to a sponsor rather than a manager, and still need the right access on day one, and none on the day after they leave.",
      approach:
        "I mapped the contractor lifecycle end to end, then designed it on Nile: inviting contractors, assigning sponsors, tracking requests and projects, and handling reviews, with clear states for what happens to access at each step.",
      outcome: "TODO: what shipped and what it changed for customers.",
      metrics: [{ label: "Outcome metric" }, { label: "Customers using it" }],
      media: [
        { kind: "dashboard", caption: "Overview: invites, pending actions, contractors and partners", image: "contractor-management/cover" },
        { kind: "dashboard", caption: "Contract workers, projects and recent activity", image: "contractor-management/dashboard" },
        { kind: "flow", caption: "Lifecycle: invite, sponsor, end date", todo: "Lifecycle diagram" },
      ],
      todo: ["Confirm NDA / what Aquera allows.", "Dates and outcome."],
    },
  },

  // ── Visual-only entries (open in the full-screen viewer) ──
  {
    slug: "workflow-builder",
    name: "Capsule Workflow", // The screens are branded "Capsule"; sadath.xyz calls it "Workflow Builder". TODO: confirm client.
    descriptor: "Automating onboarding and offboarding",
    meta: "Product design · Aquera",
    org: "Aquera",
    year: "TODO",
    tags: ["Enterprise", "Automation"],
    featured: true,
    cover: { kind: "flow", caption: "Capsule Workflow: an employee onboarding automation", image: "workflow-builder/cover" },
    gallery: [{ kind: "flow", caption: "Triggers, conditions and actions on the canvas", image: "workflow-builder/canvas" }],
    viewer: [
      "A visual builder for automating employee onboarding and offboarding across HR and identity systems.",
      "The full case study is on Medium.",
    ],
    href: {
      label: "Read the case study",
      href: "https://medium.com/@sadat.n/casestudy-workflow-builder-automating-employee-onboarding-and-offboarding-9b640dcc96cc",
    },
  },
  {
    slug: "neokred",
    name: "Neokred",
    descriptor: "Fintech security, illustrated",
    meta: "Website & illustration · Outline",
    org: "Outline",
    year: "2024 – 2025",
    tags: ["Fintech", "Website", "Illustration"],
    featured: true,
    cover: { kind: "brand", caption: "Fintech security illustration", image: "neokred/security" },
    gallery: [
      { kind: "brand", caption: "Website grid: APIs and regulatory compliance", image: "neokred/grid" },
      { kind: "brand", caption: "KYC flow illustration", image: "neokred/flow" },
      { kind: "browser", caption: "Landing page: payment retry", image: "neokred/landing" },
    ],
    viewer: ["Website and a set of line illustrations for a fintech infrastructure company.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/shots/28008718-Fintech-Security-Illustration-for-Neokred" },
  },
  {
    slug: "petavue",
    name: "Petavue",
    descriptor: "Self-serve BI for revenue teams",
    meta: "Website & product UI · Outline",
    org: "Outline",
    year: "2024 – 2025",
    tags: ["AI", "SaaS", "Analytics"],
    featured: true,
    cover: { kind: "browser", caption: "Petavue landing page", image: "petavue/landing" },
    gallery: [{ kind: "dashboard", caption: "Product UI: breaking a metric down by dimension", image: "petavue/ui" }],
    viewer: ["Landing page and product UI for a self-serve BI tool for B2B revenue metrics.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/shots/25201242-Petavue-Landing-Page-Design" },
  },
  {
    slug: "fleetpanda",
    name: "FleetPanda",
    descriptor: "Fuel logistics, made legible",
    meta: "Website · Outline",
    org: "Outline",
    year: "2024 – 2025",
    tags: ["B2B SaaS", "Website"],
    featured: true,
    cover: { kind: "browser", caption: "FleetPanda website", image: "fleetpanda/cover" },
    gallery: [{ kind: "browser", caption: "ROI report section", image: "fleetpanda/report" }],
    viewer: ["Marketing site for a fuel-delivery operations platform.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/shots/25231681-FleetPanda-Website-Design" },
  },
  {
    slug: "tamanna",
    name: "Tamanna",
    descriptor: "Buy now, pay later app",
    meta: "Mobile app · Outline",
    org: "Outline",
    year: "2025",
    tags: ["Fintech", "Mobile"],
    featured: true,
    cover: { kind: "phone", caption: "Tamanna BNPL app redesign", image: "tamanna/card" },
    viewer: ["A redesign of a BNPL shopping app, from discovery to repayments.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/shots/27119758-Tamanna-BNPL-App-Redesign" },
  },
  {
    slug: "footyl",
    name: "Footyl",
    descriptor: "Football tournaments near you",
    meta: "Own product",
    org: "Personal",
    year: "2025",
    tags: ["Sports", "Web app"],
    cover: { kind: "dashboard", caption: "Footyl: find tournaments near you", image: "footyl/cover" },
    viewer: ["A platform that brings local football into the spotlight: tournaments, teams and regions in one place.", "Designed and built end to end."],
    href: { label: "Visit footyl.com", href: "https://footyl.com" },
  },
  {
    slug: "toolstash",
    name: "Toolstash",
    discontinued: true,
    descriptor: "A directory of tools for designers",
    meta: "Own product",
    org: "Personal",
    year: "2024",
    tags: ["Directory", "Web app"],
    cover: { kind: "browser", caption: "Toolstash directory", image: "toolstash/cover" },
    viewer: ["A curated collection of tools and resources for designers, all in one place.", "Designed and built end to end."],
    href: { label: "Visit toolstash.co", href: "https://www.toolstash.co" },
  },
  {
    slug: "onecv",
    name: "OneCV",
    descriptor: "One resume link that tracks views",
    meta: "Own product · Outline",
    org: "Outline",
    year: "2026", // TODO: confirm launch year.
    tags: ["Career", "AI", "Own product"],
    featured: true,
    cover: { kind: "browser", caption: "onecv.co: tailored resume versions behind one link", image: "onecv/card" },
    gallery: [
      { kind: "browser", caption: "Before and after: duties rewritten as measurable wins", image: "onecv/before-after" },
      { kind: "browser", caption: "One permanent link, version history and view analytics", image: "onecv/features" },
      // Live app screens (app.onecv.co). Everything past sign-in needs an account, so these are its public pages.
      { kind: "browser", caption: "In the app: even the 404 is written as a resume, in OneCV’s own layout", image: "onecv/app-resume-404" },
      { kind: "phone", caption: "The same resume layout on mobile", image: "onecv/app-resume-404-mobile" },
    ],
    viewer: [
      "OneCV helps job seekers keep tailored resume versions behind one permanent link, and shows when recruiters open it.",
      "A product I co-founded and designed at Outline. Live at onecv.co.",
    ],
    href: { label: "Visit onecv.co", href: "https://www.onecv.co" },
  },
  {
    slug: "lightnote",
    name: "Lightnote",
    descriptor: "Sticky notes on any website",
    meta: "Chrome extension · Own product",
    org: "Personal",
    year: "2026",
    tags: ["Chrome extension", "Productivity"],
    featured: true,
    cover: { kind: "dashboard", caption: "All your notes in one calm dashboard", image: "lightnote/cover" },
    video: {
      kind: "browser",
      caption: "Lightnote in action",
      alt: "Lightnote video: write on the web, with sticky notes and highlights on any website",
      image: "lightnote/video-poster",
      video: { youtube: "ngA9c2QrJbI", title: "Lightnote – Sticky Notes & Highlights on Any Website (Free Chrome Extension)" },
    },
    gallery: [
      { kind: "browser", caption: "Notes and highlights that come back when you revisit a page", image: "lightnote/shot-1" },
      { kind: "browser", caption: "Highlight text, then add a note", image: "lightnote/shot-2" },
      { kind: "dashboard", caption: "Search and filter by colour or type", image: "lightnote/shot-4" },
      { kind: "browser", caption: "One click from the toolbar", image: "lightnote/shot-5" },
    ],
    viewer: [
      "Put sticky notes and highlights on any website. They come back every time you revisit the page.",
      "Designed and built end to end. Free on the Chrome Web Store.",
    ],
    href: { label: "Add to Chrome", href: LIGHTNOTE_URL },
  },
  {
    slug: "sift",
    name: "Sift",
    descriptor: "Smart coffee machine app",
    meta: "Mobile app",
    org: "Other", // TODO: client/context.
    year: "2024",
    tags: ["IoT", "Mobile"],
    featured: true,
    cover: { kind: "phone", caption: "Sift mobile app", image: "sift/cover" },
    viewer: ["A companion app for a connected coffee machine: pods, water level and grinder status at a glance."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/shots/25258913-Sift-Mobile-App-Design" },
  },
  {
    slug: "100ms",
    name: "100ms",
    descriptor: "Video infrastructure dashboard",
    meta: "Product UI · Outline",
    org: "Outline",
    year: "TODO",
    tags: ["Developer tools", "Dashboard"],
    cover: { kind: "dashboard", caption: "100ms dashboard", image: "100ms/cover" },
    viewer: ["Dashboard for a live video and audio SDK: apps, usage and sessions.", "Made at Outline."],
  },
  {
    slug: "meeting-scheduler",
    name: "Meeting Scheduler",
    descriptor: "A keyboard-first scheduler",
    meta: "Product UI",
    org: "Other", // TODO: client/context.
    year: "2024",
    tags: ["Productivity"],
    cover: { kind: "dashboard", caption: "Meeting Scheduler command bar", image: "meeting-scheduler/cover" },
    viewer: ["A command-bar scheduler for joining and booking meetings without leaving the keyboard."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/shots/25243950-Meeting-Scheduler-UI" },
  },
  {
    slug: "deductive-ai",
    name: "Deductive AI",
    descriptor: "Contact section",
    meta: "Website",
    org: "Other", // TODO: client/context.
    year: "2025",
    tags: ["AI", "Website"],
    cover: { kind: "browser", caption: "Deductive AI contact section", image: "deductive-ai/cover" },
    viewer: ["The contact section for an AI company’s website."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/shots/26509736-Deductive-AI-Contact-Us-Section" },
  },
  {
    slug: "zestmoney",
    name: "ZestMoney",
    descriptor: "Own now, pay later",
    meta: "Website",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["Fintech", "Website"],
    cover: { kind: "browser", caption: "ZestMoney landing page", image: "zestmoney/cover" },
    viewer: ["Landing page for a buy-now-pay-later brand."],
  },
  {
    slug: "outline",
    name: "Outline",
    descriptor: "Design-first product studio for AI founders",
    meta: "Studio website · Outline",
    org: "Outline",
    year: "TODO", // TODO: launch year of the current byoutline.co.
    tags: ["Website", "Brand"],
    cover: { kind: "browser", caption: "byoutline.co: “Our clients raised $100M+. Yours could be next.”", image: "outline/cover" },
    gallery: [
      { kind: "browser", caption: "Built it with AI? The redesign-in-your-codebase pitch, with a client dashboard", image: "outline/product" },
      { kind: "browser", caption: "Design and build: what the studio ships", image: "outline/services" },
    ],
    viewer: [
      "The website for Outline, the design-first product studio I co-founded for founders building with AI.",
      "Client work up front, a short services list, and a call to book in one click.",
    ],
    href: { label: "Visit byoutline.co", href: "https://www.byoutline.co/" },
  },
  {
    slug: "upzy",
    name: "Upzy",
    descriptor: "Local business growth over WhatsApp",
    meta: "Website · Outline",
    org: "Outline", // Listed in byoutline.co's work.
    year: "TODO",
    tags: ["AI", "Website"],
    cover: { kind: "browser", caption: "Upzy landing page", image: "upzy/cover" },
    gallery: [{ kind: "browser", caption: "Who Upzy is for: small businesses, clinics, salons and service pros", image: "upzy/audience" }],
    viewer: ["Landing page for a service that grows local businesses on Google, managed over WhatsApp.", "Made at Outline."],
  },
  {
    slug: "gadgets-reborn",
    name: "Gadgets Reborn",
    descriptor: "Device repair and protection",
    meta: "Website",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["Consumer", "Website"],
    cover: { kind: "browser", caption: "Gadgets Reborn landing page", image: "gadgets-reborn/cover" },
    viewer: ["A bright, illustrated landing page for device repairs and protection plans."],
  },
  {
    slug: "kinn",
    name: "Kinn",
    descriptor: "Vet clinic dashboard",
    meta: "Product UI",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["Healthcare", "Dashboard"],
    cover: { kind: "dashboard", caption: "Kinn clinic dashboard", image: "kinn/cover" },
    viewer: ["A dashboard for an animal hospital: today’s appointments, patients and insights."],
  },
  {
    slug: "manafa",
    name: "Manafa",
    descriptor: "Arabic-first fintech landing",
    meta: "Website",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["Fintech", "RTL"],
    cover: { kind: "brand", caption: "Manafa landing page", image: "manafa/cover" },
    viewer: ["A right-to-left landing page for a fintech brand."],
  },
  {
    slug: "prop",
    name: "Prop",
    descriptor: "Video ads for marketers",
    meta: "Website",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["Marketing", "Website"],
    cover: { kind: "browser", caption: "Prop landing page", image: "prop/cover" },
    viewer: ["Landing page for a video-ad platform."],
  },
  {
    slug: "neurophaai",
    name: "NeurophaAI",
    descriptor: "Data upload flow",
    meta: "Product UI",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["AI", "Product UI"],
    cover: { kind: "dashboard", caption: "NeurophaAI upload flow", image: "neurophaai/cover" },
    viewer: ["The upload-and-attach flow for an AI data product."],
  },
  {
    slug: "bsset",
    name: "Bsset",
    descriptor: "Social commerce app",
    meta: "Mobile app",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["Commerce", "Mobile"],
    cover: { kind: "phone", caption: "Bsset mobile app", image: "bsset/cover" },
    viewer: ["A social shopping app: featured sellers, posts and messaging."],
  },
  {
    slug: "asset",
    name: "Asset Tracking",
    descriptor: "From staging to inventory",
    meta: "Product UI",
    org: "Other", // TODO: client/context (same design language as the Aquera work?).
    year: "TODO",
    tags: ["Enterprise", "Dashboard"],
    cover: { kind: "dashboard", caption: "Asset tracking dashboard", image: "asset/cover" },
    viewer: ["A dashboard for tracking assets from staging to inventory."],
  },
  {
    slug: "outline-studio",
    name: "Outline",
    descriptor: "The studio’s own website",
    meta: "Website · Outline",
    org: "Outline",
    year: "TODO",
    tags: ["Website", "Brand"],
    cover: { kind: "browser", caption: "Outline website", image: "outline-studio/cover" },
    viewer: ["An earlier version of Outline’s own website."],
    href: { label: "Visit byoutline.co", href: "https://www.byoutline.co" },
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
export const featuredProjects = projects.filter((p) => p.caseStudy || p.featured);

/** The home "Selected work" strip, in this order. Everything else lives behind "See more work" (/work). */
export const homeWorkOrder = [
  "enfra",
  "outline", // after Enfra: Sadath's order starts with Enfra
  "workflow-builder", // shown as "Capsule Workflow"
  "lightnote",
  "manafa",
  "tenurio",
  "zestmoney",
  "tamanna",
  "petavue",
  "bsset",
  "upzy",
];
export const homeProjects = homeWorkOrder.map((slug) => {
  const p = projects.find((x) => x.slug === slug);
  if (!p) throw new Error(`homeWorkOrder: unknown project "${slug}"`);
  return p;
});
/** Projects not on the home strip, previewed on the "See more work" card. */
export const moreProjects = projects.filter((p) => !homeWorkOrder.includes(p.slug));
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// ─── Things I'm building ─────────────────────────────────────────────────────

export const products: {
  name: string;
  line: string;
  href?: string;
  note: string;
  icon?: string;
  /** Retired: shown dimmed with a "Discontinued" badge. */
  discontinued?: boolean;
}[] = [
  {
    name: "Tenurio",
    line: "Contractor access that ends when the contract does",
    href: "https://tenurio.com",
    note: "Co-founder",
    icon: "/products/tenurio",
  },
  {
    name: "OneCV",
    line: "One resume link that shows you when recruiters read it",
    href: "https://www.onecv.co",
    note: "Co-founder",
    icon: "/products/onecv",
  },
  {
    name: "Lightnote",
    line: "Sticky notes and highlights on any website",
    href: LIGHTNOTE_URL,
    note: "Chrome extension",
    icon: "/products/lightnote",
  },
  {
    name: "Footyl",
    line: "Putting local football in the spotlight",
    href: "https://footyl.com",
    note: "Since 2025",
    icon: "/products/footyl.svg",
  },
  {
    name: "Toolstash",
    line: "A curated shelf of tools for designers",
    // toolstash.co no longer resolves, so this links to the Product Hunt page. TODO: restore when the site is back.
    href: "https://www.producthunt.com/products/toolstash",
    note: "2024",
    icon: "/products/toolstash",
    discontinued: true,
  },
];

// ─── Experience ──────────────────────────────────────────────────────────────
// Dates from Sadath's resume (sadath.xyz, 2025) plus the Aquera end date and OneTrust role.
// LinkedIn blocked automated reads, so OneTrust's start month is still TBC.

export type ExperienceItem = {
  company: string;
  role: string;
  dates: string;
  location?: string;
  href?: string;
  /** Full-colour square logo tile under /public/logos (120px; sources in CREDITS.md). */
  logo: string;
  /** 1–2 short paragraphs revealed when the row is hovered, focused or tapped. */
  details: string[];
};

export const experience: ExperienceItem[] = [
  {
    company: "OneTrust",
    role: "Senior Product Designer",
    dates: "Present", // TODO: add the start date (2026; month unconfirmed) once confirmed.
    href: "https://www.onetrust.com",
    logo: "/logos/onetrust-tile.png",
    // TODO(Sadath): written without a source; confirm the product area and scope.
    details: [
      "I design for OneTrust’s privacy and data-governance platform, working with product and engineering on enterprise workflows that compliance teams run every day.",
    ],
  },
  {
    company: "Outline",
    role: "Co-founder",
    dates: "Present", // TODO: add the start date once confirmed (a third-party profile suggests Oct 2024).
    location: "Dubai · Bengaluru",
    href: "https://www.byoutline.co",
    logo: "/logos/outline-tile.png",
    details: [
      "I co-run Outline, a design and build studio in Dubai and Bengaluru for founders shipping with AI. We work in focused sprints or on retainer.",
      "Alongside client work we build our own products, including Tenurio and OneCV.",
    ],
  },
  {
    company: "Aquera",
    role: "Senior Product Designer",
    dates: "Sep 2022 – Apr 2026",
    location: "Built and led Nile UI",
    href: "https://aquera.com",
    logo: "/logos/aquera-tile.png",
    details: [
      "I worked with engineers and product managers on Aquera’s identity-management products, bringing 10+ automation features under one design language and refining their workflows and microcopy.",
      "I established and led the Nile design system, taking it to WCAG 2.2 AA. Docs, governance and a Figma plugin got it to 80% adoption, cutting UI inconsistencies by 50% and build time by 30%.",
    ],
  },
  {
    company: "Tridz",
    role: "Product Designer",
    dates: "Aug 2021 – Sep 2022",
    location: "Bengaluru",
    href: "https://tridz.com",
    logo: "/logos/tridz-tile.png",
    details: [
      "I designed brand identities and digital products for Tridz’s clients, leading a small multidisciplinary team of designers and mentoring interns.",
      "With marketing and development, I ran growth campaigns and funnel analyses that lifted activation and retention by 25%.",
    ],
  },
  {
    company: "Uplittle",
    role: "Digital Manager", // Resume title; Dribbble says "Visual Designer". TODO: confirm.
    dates: "Feb 2019 – Jul 2021",
    location: "Bengaluru",
    logo: "/logos/uplittle-tile.png", // From the agency's Facebook page (uplittledesign); Dribbble: "design agency based in Calicut & Bangalore".
    details: [
      "I designed interfaces and user journeys with product and marketing, and mentored junior designers.",
      "Micro-interactions, nudges and A/B-tested rollouts lifted engagement by 15% and retention by 18%.",
    ],
  },
  {
    company: "Impetors",
    role: "Visual Designer",
    dates: "Jul 2017 – Feb 2019",
    location: "UK, remote",
    logo: "/logos/impetors-tile.png", // Mark from the Facebook page "Impetors | Basildon".
    details: [
      "Working remotely for a UK team, I made brand assets (logos, brochures and presentations) and ran social campaigns, tracking how they performed. Engagement rose by 30%.",
    ],
  },
];

export const recognition = [
  {
    title: "ADPList",
    detail: "Top 1% mentor",
    dates: "Jun 2024 – Present",
    href: "https://adplist.org",
    logo: "/logos/adplist-tile.png",
    details: [
      "Recognised among the top 1% of ADPList mentors worldwide for consistent guidance and contribution to the design community.",
    ],
  },
];

export const certifications = [{ title: "Enterprise Design Thinking", issuer: "IBM", year: "2024" }];

export const education = [{ school: "University of Calicut", detail: "BCA", year: "2014 – 2017" }];

// ─── Studio / Outline ────────────────────────────────────────────────────────

export const clients = [
  "100ms",
  "Petavue",
  "FleetPanda",
  "EquityList",
  "Inc42",
  "Hyper",
  "Littlebird",
  "Storylane",
  "Rezolv",
  "India Water Portal",
];

/**
 * Testimonials, shown on /studio ("Kind words") and /fractional (the first one).
 * Text is verbatim, typos included, with the credit exactly as the source shows it.
 * - Outline's clients: from byoutline.co.
 * - Mentees: public reviews on Sadath's ADPList profile (adplist.org/mentors/sadath-n).
 * - Drafts: `approved: false` entries are suggested wording awaiting the person's sign-off
 *   (TESTIMONIAL_DRAFTS.md). They're filtered out below and never render. When someone
 *   approves, paste their final text and title and flip `approved` to true.
 */
const ADPLIST = { label: "ADPList", href: "https://adplist.org/mentors/sadath-n" };

const allTestimonials: Quote[] = [
  { name: "Harini Raa", title: "Fleetpanda", text: "Extremely fast and great quality output.", logo: "/logos/clients/fleetpanda.svg", approved: true },
  { name: "Siddharth Deswal", title: "Founder, Enfra", text: "Looks incredible.", logo: "/logos/clients/enfra.svg", approved: true },
  { name: "Muthulakshmi", title: "100ms", text: "Genuinely a marvel!", logo: "/logos/clients/100ms.svg", approved: true },
  {
    name: "EJ Lin",
    title: "Product designer, Human Computer Interaction Lab",
    text: "I had a great session! The mentor provided clear, actionable feedback on my resume that helped me see areas for improvement I hadn't noticed. He is kind, professional, and really knowledgeable. I walked away feeling much more confident. Highly recommended!",
    source: ADPLIST,
    approved: true,
  },
  {
    name: "Vaishali",
    title: "Product designer, 10kdesigners",
    text: "Received thoughtful and in-depth career guidance that was incredibly insightful. He demonstrated deep understanding of the industry and helped me chart a clearer path to improve my application journey and career growth.",
    source: ADPLIST,
    approved: true,
  },
  {
    name: "Tamanna Sareen",
    title: "Brand Strategist, Breaver Studios",
    text: "Sadath was kind, clear and insightful. He helped me with key problems and provided immediate solutions to my long standing questions. It was a pleasure interacting with him. Highly recommend!",
    source: ADPLIST,
    approved: true,
  },
  {
    name: "Vivek Krishna",
    title: "Associate UX Designer, Terralogic software solutions",
    text: "I’m incredibly grateful for the insights Sadath provided. He helped me identify and understand my struggles, offering practical advice to overcome them. His constructive and encouraging guidance boosted my confidence and gave me a clearer path forward. Highly recommend connecting with him.",
    source: ADPLIST,
    approved: true,
  },
  {
    name: "Soma Raj Laxmi",
    title: "Product Designer II, UST Global",
    text: "Sadath helped me review my portfolio and one of my case studies, providing detailed, thoughtful feedback that helped me refine the case study significantly.",
    source: ADPLIST,
    approved: true,
  },
  {
    name: "Siddhant Deshpande",
    title: "UX Designer, Level Supermind",
    text: "Sadath is a great mentor with knowledge in UX design. His advice is clear, practical, and very helpful for solving design problems. I highly recommend learning from him",
    source: ADPLIST,
    approved: true,
  },
  // ── Drafted with Sadath and published at Sadath's request before each person signed off.
  // TODO(Sadath): replace with each person's approved wording and confirmed title. ──
  {
    name: "Ahimanikya Satapathy",
    title: "Aquera",
    text: "Sadath built Nile from the ground up and made it the way our teams actually ship. Working side by side with engineering, Sadath brought real clarity to the hardest parts of our identity and integration flows: setup, sync and permissions.",
    approved: true,
  },
  {
    name: "Rizwan",
    title: "Manafa",
    text: "Sadath designed our landing page Arabic-first, treating right-to-left as the starting point rather than a mirrored English layout. The result feels clear and trustworthy to the people we’re building for.",
    approved: true,
  },
  {
    name: "Abid",
    title: "ZestMoney",
    text: "Sadath gave our landing page a simple way to explain pay-later without losing the energy of the brand. Feedback turned around quickly, and the designs were easy for our developers to build.",
    approved: true,
  },
  {
    // Hidden until Sadath supplies the person's name at Kinn.
    name: "[name at Kinn]",
    title: "TODO: role, Kinn",
    text: "Sadath turned a busy day at our animal hospital into one clear dashboard, with appointments, patients and insights at a glance. Before designing anything, Sadath took the time to understand how our staff really work.",
    approved: false,
  },
];

/** What the site shows: approved quotes only. */
export const testimonials: Quote[] = /* @__PURE__ */ allTestimonials.filter((q) => q.approved && q.text);

// ─── Fractional (/fractional) ────────────────────────────────────────────────
// The primary offer. /studio (Outline) stays as the team option.

export const fractional = {
  eyebrow: "Fractional",
  title: "Founding product design, part-time",
  sub: "For early and mid-stage teams who need someone to own design",
  paragraphs: [
    "I’ve been designing products since 2017. I started in visual design, moved into enterprise software, and spent three and a half years building and leading Nile, Aquera’s design system. At Outline I help founders turn AI prototypes into products people trust.",
    "I’ve also taken my own products from zero to one, like Tenurio and OneCV. I know what it takes to get from a blank page to something live, and what to cut so you get there.",
    "Working fractionally, you get senior design ownership a few days a week, without a full-time hire. I join your Slack and your product calls, and I ship every week: flows, screens your engineers can build from, and a system that grows with the product.",
  ],
  /** Ticket rows. Unconfirmed values are tracked in TODO.md. */
  ticket: [
    { label: "Engagement", value: "3 months or longer" }, // TODO(Sadath): confirm.
    { label: "Best for", value: "AI, B2B SaaS, 0→1" },
    { label: "Capacity", value: "1 spot open", live: true }, // TODO(Sadath): keep current.
    { label: "Scope", value: "Shaped around your roadmap" },
  ],
  /** Index into `testimonials` (0 = Harini Raa, FleetPanda). */
  quote: 0,
};

export const studio = {
  eyebrow: "Outline",
  /** Shown above the studio intro: Fractional is the primary offer. */
  pointer: { before: "Want me on your team directly? ", label: "Work with me fractionally", href: "/fractional/" },
  title: "Design and build for founders shipping with AI",
  sub: "A small senior studio in Dubai and Bengaluru, run by Nihal Abdul Bari and me.",
  paragraphs: [
    "Since 2017 I’ve designed for agencies, startups and enterprise software companies. The lesson that stuck: most products don’t fail on ideas, they fail on the hundred small decisions between a demo and something people trust.",
    "That’s why Outline stays small. The people on the call are the people doing the work, so nothing gets lost in a handoff. We design in Figma when it helps and in code when it’s faster.",
    "You get a product that feels considered: a clear flow, a system that holds together, and a build your team can keep shipping on.",
  ],
  spec: [
    { label: "Engagement", value: "Sprint (2–4 weeks) or monthly retainer" },
    { label: "Best for", value: "AI, B2B SaaS, fintech" },
    { label: "Turnaround", value: "Most requests in 48 hours" },
    { label: "From", value: "$4,000 per sprint · $5,000 / month" }, // TODO: confirm pricing should be shown.
    { label: "Capacity", value: "1 spot open", live: true }, // TODO(Sadath): keep current.
  ],
  services: [
    "AI prototype → production",
    "Product design",
    "Design systems",
    "Web and mobile apps",
    "Agent-native interfaces",
    "Websites and branding",
  ],
  cta: { label: "Visit byoutline.co", href: "https://www.byoutline.co" },
};

// ─── About ───────────────────────────────────────────────────────────────────
// Structure: name · what I lead now · years + what I do best · approach ·
// designer who builds · where I'm based · where to find me.

export type AboutPhoto = {
  image: string;
  alt: string;
  /** Free-licensed stand-in (Pexels License). Swap for Sadath's own photos; see CREDITS.md. */
  credit: { name: string; href: string; source: string };
};

export const about = {
  title: "Sadath N",
  sub: "Product Designer, India",
  /**
   * The auto-scrolling strip at the top of /about. These are free stock stand-ins from Pexels
   * (landscapes, cats, football) until Sadath sends their own. Optimise replacements with
   * `node scripts/optimize-images.mjs <dir>` (as <dir>/about/<name>.jpg) and update the keys.
   */
  photos: [
    { image: "about/landscape-lake", alt: "A mountain lake reflecting a red sunset", credit: { name: "Johannes Plenio", href: "https://www.pexels.com/photo/majestic-landscape-with-lake-at-sunset-10781049/", source: "Pexels" } },
    { image: "about/football-pitch", alt: "Two footballers chasing the ball on a pitch", credit: { name: "Hardy Pictures", href: "https://www.pexels.com/photo/football-players-playing-on-a-football-pitch-15153169/", source: "Pexels" } },
    { image: "about/cat-calico", alt: "A calico cat sitting on stone paving", credit: { name: "Dagmara Dombrovska", href: "https://www.pexels.com/photo/cat-sitting-on-ground-10778201/", source: "Pexels" } },
    { image: "about/landscape-hills", alt: "Rolling hills and a small lake at sunset", credit: { name: "Jared Lung", href: "https://www.pexels.com/photo/landscape-photography-of-mountains-1557526/", source: "Pexels" } },
    { image: "about/football-match", alt: "A footballer dribbling past a defender", credit: { name: "Omar Tube", href: "https://www.pexels.com/photo/men-playing-football-on-a-field-18799030/", source: "Pexels" } },
    { image: "about/landscape-mountains", alt: "Dark mountains around a still lake at dusk", credit: { name: "Gaspar Zaldo", href: "https://www.pexels.com/photo/scenery-with-lake-and-mountains-at-sunset-11163092/", source: "Pexels" } },
    { image: "about/cat-wall", alt: "A white and tabby cat sitting by potted plants", credit: { name: "Doğan Alpaslan Demir", href: "https://www.pexels.com/photo/sitting-cat-on-wall-17999058/", source: "Pexels" } },
    { image: "about/landscape-reeds", alt: "Reeds silhouetted against a sunset over a lake", credit: { name: "Nicole Avagliano", href: "https://www.pexels.com/photo/scenic-view-of-lake-during-sunset-2749481/", source: "Pexels" } },
    { image: "about/football-game", alt: "Players running for the ball during a football match", credit: { name: "Stanley Morales", href: "https://www.pexels.com/photo/men-playing-football-3148452/", source: "Pexels" } },
    { image: "about/cat-doorway", alt: "A tabby cat sitting in a doorway", credit: { name: "İdil Ceren Çelikler", href: "https://www.pexels.com/photo/a-cat-sitting-outside-of-a-building-13709948/", source: "Pexels" } },
  ] satisfies AboutPhoto[],
  /** Copy from Sadath, verbatim. Paragraphs support inline links: [text](href). */
  paragraphs: [
    // TODO(Sadath): Experience lists Aquera as ending Apr 2026 and OneTrust as current. Confirm this line.
    "I lead design at [Aquera](https://www.aquera.com/), and partner with startups as a fractional designer.",
    // TODO(Sadath): the resume starts in Jul 2017 (about 9.5 years); confirm "10+".
    "I’ve spent 10+ years designing for startups. Bringing clarity to chaos is where I do my best work.",
    "My approach is shaped by experience design: simple on the surface, considered underneath.",
    "I’m a designer who builds. AI has changed how I work, but the creative judgement is still the part I love and what I do best.",
    "I am based in India and working with teams globally.",
  ],
};
