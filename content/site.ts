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
  /** Optimised image key from content/work-images.json, e.g. "nile-ui/cover". */
  image?: string;
  /** Raw path under /public (not optimised). Prefer `image`. */
  src?: string;
  /** What the real asset should be. Shown on the placeholder. */
  todo?: string;
};

export type Quote = {
  name: string;
  title: string;
  /** Leave empty until the quote is confirmed; a labelled placeholder renders instead. */
  text?: string;
  todo?: string;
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
  /** Two short paragraphs for the full-screen viewer. */
  viewer: string[];
  /** External link for visual-only entries (Dribbble, Medium, live site). */
  href?: Link;
  /** Show in the home page strip (case studies always show). */
  featured?: boolean;
  /** Present = has an on-site case study at /work/<slug>. */
  caseStudy?: CaseStudy;
};

// ─── Person ──────────────────────────────────────────────────────────────────

export const person = {
  name: "Sadath",
  fullName: "Sadath N",
  role: "Senior Product Designer",
  company: "OneTrust",
  location: "Bengaluru, India",
  email: "sadathn6@gmail.com", // Public on sadath.xyz and the 2025 resume.
  bookingUrl: "https://cal.com/sadath/chat-with-sadath",
  siteUrl: "https://sadath.xyz", // TODO: confirm the production domain.
  /** Header status pill. Set `show: false` to hide it. */
  status: {
    show: true,
    label: "Open to Outline projects", // TODO: confirm wording now that Sadath is at OneTrust.
  },
  /** Path under /public. Leave empty to hide the PDF button in the resume dialog. */
  resumePdf: "", // TODO: the resume on sadath.xyz still lists Aquera as current; add an updated PDF.
  /** Default colour theme when the visitor hasn't picked one. */
  defaultTheme: "dark" as "dark" | "light" | "system",
  footerYear: 2026,
};

/** Ambient effects. Visitors' choices are saved in localStorage and override these defaults. */
export const effects = {
  /** Subtle synthesised UI sounds. Off until the visitor turns them on. */
  soundDefault: false,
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
  title: "Sadath — Senior Product Designer at OneTrust & co-founder of Outline",
  description:
    "Senior product designer who builds. Product design at OneTrust, previously Aquera's Nile design system, and co-founder of Outline, a studio that turns founders' AI prototypes into real products.",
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
    identity: "I’m Sadath, a senior product designer who builds.",
    // The `circled` phrase gets a hand-drawn ring and links to /studio.
    what: {
      before:
        "I design at OneTrust. Before that I spent three and a half years at Aquera, where I built Nile, its design system, and made identity and HR integrations feel simple. With Nihal, I co-run Outline, a small studio that turns founders’ ",
      circled: "AI prototypes into real products",
      after: ".",
    },
    belief: [
      "Complex products don’t need complex screens.",
      "I look for the simplest version that still tells the truth, then I build it.",
    ],
  },
  workHeading: "Selected work",
  workBlurb:
    "The design system and enterprise workflows I built at Aquera, founder projects at Outline, and the products I build on the side.",
  buildingHeading: "Things I’m building",
  experienceHeading: "Experience",
  contact: {
    heading: "I want to untangle something complicated next.",
    body: "An enterprise workflow that grew messy, an AI prototype that needs to become a real product, a design system that needs a spine. If you’re building one, tell me about it.",
    signoff: "say hi",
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
    cover: { kind: "components", caption: "Nile UI component documentation", image: "nile-ui/cover" },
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
      quote: {
        name: "TODO: Aquera stakeholder",
        title: "Engineering or product lead, Aquera",
        todo: "A short quote about working with Nile, if Aquera allows it.",
      },
      media: [
        { kind: "components", caption: "Component docs: the button toggle and its states", image: "nile-ui/cover" },
        { kind: "tokens", caption: "Foundations: colour, type and spacing tokens", todo: "Token overview from Figma or the docs" },
        { kind: "flow", caption: "Pattern: connecting an HR system to an identity platform", todo: "Integration setup flow" },
      ],
      beforeAfter: {
        before: { kind: "dashboard", caption: "Before Nile", todo: "A pre-Nile screen (if shareable)" },
        after: { kind: "dashboard", caption: "With Nile", todo: "The same screen rebuilt on Nile" },
      },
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
    cover: {
      kind: "dashboard",
      caption: "Tenurio contractor dashboard",
      todo: "Tenurio app screen (contractor list with sponsors and end dates)",
    },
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
      quote: { name: "TODO: early customer", title: "IT or Security lead", todo: "A quote from an early Tenurio customer." },
      media: [
        { kind: "dashboard", caption: "Contractors with sponsors and end dates", todo: "Main contractor list" },
        { kind: "flow", caption: "Adding contractors manually or by CSV", todo: "Add / import flow" },
        { kind: "phone", caption: "Extension approvals in Slack", todo: "Slack approval message" },
        { kind: "browser", caption: "Audit trail of every access decision", todo: "Audit log screen" },
      ],
      todo: ["No Tenurio screens on Dribbble or sadath.xyz yet: add product screenshots.", "Tenurio metrics."],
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
      quote: {
        name: "Siddharth Deswal",
        title: "Enfra",
        todo: "Paste the Enfra testimonial from byoutline.co once approved for reuse.",
      },
      media: [
        { kind: "browser", caption: "Hero: AI agents for non-technical teams", image: "enfra/cover" },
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
    name: "Workflow Builder",
    descriptor: "Automating onboarding and offboarding",
    meta: "Product design · Aquera",
    org: "Aquera",
    year: "TODO",
    tags: ["Enterprise", "Automation"],
    featured: true,
    cover: { kind: "flow", caption: "Workflow Builder: an employee onboarding automation", image: "workflow-builder/cover" },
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
    cover: { kind: "phone", caption: "Tamanna BNPL app redesign", image: "tamanna/cover" },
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
    featured: true,
    cover: { kind: "dashboard", caption: "Footyl: find tournaments near you", image: "footyl/cover" },
    viewer: ["A platform that brings local football into the spotlight: tournaments, teams and regions in one place.", "Designed and built end to end."],
    href: { label: "Visit footyl.com", href: "https://footyl.com" },
  },
  {
    slug: "toolstash",
    name: "Toolstash",
    descriptor: "A directory of tools for designers",
    meta: "Own product",
    org: "Personal",
    year: "2024",
    tags: ["Directory", "Web app"],
    featured: true,
    cover: { kind: "browser", caption: "Toolstash directory", image: "toolstash/cover" },
    viewer: ["A curated collection of tools and resources for designers, all in one place.", "Designed and built end to end."],
    href: { label: "Visit toolstash.co", href: "https://www.toolstash.co" },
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
    slug: "upzy",
    name: "Upzy",
    descriptor: "Local business growth over WhatsApp",
    meta: "Website",
    org: "Other", // TODO: client/context.
    year: "TODO",
    tags: ["AI", "Website"],
    cover: { kind: "browser", caption: "Upzy landing page", image: "upzy/cover" },
    viewer: ["Landing page for a service that grows local businesses on Google, managed over WhatsApp."],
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
    name: "Asset",
    descriptor: "Asset tracking dashboard",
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
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// ─── Things I'm building ─────────────────────────────────────────────────────

export const products: { name: string; line: string; href?: string; note: string }[] = [
  {
    name: "Tenurio",
    line: "Contractor access that ends when the contract does",
    href: "https://tenurio.com",
    note: "Co-founder",
  },
  {
    name: "OneCV",
    line: "One resume link that shows you when recruiters read it",
    href: "https://www.onecv.co",
    note: "Co-founder",
  },
  {
    name: "Footyl",
    line: "Putting local football in the spotlight",
    href: "https://footyl.com",
    note: "Since 2025",
  },
  {
    name: "Toolstash",
    line: "A curated shelf of tools for designers",
    href: "https://www.toolstash.co",
    note: "Since 2024",
  },
  {
    name: "Lightnote",
    line: "TODO: one line on what Lightnote is",
    note: "Coming soon", // TODO: URL and description — nothing public found.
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
  /** Monochrome mark under /public/logos (rendered as a mask, so it follows the theme). */
  logo?: string;
  /** Fallback monogram when there's no logo. */
  mark: string;
};

export const experience: ExperienceItem[] = [
  {
    company: "OneTrust",
    role: "Senior Product Designer",
    dates: "TODO 2026 – Present", // TODO: start month.
    href: "https://www.onetrust.com",
    logo: "/logos/onetrust.svg",
    mark: "O",
  },
  {
    company: "Outline",
    role: "Co-founder",
    dates: "TODO – Present", // TODO: start date (a third-party profile suggests Oct 2024; unconfirmed).
    location: "Dubai · Bengaluru",
    href: "https://www.byoutline.co",
    logo: "/logos/outline.svg",
    mark: "O",
  },
  {
    company: "Aquera",
    role: "Senior Product Designer",
    dates: "Sep 2022 – Apr 2026",
    location: "Built and led Nile UI",
    href: "https://aquera.com",
    logo: "/logos/aquera.png",
    mark: "A",
  },
  {
    company: "Tridz",
    role: "Product Designer",
    dates: "Aug 2021 – Sep 2022",
    href: "https://tridz.com",
    logo: "/logos/tridz.png",
    mark: "T",
  },
  {
    company: "Uplittle",
    role: "Digital Manager", // Resume title; Dribbble says "Visual Designer". TODO: confirm.
    dates: "Feb 2019 – Jul 2021",
    mark: "U", // TODO: logo (no public site found).
  },
  {
    company: "Impetors",
    role: "Visual Designer",
    dates: "Jul 2017 – Feb 2019",
    location: "UK, remote",
    mark: "I", // TODO: logo (no public site found).
  },
];

export const recognition = [
  {
    title: "ADPList",
    detail: "Top 1% mentor",
    dates: "Jun 2024 – Present",
    href: "https://adplist.org",
    logo: "/logos/adplist.svg",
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
 * Testimonials from Outline's site, shown on /studio. Quote text is intentionally
 * empty until Sadath confirms they can be reused here; placeholders render meanwhile.
 */
export const testimonials: Quote[] = [
  { name: "Zach Sherman", title: "Hyper", todo: "Paste from byoutline.co" },
  { name: "Siddharth Deswal", title: "Enfra", todo: "Paste from byoutline.co" },
  { name: "Harini Raa", title: "FleetPanda", todo: "Paste from byoutline.co" },
  { name: "Muthulakshmi", title: "100ms", todo: "Paste from byoutline.co" },
  { name: "Chris Rohit", title: "Littlebird", todo: "Paste from byoutline.co" },
];

export const studio = {
  eyebrow: "Outline",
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
    { label: "Capacity", value: "TODO: e.g. 1 spot open in Q1", live: true },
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

export const about = {
  title: "Sadath N",
  sub: "Senior Product Designer, Bengaluru",
  photos: [
    { kind: "photo" as const, caption: "Portrait", todo: "A recent portrait" },
    { kind: "photo" as const, caption: "Football", todo: "On the pitch (ties to Footyl)" },
    { kind: "photo" as const, caption: "Outline team", todo: "Sadath and Nihal" },
    { kind: "photo" as const, caption: "Mentoring", todo: "An ADPList session" },
    { kind: "photo" as const, caption: "Workspace", todo: "Desk / setup" },
    { kind: "photo" as const, caption: "Travel", todo: "Travel or photography" },
    { kind: "photo" as const, caption: "Dubai", todo: "Outline's Dubai studio" },
  ],
  /** Paragraphs support one inline link each: [text](href). */
  paragraphs: [
    "I’m a senior product designer at OneTrust. I also co-run [Outline](/studio/) with Nihal Abdul Bari, a small studio that helps founders turn what they built with AI into products people trust.",
    // Years: Jul 2017 (Impetors) to Dec 2026, per the resume.
    "I’ve been designing since 2017: visual design at Impetors and Uplittle, product at Tridz, then three and a half years at Aquera, where I built and led the Nile design system. What I do best is take something tangled, like permissions, integrations or an enterprise workflow, and make it feel obvious.",
    // TODO: Sadath to confirm this is how they'd describe their approach.
    "I design the system before the screen. Tokens, patterns and plain words come first, and the interface follows. Accessibility isn’t a pass at the end: Nile shipped to WCAG 2.2 AA.",
    "I’m a designer who builds. I hand-code my own sites and ship my own products: Tenurio, Footyl, Toolstash, OneCV and Lightnote. AI has changed how I work. I can get a working prototype in front of people in hours, which leaves more time for the part that still needs judgement: deciding what to keep.",
    "I’m based in Bengaluru, and through Outline’s studios in Dubai and Bengaluru I work with teams all over the world. Outside work I mentor designers on ADPList, where I’m a top 1% mentor, and I play a lot of football.",
  ],
  todo: ["Confirm the approach paragraph.", "Lightnote: what it is and its link."],
};
