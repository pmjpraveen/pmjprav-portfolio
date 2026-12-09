import type { ReactNode } from "react";

export type ProjectLayout = "standard" | "offset";

/**
 * Sentinel for content that's known to be missing rather than genuinely
 * absent — lets a section render an obvious "not written yet" state instead
 * of either fabricating copy or silently disappearing. Never shown verbatim;
 * components check for this value and swap in a visibly-pending treatment
 * (see ProjectTextSection).
 */
export const NEEDS_INPUT = "[NEEDS INPUT]";

export type ProjectVisualData = {
  /** Omit to render the neutral "visual in progress" placeholder. */
  src?: string;
  alt: string;
  caption?: string;
  aspect?: "16/10" | "4/3" | "1/1" | "3/4";
};

export type MetaEntry = { label: string; value?: string };

type SectionBase = {
  /** Stable id — used as the React key and the scroll-anchor target. */
  id: string;
  /** A short label for the section, kept from the markdown heading (`## Long title | Short`). */
  navLabel?: string;
  /** The section's heading, for the "on this page" contents. */
  title?: string;
};

export type ProjectCustomSectionData = SectionBase & {
  type: "custom";
  content: ReactNode;
};

export type ProjectSectionData = ProjectCustomSectionData;

export type Project = {
  /** Used to build the /work/[slug] case-study route. */
  slug: string;
  /** Display order, e.g. "01". */
  number: string;
  title: string;
  category: string;
  /** Company the work was done for, shown beside the title on the homepage. */
  client?: string;
  /** Short description/thesis shown in the homepage intro and case-study header. */
  description: string;
  role: string;
  year: string;
  /** Optional longer supporting narrative shown after the visual on the homepage. Omit rather than invent one. */
  narrative?: string;
  /** Path to a real image, used by the homepage list. Omit to render the neutral placeholder. */
  thumbnail?: string;
  imageAlt?: string;
  /** Composition variant. Defaults to "standard". */
  layout?: ProjectLayout;
  featured?: boolean;

  /** Case-study header visual. Omit to render the neutral placeholder. */
  heroVisual?: ProjectVisualData;
  /** Extra header metadata beyond role/year/category. Only render what exists — e.g. Team, Timeline, Platform, Contribution. */
  meta?: { team?: string; timeline?: string; platform?: string; contribution?: string };
  /**
   * Freeform, ordered, project-specific narrative sections. Not every
   * project needs every section type, and there's no fixed order — each
   * project decides its own story. Omit entirely (or leave empty) if the
   * case study has nothing written yet.
   */
  sections?: ProjectSectionData[];
  /**
   * "At a glance": the answer to a skimming reader's first questions, shown
   * above the cover. Every line must already be stated in the case study.
   */
  glance?: {
    /**
     * Impact in a nutshell: lines grouped under one or two tags (Ownership,
     * Design craft, Collaboration...). `**word**` is set in bold.
     */
    groups: { tags: string[]; items: string[] }[];
    /** Small facts shown beside the results, e.g. Platform, Status. */
    meta?: { label: string; value: string }[];
  };
  /**
   * The case study's claim, shown as its main heading in place of the bare
   * project name (which moves into the eyebrow). Set it to opt into the
   * claim-led header: title, a role line, then the headline stats.
   */
  headline?: string;
  /**
   * The client's colour, used as a quiet touch inside the case study: a dot
   * before each section label, and the key decision card. Text stays ink.
   * Omit for the neutral look.
   */
  tint?: string;
  /** On wide screens, put each sub-step's text beside its screen, alternating sides. */
  splitSteps?: boolean;
  /** Two or three headline numbers, shown as the glance card's results row. */
  stats?: { value: string; label: string }[];
  /** Filled in from the markdown: minutes to read, and the sections to jump to. */
  readMinutes?: number;
  contents?: { id: string; label: string }[];
  /** A deeper case study hosted elsewhere (Notion/Google Docs/Figma/PDF/etc). Always opens in a new tab. */
  externalCaseStudy?: { label: string; url: string };

  /**
   * Marks preview-only dummy entries added to demonstrate the homepage's
   * multi-project rhythm — see the block comment below. Excluded from
   * /work/[slug] routing and from "next project" navigation so no fabricated
   * project is ever presented as a real case study.
   */
  isPlaceholder?: boolean;
};

export const projects: Project[] = [
  {
    slug: "two-way-communication",
    client: "Amazon",
    number: "01",
    title: "From a contact support form to a conversation",
    category: "Developer Tools",
    description:
      "Developers on Amazon's Appstore could open a support case, then lose track of it in email. I brought support into the developer console, gave every case a page to follow, and set out an AI assistant that answers first.",
    role: "Lead Designer, Support Cases",
    year: "2024",
    layout: "standard",
    featured: true,
    meta: {
      team: "PM, technical PM, engineering, research, design manager, MarTech team",
      platform: "Web · Developer console",
    },
    headline: "From a contact support form to a conversation",
    splitSteps: true,
    tint: "#232f3e", // Amazon's squid ink
    stats: [
      { value: "~47%", label: "fewer tickets after Phase 1" },
      { value: "~87%", label: "fewer tickets after Phase 2" },
      { value: "Halved", label: "turnaround time, roughly" },
    ],
    glance: {
      groups: [
        {
          tags: ["Ownership"],
          items: [
            "Lead designer and **the only designer**: help navigation, case creation, case history and the communication panels.",
            "Designed Phase 1 in **about three weeks**, then a week of review and handoff.",
          ],
        },
        {
          tags: ["Design craft"],
          items: [
            "Put support in a **mega menu** in the top navigation, so every option shows at a glance.",
            "Made each case **a thread with a status** in the console, not a form followed by email.",
            "Worked within Amazon's retail design system, so the work was **structure and flow**.",
          ],
        },
        {
          tags: ["Collaboration"],
          items: [
            "Set out **the AI assistant** with the MarTech team, alongside a PM, technical PM, engineers, a researcher and a design manager.",
            "Brought the assistant forward **from the plan's Phase 3 to Phase 2**, once case pages gave it somewhere to hand off to.",
          ],
        },
      ],
      meta: [{ label: "Status", value: "Both phases shipped" }],
    },
    // Story lives in app/content/work/two-way-communication.md.
    thumbnail: "/projects/two-way-communication/tile.webp",
    imageAlt: "Amazon support cases: a case shown as a thread, with replies from Amazon Support",
    heroVisual: {
      src: "/projects/two-way-communication/tile.webp",
      alt: "Amazon support cases: a case shown as a thread, with replies from Amazon Support",
    },
  },

  {
    slug: "appstore-console",
    client: "Amazon",
    number: "02",
    title: "Rebuilding app submission around parallel release tracks",
    category: "Developer Tools · Platform",
    description:
      "On Amazon's Appstore developer console, one version in review blocked every other submission, test builds included. I led the redesign, so a version in review no longer holds up the next one.",
    role: "Lead Designer, App Submissions",
    year: "2025",
    layout: "offset",
    featured: true,
    thumbnail: "/projects/appstore-console/tile.webp",
    imageAlt: "Amazon App Submissions Workflow: the App setup page, with basic details and a section index",
    heroVisual: {
      src: "/projects/appstore-console/tile.webp",
      alt: "Amazon App Submissions Workflow: the App setup page, with basic details and a section index",
    },
    meta: {
      team: "~12: PM, TPM, design manager, engineering, QA, research, support",
      platform: "Web · Developer console",
      contribution: "Research plan, flows, UI, prototypes, design system, visual QA",
    },
    headline: "Rebuilding app submission around parallel release tracks",
    splitSteps: true,
    tint: "#2f3a2b", // from the cover's deep green
    stats: [
      { value: "~2 days", label: "review wait, down from about 7" },
      { value: "Q2 2025", label: "Phases 1 and 2 shipped, on time for the new-OS launch" },
    ],
    glance: {
      groups: [
        {
          tags: ["Ownership"],
          items: [
            "Lead designer for app submissions: **flows, UI, prototypes and design-system work**, through handoff and visual QA.",
            "Made **the case for phasing** to the PM and leadership.",
          ],
        },
        {
          tags: ["Design craft"],
          items: [
            "**Separated the app from its releases**, rather than adding parallel upload to a flow built for one version at a time.",
            "Gave each operating system **its own lane** first; tracks per device type followed in Phase 2.",
          ],
        },
        {
          tags: ["Collaboration"],
          items: [
            "Shaped **a study with 7 strategic partners** with the research team, which reframed the brief.",
            "Let engineering's back-end concern **set the order of the phases**, in a team of about twelve across PM, engineering, QA, research and support.",
          ],
        },
      ],
      meta: [
        { label: "Platform", value: "Web · Developer console" },
        { label: "Status", value: "Phase 3 in progress when I left" },
      ],
    },
    // Story lives in app/content/work/appstore-console.md.
  },


  {
    slug: "recur-spark",
    client: "Recur",
    number: "03",
    title: "Getting founders capital in days, not weeks",
    category: "Fintech · Financing",
    description:
      "Founders mostly had to sell equity, because banks couldn't underwrite subscription revenue. I designed Spark's onboarding, upfront capital and approval, so capital arrives in as little as two days.",
    role: "",
    year: "",
    layout: "standard",
    featured: true,
    meta: { platform: "Web app" },
    headline: "Getting founders capital in days, not weeks",
    splitSteps: true,
    tint: "#1c4a39", // Recur green, from the cover
    stats: [
      { value: "Same day", label: "application, where a bank takes weeks" },
      { value: "2 days", label: "to usable capital, at the fastest" },
      { value: "₹5L", label: "released up front, while underwriting verifies the rest" },
    ],
    glance: {
      groups: [
        {
          tags: ["Product thinking"],
          items: [
            "Released **a smaller amount of capital straight away**, instead of making founders wait for underwriting.",
            "Asked for **the minimum up front**, and connected the billing, contract and bank data founders already had.",
          ],
        },
        {
          tags: ["Design craft"],
          items: [
            "Chose **vertical steps** over the conventional horizontal ones, because founders finished with less friction.",
          ],
        },
      ],
      meta: [
        { label: "Product", value: "Spark, Recur's first" },
        { label: "Platform", value: "Web app" },
      ],
    },
    // Story lives in app/content/work/recur-spark.md.
    thumbnail: "/projects/recur-spark/tile.webp",
    imageAlt: "Recur Spark: the upfront capital offer of up to ₹4.0 crores, with the unlock card to start an application",
    heroVisual: {
      src: "/projects/recur-spark/tile.webp",
      alt: "Recur Spark: the upfront capital offer of up to ₹4.0 crores, with the unlock card to start an application",
    },
  },

  {
    slug: "nytro-pitch",
    client: "Nytro.ai",
    number: "04",
    title: "Making a sales pitch app easy to learn and use",
    category: "B2B · SaaS",
    description:
      "Nytro.ai's pitch app hid key features and made content slow to create. I owned the redesign from customer feedback, and engagement reached 84% with CSAT up 26%.",
    role: "Product Designer",
    year: "2021–22",
    layout: "offset",
    featured: true,
    meta: { platform: "Web app" },
    headline: "Making a sales pitch app easy to learn and use",
    splitSteps: true,
    tint: "#26306f", // Nytro cobalt, from the cover
    stats: [
      { value: "84%", label: "customer engagement" },
      { value: "+26%", label: "CSAT, from a 34% baseline" },
    ],
    glance: {
      groups: [
        {
          tags: ["Ownership"],
          items: [
            "Owned the pitch experience: **creation, recording and post-pitch analytics**.",
            "Took it from **information architecture** through prototypes and usability testing to a style guide.",
          ],
        },
        {
          tags: ["Design craft"],
          items: [
            "Redesigned **three core areas**: the pitch overview, categories and reports.",
            "Wrote **a style guide** for colour, type and icons, so later updates stayed consistent.",
          ],
        },
        {
          tags: ["Collaboration"],
          items: [
            "Started from **customer feedback** gathered by Customer Success.",
            "Tested with my team, **Customer Success and a range of users**.",
          ],
        },
      ],
      meta: [{ label: "Platform", value: "Web app" }],
    },
    // Story lives in app/content/work/nytro-pitch.md.
    thumbnail: "/projects/nytro-pitch/tile.webp",
    imageAlt: "Nytro.ai Pitch App: the redesigned pitch overview, with published pitches shown as cards",
    heroVisual: {
      src: "/projects/nytro-pitch/tile.webp",
      alt: "Nytro.ai Pitch App: the redesigned pitch overview, with published pitches shown as cards",
    },
  },


  {
    slug: "honeywell-comments",
    client: "Honeywell",
    number: "05",
    title: "Bringing leadership conversations back into the platform",
    category: "Enterprise · ERP",
    description:
      "Leaders on Honeywell's Executive Leadership Meeting Platform kept leaving it for email and chat to discuss the numbers. I redesigned comments around the widget, and usability rose to 90%.",
    role: "Lead Designer",
    year: "2023",
    layout: "offset",
    featured: true,
    meta: { team: "9", platform: "Web · ERP" },
    headline: "Making comments in a $1.6B leadership platform easy to find and use",
    tint: "#2b2829", // charcoal; the cover's red glow is kept out of the page
    stats: [
      { value: "90%", label: "usability, up 36%" },
      { value: "72%", label: "user engagement, up 52%" },
      { value: "8.6", label: "CSAT, up 3.2" },
    ],
    glance: {
      groups: [
        {
          tags: ["Product thinking"],
          items: [
            "Put **the widget in the comment itself**, so every comment about a number stays beside it, and users stop leaving for email and chat.",
          ],
        },
        {
          tags: ["Design craft"],
          items: [
            "Failed the first usability test, then **redesigned around what testers did**. 9 of 10 completed the task on the retest.",
            "Chose a **flat view over threads**, and added a personal view of each user's own comments.",
          ],
        },
        {
          tags: ["Collaboration"],
          items: [
            "Worked with **five developers, a program manager and two stakeholders** to bring it to life.",
          ],
        },
      ],
      meta: [
        { label: "Product", value: "Executive Leadership Meeting Platform, HCE" },
        { label: "Role", value: "Sole designer" },
      ],
    },
    // Story lives in app/content/work/honeywell-comments.md.
    thumbnail: "/projects/honeywell-comments/tile.webp",
    imageAlt: "Honeywell Executive Leadership Meeting Platform: the overview with KPI cards, scorecard and release timeline",
    heroVisual: {
      src: "/projects/honeywell-comments/tile.webp",
      alt: "Honeywell Executive Leadership Meeting Platform: the overview with KPI cards, scorecard and release timeline",
    },
  },
];

// Shared by both the /work/[slug] route and its intercepted modal route
// (see app/@modal) so the "real project" filtering/lookup logic exists once.
export function getRealProjects(): Project[] {
  return projects.filter((project) => !project.isPlaceholder);
}

export function findRealProject(slug: string): Project | undefined {
  return getRealProjects().find((project) => project.slug === slug);
}

export function getNextRealProject(slug: string): Project | undefined {
  const real = getRealProjects();
  const index = real.findIndex((project) => project.slug === slug);
  return index === -1 ? undefined : real[index + 1];
}

export function toNextProjectData(project: Project) {
  return {
    slug: project.slug,
    title: project.title,
    client: project.client,
    thumbnail: project.thumbnail,
    imageAlt: project.imageAlt,
  };
}
