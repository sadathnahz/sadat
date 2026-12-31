/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  All copy and project data for the site lives in this one file.
 *  Edit text here; components only handle layout and behaviour.
 *
 *  Conventions
 *  - `todo` fields are notes for Sadath. They never render as body copy, but
 *    placeholders that depend on them are clearly labelled in the UI.
 *  - `media` entries without a `src` render as a labelled placeholder stage.
 *    To use a real image, drop it in /public/work/<slug>/ and set `src`.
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
  /** Shape of the placeholder drawn when there is no `src`. */
  kind: PlaceholderKind;
  /** Short caption under the stage (also used as alt text if `alt` is empty). */
  caption: string;
  alt?: string;
  /** Path under /public, e.g. "/work/nile-ui/tokens.webp". Leave empty for a placeholder. */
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
  org: "Aquera" | "Outline" | "Personal";
  year: string;
  tags: string[];
  cover: Media;
  /** Two short paragraphs for the full-screen viewer. */
  viewer: string[];
  /** External link for visual-only entries (Dribbble, Medium, live site). */
  href?: Link;
  /** Present = has an on-site case study at /work/<slug>. */
  caseStudy?: CaseStudy;
};

// ─── Person ──────────────────────────────────────────────────────────────────

export const person = {
  name: "Sadath",
  fullName: "Sadath N",
  role: "Senior Product Designer",
  location: "Bengaluru, India",
  email: "sadathn6@gmail.com", // TODO: confirm which email should be public.
  bookingUrl: "https://cal.com/sadath/chat-with-sadath",
  siteUrl: "https://sadath.xyz", // TODO: confirm the production domain.
  /** Header status pill. Set `show: false` to hide it. */
  status: {
    show: true,
    label: "Available for work", // TODO: job-seeking wording, or "Taking 1 Outline project in Q1"?
  },
  /** Path under /public. Leave empty to hide the PDF button in the resume dialog. */
  resumePdf: "", // TODO: add /public/sadath-resume.pdf and set this to "/sadath-resume.pdf".
  /** Default colour theme when the visitor hasn't picked one. */
  defaultTheme: "dark" as "dark" | "light" | "system",
  footerYear: 2026,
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
  title: "Sadath — Senior Product Designer & co-founder of Outline",
  description:
    "Senior product designer who builds. Design system lead at Aquera (Nile UI) and co-founder of Outline, a studio that turns founders' AI prototypes into real products.",
};

// ─── Home ────────────────────────────────────────────────────────────────────

export const home = {
  /** Sections for the left dot nav, in page order. */
  nav: [
    { id: "overview", label: "Overview" },
    { id: "work", label: "Selected work" },
    { id: "building", label: "Building" },
    { id: "experience", label: "Experience" },
    { id: "proof", label: "Studio" },
    { id: "contact", label: "Contact" },
  ],
  intro: {
    identity: "I’m Sadath, a senior product designer who builds.",
    // The `circled` phrase gets a hand-drawn ring and links to /studio.
    what: {
      before:
        "I lead Nile, the design system at Aquera, where identity and HR integrations get complicated fast. With Nihal, I co-run Outline, a small studio that turns founders’ ",
      circled: "AI prototypes into real products",
      after: ".",
    },
    belief: [
      "Complex products don’t need complex screens.",
      "I look for the simplest version that still tells the truth, then I build it.",
    ],
  },
  workHeading: "Selected work",
  buildingHeading: "Things I’m building",
  experienceHeading: "Experience",
  proofHeading: "Outline has worked with",
  contact: {
    heading: "What should we make simpler next?",
    body: "A product that’s grown messy, a prototype that needs to become real, or a design system that needs a spine. Tell me about it.",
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
    year: "2022 – now",
    tags: ["Design system", "Enterprise", "B2B SaaS"],
    cover: {
      kind: "components",
      caption: "Nile UI component overview",
      todo: "Hero shot of Nile components (from nile.aqueralabs.com or Figma)",
    },
    viewer: [
      "Nile UI is the design system behind Aquera’s identity and HR-integration products: tokens, components and patterns for setup flows, sync status and permissions.",
      "I lead it as a senior product designer, from foundations to the public docs at nile.aqueralabs.com.",
    ],
    caseStudy: {
      title: "The design system behind Aquera’s identity and HR-integration products",
      links: [{ label: "View the docs", href: "https://nile.aqueralabs.com" }],
      time: "2022 – Present", // TODO: confirm when Nile work started.
      role: "Design system lead", // TODO: confirm exact title / scope.
      team: [
        { name: "Sadath", initials: "SN" },
        { name: "TODO: teammate", initials: "··" },
      ],
      teamExtra: 2, // TODO: real team size.
      challenge:
        "Aquera connects HR systems to identity platforms, so the product is full of field mappings, sync rules and permission states. Screens were built one feature at a time, and the same problems kept getting solved in slightly different ways.",
      approach:
        "I treat Nile as the shared language between design and engineering. Tokens first, then components, then patterns for the hard parts: connecting a system, showing sync health, explaining an error. It’s documented publicly so teams can build without waiting for a designer.",
      outcome:
        "Nile is the foundation new Aquera features are designed and built on, with one documented way to do the things the product does most.",
      metrics: [
        { label: "Components in Nile" }, // TODO
        { label: "Products / teams using it" }, // TODO
        { label: "Design → build time saved" }, // TODO
      ],
      quote: {
        name: "TODO: Aquera stakeholder",
        title: "Engineering or product lead, Aquera",
        todo: "A short quote about working with Nile, if Aquera allows it.",
      },
      media: [
        { kind: "tokens", caption: "Foundations: colour, type and spacing tokens", todo: "Token overview from Figma or the docs" },
        { kind: "components", caption: "Core components and their states", todo: "Component sheet" },
        { kind: "flow", caption: "Pattern: connecting an HR system to an identity platform", todo: "Integration setup flow" },
        { kind: "dashboard", caption: "Pattern: sync health and error recovery", todo: "Status / error screen" },
      ],
      beforeAfter: {
        before: { kind: "dashboard", caption: "Before Nile", todo: "A pre-Nile screen (if shareable)" },
        after: { kind: "dashboard", caption: "With Nile", todo: "The same screen rebuilt on Nile" },
      },
      todo: [
        "Confirm Aquera is OK with a public case study and screenshots (NDA).",
        "Outcome metrics: component count, adoption, time saved.",
      ],
    },
  },
  {
    slug: "tenurio",
    name: "Tenurio",
    descriptor: "Contractor access, automated",
    meta: "IAM product · Built at Outline",
    org: "Outline",
    year: "2026",
    tags: ["Identity & access", "B2B SaaS", "Outline product"],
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
      role: "Built at Outline", // TODO: Sadath's exact role (founder / designer / builder?).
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
      metrics: [
        { label: "Teams onboarded" }, // TODO
        { label: "Accounts auto-revoked" }, // TODO
        { label: "Launch date" }, // TODO
      ],
      quote: {
        name: "TODO: early customer",
        title: "IT or Security lead",
        todo: "A quote from an early Tenurio customer.",
      },
      media: [
        { kind: "dashboard", caption: "Contractors with sponsors and end dates", todo: "Main contractor list" },
        { kind: "flow", caption: "Adding contractors manually or by CSV", todo: "Add / import flow" },
        { kind: "phone", caption: "Extension approvals in Slack", todo: "Slack approval message" },
        { kind: "browser", caption: "Audit trail of every access decision", todo: "Audit log screen" },
      ],
      todo: [
        "Sadath's role on Tenurio — currently phrased neutrally as 'Built at Outline'.",
        "Which screens and metrics can be shown.",
      ],
    },
  },
  {
    slug: "enfra",
    name: "Enfra",
    descriptor: "AI search growth for B2B", // TODO: confirm descriptor.
    meta: "Product & website · Outline client",
    org: "Outline",
    year: "TODO",
    tags: ["AI", "B2B SaaS", "Outline client"],
    cover: {
      kind: "browser",
      caption: "Enfra website",
      todo: "Enfra hero (from the pitch deck or Dribbble shot)",
    },
    viewer: [
      "Enfra helps B2B SaaS teams grow through AI search. Outline worked with the founding team on the product and its story.",
      "TODO: one sentence on exactly what Sadath designed.",
    ],
    caseStudy: {
      title: "Product and story for Enfra, an AI search-growth platform for B2B teams", // TODO: confirm.
      links: [], // TODO: add live site / pitch deck link.
      time: "TODO",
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
        { kind: "browser", caption: "Homepage", todo: "Homepage" },
        { kind: "brand", caption: "Brand and pitch narrative", todo: "Pitch deck spread" },
        { kind: "dashboard", caption: "Product surface", todo: "Product UI" },
      ],
      todo: ["Most of this story is TODO — confirm scope, outcome and NDA."],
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
    cover: {
      kind: "flow",
      caption: "Contractor onboarding flow",
      todo: "Contractor Management shot (from Dribbble)",
    },
    viewer: [
      "Contractors don’t fit the employee lifecycle that HR systems are built around. This workflow gives them a proper start, sponsor and end inside Aquera.",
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
        "I mapped the contractor lifecycle end to end, then designed it on Nile: adding a contractor, assigning a sponsor, setting an end date and handling extensions, with clear states for what happens to access at each step.",
      outcome: "TODO: what shipped and what it changed for customers.",
      metrics: [{ label: "Outcome metric" }, { label: "Customers using it" }],
      media: [
        { kind: "flow", caption: "Lifecycle: invite, sponsor, end date", todo: "Lifecycle diagram" },
        { kind: "dashboard", caption: "Contractor list with access status", todo: "List screen" },
        { kind: "browser", caption: "Extending or ending access", todo: "Extension modal" },
      ],
      todo: [
        "Confirm NDA / what Aquera allows.",
        "Consider merging this into the Nile or Tenurio story as an 'identity' thread.",
      ],
    },
  },

  // ── Visual-only entries (open in the full-screen viewer) ──
  {
    slug: "workflow-builder",
    name: "Workflow Builder",
    descriptor: "No-code automation at Aquera",
    meta: "Product design · Aquera",
    org: "Aquera",
    year: "TODO",
    tags: ["Enterprise", "Automation"],
    cover: { kind: "flow", caption: "Workflow Builder canvas", todo: "Workflow Builder shot" },
    viewer: [
      "A visual builder for automating identity and HR workflows.",
      "The full write-up is on Medium.",
    ],
    href: { label: "Read on Medium", href: "https://medium.com/@sadat.n" }, // TODO: exact article URL.
  },
  {
    slug: "neokred",
    name: "Neokred",
    descriptor: "Fintech security, illustrated",
    meta: "Website & illustration · Outline",
    org: "Outline",
    year: "TODO",
    tags: ["Fintech", "Website", "Illustration"],
    cover: { kind: "brand", caption: "Neokred illustrations", todo: "Neokred Dribbble shot" },
    viewer: ["Website and a set of line illustrations for a fintech infrastructure company.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/sadathn" },
  },
  {
    slug: "fleetpanda",
    name: "FleetPanda",
    descriptor: "Fuel logistics, made legible",
    meta: "Website · Outline",
    org: "Outline",
    year: "TODO",
    tags: ["B2B SaaS", "Website"],
    cover: { kind: "browser", caption: "FleetPanda website", todo: "FleetPanda Dribbble shot" },
    viewer: ["Marketing site for a fuel-delivery operations platform.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/sadathn" },
  },
  {
    slug: "petavue",
    name: "Petavue",
    descriptor: "Analytics for revenue teams", // TODO: confirm.
    meta: "Product UI · Outline",
    org: "Outline",
    year: "TODO",
    tags: ["AI", "SaaS", "Dashboard"],
    cover: { kind: "dashboard", caption: "Petavue product UI", todo: "Petavue Dribbble shot" },
    viewer: ["Product UI and website for an AI analytics tool.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/sadathn" },
  },
  {
    slug: "tamanna",
    name: "Tamanna",
    descriptor: "Buy now, pay later app",
    meta: "Mobile app · Outline",
    org: "Outline",
    year: "TODO",
    tags: ["Fintech", "Mobile"],
    cover: { kind: "phone", caption: "Tamanna mobile app", todo: "Tamanna Dribbble shot" },
    viewer: ["A BNPL mobile app, from onboarding to repayments.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/sadathn" },
  },
  {
    slug: "100ms",
    name: "100ms",
    descriptor: "Video infrastructure, explained",
    meta: "Website · Outline",
    org: "Outline",
    year: "TODO",
    tags: ["Developer tools", "Website"],
    cover: { kind: "browser", caption: "100ms website", todo: "100ms shot" },
    viewer: ["Web design for a live video and audio SDK.", "Made at Outline."],
    href: { label: "View on Dribbble", href: "https://dribbble.com/sadathn" },
  },
];

export const caseStudies = projects.filter((p) => p.caseStudy);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

// ─── Things I'm building ─────────────────────────────────────────────────────

export const products = [
  {
    name: "Tenurio",
    line: "Contractor access that ends when the contract does",
    href: "https://tenurio.com",
    note: "Built at Outline", // TODO: Sadath's role.
  },
  {
    name: "Footyl",
    line: "Putting local football in the spotlight",
    href: "https://footyl.com",
    note: "Side project", // TODO: still active?
  },
  {
    name: "Toolstash",
    line: "A curated shelf of tools for designers",
    href: "https://toolstash.co",
    note: "Side project", // TODO: still active?
  },
];

// ─── Experience ──────────────────────────────────────────────────────────────

export const experience = [
  {
    company: "Outline",
    role: "Co-founder",
    dates: "TODO – Present", // TODO: Outline start date.
    location: "Dubai · Bengaluru",
    href: "https://www.byoutline.co",
    mark: "O",
  },
  {
    company: "Aquera",
    role: "Senior Product Designer",
    dates: "Sep 2022 – Present",
    location: "Design system lead, Nile UI",
    href: "https://nile.aqueralabs.com",
    mark: "A",
  },
  {
    company: "Tridz",
    role: "Product Designer",
    dates: "2021 – 2022",
    location: "",
    mark: "T",
  },
  {
    company: "Uplittle Design",
    role: "Visual Designer",
    dates: "2019 – 2021",
    location: "",
    mark: "U",
  },
];

export const recognition = [
  { title: "ADPList", detail: "Multiple Top Mentor awards", href: "https://adplist.org" }, // TODO: profile URL + years.
];

export const education = [{ school: "University of Calicut", detail: "BCA", year: "2017" }];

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
 * Testimonials from Outline's site. Quote text is intentionally empty until
 * Sadath confirms they can be reused here; placeholders render meanwhile.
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
    "Since 2019 I’ve designed for agencies, startups and an enterprise identity company. The lesson that stuck: most products don’t fail on ideas, they fail on the hundred small decisions between a demo and something people trust.",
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

export const about = {
  title: "Sadath N",
  sub: "Senior Product Designer · Bengaluru, India",
  photos: [
    { kind: "photo" as const, caption: "Portrait", todo: "A recent portrait" },
    { kind: "photo" as const, caption: "Football", todo: "On the pitch (ties to Footyl)" },
    { kind: "photo" as const, caption: "Outline team", todo: "Sadath and Nihal" },
    { kind: "photo" as const, caption: "Mentoring", todo: "An ADPList session" },
    { kind: "photo" as const, caption: "Workspace", todo: "Desk / setup" },
    { kind: "photo" as const, caption: "Bengaluru", todo: "City or travel photo" },
    { kind: "photo" as const, caption: "Dubai", todo: "Outline's Dubai studio" },
  ],
  paragraphs: [
    "Right now my week has two halves. At Aquera I’m a senior product designer leading Nile UI, the design system behind its identity and HR-integration products. At Outline, the studio I co-founded with Nihal Abdul Bari, I work with founders who built something fast with AI and need it to feel like a product.",
    "I started in 2019 as a visual designer at Uplittle Design, moved into product at Tridz, and joined Aquera in 2022. The thread through all of it is untangling things: permissions, integrations and enterprise workflows, turned into screens people can get through without a manual.",
    "I design systems before screens. If a component can’t explain itself, the problem is usually upstream, so that’s where I start.", // TODO: Sadath's own words on where his approach comes from.
    "I’m a designer who builds. I hand-code my own sites, and at Outline we take AI-built prototypes all the way to production. AI makes the first version cheap; deciding what to keep is still the job.",
    "Outside work I mentor designers on ADPList, where I’ve picked up a few Top Mentor awards, and I watch and play a lot of football. That’s why Footyl exists.",
  ],
};
