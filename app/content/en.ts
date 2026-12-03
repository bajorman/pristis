// English copy (default language, served at /). The Polish version in pl.ts
// has the same shape, enforced by the Content type. No prices on the site:
// formats give typical durations only. Career facts follow the master CV
// (C:\HAI\PristisManagement\Pawel_Bajorek_Master_CV.txt).
import type { Locale } from "../site";

// One service or engagement. `id` is shared by both languages (anchors,
// analytics); `q` is the client question that opens a featured card.
export type Entry = {
  id: string;
  title: string;
  time: string;
  text: string;
  icon: string;
  q?: string;
  link?: { href: string; label: string };
};

export const en = {
  locale: "en" as Locale,
  meta: {
    title: "Pristis Management — AI system reviews, IT project rescue, fractional CTO",
    description:
      "Independent help for CEOs and technology leaders: assessing the quality, cost and control of AI systems and agents before they scale, recovering troubled IT projects, and fractional or interim CTO leadership. B2B, in English and Polish.",
    ogTitle: "Pristis Management — get AI ready for production, get projects back on track",
    ogLocale: "en_GB",
    privacyTitle: "Privacy",
    privacyDescription: "How PRISTIS Paweł Bajorek (Pristis Management) handles personal data.",
  },

  nav: [
    { href: "#services", label: "Services" },
    { href: "#ai-work", label: "AI work" },
    { href: "#approach", label: "Approach" },
    { href: "#about", label: "About" },
  ],

  hero: {
    eyebrow: "Consulting for CEOs and technology leaders",
    // The words in `accent` are set in italic accent colour after `title`.
    title: "Get AI ready for production.",
    accent: "Get technology projects back on track.",
    lead: "I help CEOs and technology leaders assess the quality and cost of AI systems, recover troubled IT projects and lead engineering teams as a fractional CTO. 20+ years of building engineering organisations — and you work directly with me.",
    primary: "Discuss your project (30 min)",
    secondary: "See all services",
    // The three main offers; `id` is the engagement card it scrolls to.
    entriesTitle: "Most clients start with",
    entries: [
      {
        id: "ai-health-check",
        offer: "AI system review",
        note: "After an AI or agent pilot",
        result: "Quality, cost and a list of fixes in 2 weeks",
        icon: "pulse",
      },
      {
        id: "project-rescue",
        offer: "IT project rescue",
        note: "Late or over budget",
        result: "Diagnosis and a 30/60/90-day plan in 2 weeks",
        icon: "lifebuoy",
      },
      {
        id: "fractional-cto",
        offer: "Fractional CTO",
        note: "A gap in technology leadership",
        result: "Technology and AI leadership a few days a month",
        icon: "compass",
      },
    ],
  },

  facts: [
    { value: "20+", label: "years in IT and technology leadership" },
    { value: "300", label: "engineers in the organisation I led" },
    { value: "$100M+", label: "IT budgets managed" },
    { value: "10+", label: "cloud transformation initiatives (GCP, AWS, Azure)" },
  ],

  // Industries rather than company names: naming former employers and clients
  // needs their confirmation, which is not in place.
  industries: ["Banking", "Airline technology", "Energy", "Logistics", "Healthcare", "Public sector"],

  // Services: the three engagements most clients start with (each opened by
  // the client's question), then every other service, folded, in two groups.
  // Entry ids match the hero offers (anchors, analytics).
  entries: {
    kicker: "Services",
    title: "Start with one concrete step,",
    accent: "grow into a partnership.",
    lead: "Most clients start with one of three engagements, each with a defined result. Everything else builds on them.",
    cta: "Ask about this",
    moreTitle: "All services",
    moreNote: "Narrower or follow-on steps, often after one of the three above.",
    featured: [
      {
        id: "ai-health-check",
        title: "AI system review",
        time: "2 weeks",
        q: "“We ran an AI pilot. How do we know if it is good enough?”",
        text: "For CTOs and product owners after a pilot. One assistant, agent or process, tested on a sample of real cases: answer quality, cost per request, latency, security and monitoring — and for agents, permissions, approvals and the action log. You get a list of fixes ranked by impact and a recommendation for the next step.",
        icon: "pulse",
      },
      {
        id: "project-rescue",
        title: "IT project rescue",
        time: "2 weeks",
        q: "“The project is late, the budget is running out, and every report says ‘almost done’.”",
        text: "For the CEO, CIO or sponsor of a late or over-budget project. An independent diagnosis and a 30/60/90-day recovery plan you can defend in front of the board. Leading the recovery is a separate next stage.",
        icon: "lifebuoy",
      },
      {
        id: "fractional-cto",
        title: "Fractional CTO",
        time: "from 2 days a month",
        q: "“We need a CTO, but not full-time. Is that possible?”",
        text: "Senior technology leadership without a full-time hire: architecture, priorities, the team and delivery, decided together with you in a fixed rhythm. Also as the leader of your AI programme (a fractional Chief AI Officer). A broader mandate needs more time each month, agreed up front.",
        icon: "compass",
      },
    ] as Entry[],
    groups: [
      {
        title: "AI in practice",
        items: [
          {
            id: "ai-sprint",
            title: "AI Sprint",
            time: "5 days",
            text: "One process, an agreed data sample and a limited prototype with a test result, so the build-or-not decision rests on evidence. It needs a sponsor, access to data, an approved environment and no complex integration; without data, we start with a diagnosis.",
            icon: "bolt",
          },
          {
            id: "ai-strategy",
            title: "AI strategy and use-case selection",
            time: "workshop 1–2 days · strategy 3–4 weeks",
            text: "A decision workshop for the board: priorities, risks and the next decisions. If needed, a strategy with a plan, owners and funding, and for each use case a build, buy or defer option. AI governance per use case: an AI use policy, a register of AI systems and an initial AI Act risk classification; the legal assessment stays with your lawyers.",
            icon: "compass",
          },
          {
            id: "ai-engineering",
            title: "AI application engineering",
            time: "6–12 weeks",
            text: "I design the architecture and lead the build: assistants on company knowledge (RAG), agents that use your tools, model selection. Who implements, who maintains the system and how the code is handed over are agreed up front.",
            icon: "spark",
          },
          {
            id: "llmops",
            title: "Production readiness for AI and agents (LLMOps)",
            time: "3–6 weeks",
            text: "The next step after an AI system review: acceptance criteria, guardrails and protection against prompt injection, monitoring, runbooks and a named owner. For agents also the scope of their permissions, human approval of key actions, an action log and cost limits.",
            icon: "layers",
          },
          {
            id: "ai-coding-pilot",
            title: "AI for engineering teams",
            time: "4–8 weeks",
            text: "Rules for using AI coding assistants and agents safely, then a pilot on comparable work: lead time for changes, rework after review and regressions, measured against a baseline. You see whether the gain is real.",
            icon: "chart",
          },
          {
            id: "cost-optimisation",
            title: "Cloud and AI cost optimisation",
            time: "3–6 weeks",
            text: "A review of your cloud and AI model bills, with savings you can implement and measure. If the fee is linked to savings, we first agree the baseline, volumes, discounts, cost of change, measurement period and quality.",
            icon: "chart",
          },
          {
            id: "due-diligence",
            title: "Technical due diligence, including AI",
            time: "2–4 weeks",
            text: "For VC and PE funds: technology, architecture, team, vendor dependence and costs — and whether the company's AI is a real advantage or a wrapper around someone else's model. A risk register and a summary for the investment committee.",
            icon: "search",
          },
        ] as Entry[],
      },
      {
        title: "Technology leadership",
        items: [
          {
            id: "interim-cto",
            title: "Interim CTO",
            time: "defined period",
            text: "For a vacancy or a period of transition: the mandate, availability, working rhythm and the handover to a permanent leader are agreed before we start.",
            icon: "compass",
          },
          {
            id: "tech-audit",
            title: "Technology and architecture audit",
            time: "3–5 weeks",
            text: "For companies without an acute crisis: what works, what blocks growth, where the technical debt is. You get a risk register and a plan of changes. A security penetration test is a separate service.",
            icon: "search",
          },
          {
            id: "delivery",
            title: "Delivery and project management",
            time: "diagnosis 2–3 weeks · changes 2–4 months",
            text: "Predictable delivery across projects: priorities, portfolio governance, a working PMO and a method that fits (PRINCE2, PMI practices, agile or a mix).",
            icon: "layers",
          },
          {
            id: "org-design",
            title: "Engineering processes and organisation design",
            time: "2–4 months",
            text: "Team structure for fast flow, fewer dependencies, CI/CD and release management. Measured by flow, the number of hand-offs and lead time to production.",
            icon: "flow",
          },
          {
            id: "scaled-agile",
            title: "Scaled Agile (SAFe®)",
            time: "first ART in 8–12 weeks",
            text: "For several teams working on one product. After assessing readiness, the mandate and team availability: value streams and the launch of the first Agile Release Train (ART) with its first PI Planning.",
            icon: "train",
          },
          {
            id: "leadership-dev",
            title: "Leadership development and hiring",
            time: "1:1 monthly · cohort 3–6 months",
            text: "One-on-one mentoring for CTOs and VPs of Engineering, a programme for engineering managers, and help with hiring for key roles and a succession plan.",
            icon: "compass",
          },
        ] as Entry[],
      },
    ],
  },

  // Own AI projects from 2026 (master CV, section 4.11), described technically,
  // without project names or private details.
  cases: {
    kicker: "Recent AI work",
    title: "AI systems built in 2026,",
    accent: "measured, not demoed.",
    lead: "My own projects, built as product owner and architect by directing AI coding agents. The same method I bring to clients: evaluation first, the cost of each step known, guardrails before launch.",
    items: [
      {
        title: "Multi-agent LLM application",
        tag: "Web and mobile · in use",
        text: "A panel of LLM “experts” with a critic and a triage step, over a semantic knowledge base of 770+ sources. Per-user accounts, an admin panel and safety rules; used by other people without my involvement.",
        points: [
          "An evaluation suite of 46 test cases, scored by an LLM judge and run as regression tests",
          "Measured that a smaller model matched the top model on the expert steps, so each step gets its own model at lower cost",
          "A response round cut from about 60 to about 31 seconds at the same accuracy",
          "Token usage, API cost per user and a budget forecast in the admin panel",
        ],
        icon: "spark",
      },
      {
        title: "Production web app (PWA)",
        tag: "22 releases in 9 days",
        text: "Delivered through pull requests prepared by AI coding agents, including the migration of data from an existing app.",
        points: [
          "TypeScript, Preact, Vite and an offline database in the browser",
          "Automated tests and continuous integration on every change",
          "Deployed to a global edge network",
        ],
        icon: "bolt",
      },
      {
        title: "Scheduled AI agent for e-mail and the web",
        tag: "Runs on a schedule",
        text: "Reads incoming e-mail and web pages, scores and de-duplicates the items, keeps a register with a mobile decision page and drafts tailored documents (DOCX, PDF).",
        points: [
          "E-mail and browser connected through the Model Context Protocol (MCP)",
          "Hard guardrails: nothing is sent without approval, no access to passwords, stops on a CAPTCHA",
          "A person decides; the agent prepares",
        ],
        icon: "pulse",
      },
    ],
  },

  // Principles for AI and for teams, and results that back them.
  approach: {
    kicker: "Approach",
    title: "Less hype,",
    accent: "more evidence.",
    items: [
      {
        title: "Start with the problem, not the model",
        text: "First the process and the metric that matters, then the technology. Sometimes the best answer is a simpler tool — or no AI at all.",
      },
      {
        title: "Evaluate before you scale",
        text: "No test set and quality criteria, no roll-out. Cost and latency are part of the architecture, not a surprise on the invoice.",
      },
      {
        title: "Design teams for flow",
        text: "Team structure sets the pace of delivery more than any methodology. A leader manages the system, not every step.",
      },
      {
        title: "Candour and clear ownership",
        text: "Honest feedback, clear limits on decisions and people in the loop — in teams and in AI systems.",
      },
    ],
    recordTitle: "Track record",
    record: [
      "An IT organisation built from an early-stage start-up to about 100 people in 2 years, with its product rolled out in 8 countries",
      "Software delivery cycle time cut by half",
      "A machine-learning product for airline retailing, built with a global technology partner",
      "Large programmes in banking, airline technology and energy, delivered with the method that fits",
    ],
  },

  steps: {
    kicker: "How I work",
    title: "Short phases, clear commitments",
    items: [
      {
        when: "Week 0",
        title: "Intro call",
        text: "30 minutes, free of charge: where you are and whether I am the right person to help.",
      },
      {
        when: "Weeks 1–3",
        title: "Diagnosis",
        text: "In writing: what we will do, the expected result and how we will measure it.",
      },
      {
        when: "Weeks 4–12",
        title: "Delivery",
        text: "With your team, not next to it: short cycles and regular reviews with the board.",
      },
      {
        when: "At the end",
        title: "Handover",
        text: "Documentation, metrics and runbooks. I stay reachable whenever you need me.",
      },
    ],
  },

  about: {
    kicker: "About",
    name: "Paweł Bajorek",
    role: "Founder, Pristis Management",
    text: [
      "For more than 20 years I have been building software and the teams that create it: from software engineer and architect at a large software house, through programmes in banking and at a global airline technology company, to Software Engineering Director at a global energy technology company, leading an organisation of about 300 engineers. I hold the PMP®, PRINCE2® and Scrum certifications, and I pick the method that fits the company, not the one in fashion.",
      "As a mathematician (AGH University, plus an MBA) I understand AI from the inside — how models learn, why they fail and where their limits are. Today I build my own AI systems as product owner and architect, directing AI coding agents, with evaluation, cost control and guardrails from the first day. I work personally with every client — no handing the project over to juniors, and no slide decks that change nothing.",
    ],
    credentialsTitle: "Education and certifications",
    credentials: [
      "MBA — WSB University",
      "MSc Applied Mathematics — AGH University",
      "PMP® — Project Management Institute (earned 2011)",
      "PRINCE2® Practitioner (2009)",
      "Professional Scrum Master I",
      "ITIL® Foundation",
    ],
    nameNote:
      "Why the name? In Latin, pristis was the name for a fast-sailing warship. It was also the name of one of Aeneas's ships in Virgil's Aeneid. That is how I see my role: helping you set the course and steer the change swiftly to its destination.",
    booksTitle: "Books that shaped how I work",
    books: "Winning (Jack and Suzy Welch) · Management 3.0 (Jurgen Appelo) · Team Topologies (Matthew Skelton, Manuel Pais) · Quo vAIdis (Andrzej Dragan) · AI Engineering (Chip Huyen)",
    linkedin: "LinkedIn profile",
  },

  faq: {
    kicker: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "How do we agree on the cost of working together?",
        a: "After the first call I propose a scope and a quote in writing. It can be a defined project, a few days a month (for example as a fractional CTO), an interim role for a defined period or — for cost optimisation — a fee linked to savings measured against an agreed baseline. I work with companies only (B2B), in Poland and abroad, remotely and on site.",
      },
      {
        q: "Do you only advise, or do you help build AI systems?",
        a: "Both. I design the architecture, set the quality criteria and lead the build with your team; who writes the code, who maintains the system and how it is handed over are agreed before we start. I choose models based on tests on your own cases, not on public rankings.",
      },
      {
        q: "How do we keep data and AI agents under control?",
        a: "It is the first topic in every project: which models, where data is processed, access rules and how the model provider may use the data. Agents get a clear scope of permissions, human approval for key actions, an action log and cost limits. I help put in place the technical measures for GDPR and the EU AI Act; the legal assessment is agreed with your lawyers.",
      },
    ],
  },

  contact: {
    title: "Let's talk about your project.",
    text: "Write a few sentences about your situation: what you need to decide and by when. I will reply and suggest a time for a 30-minute call.",
    subject: "30-minute call",
    button: "Email me about a call",
    copy: "Copy address",
    copied: "Copied",
    topic: "Topic:",
    hint: "The button opens your e-mail program. If nothing happens, copy the address above.",
    privacy: "How I handle your data",
  },

  ui: {
    bookCall: "Discuss a project",
    skip: "Skip to content",
    menu: "Menu",
    close: "Close",
    contact: "Contact",
    mainMenu: "Main menu",
    footerMenu: "Footer",
    privacy: "Privacy",
    backHome: "Back to the home page",
    home: "Pristis Management — back to top",
    workedWith: "Experience in",
    heroCaption: "20+ years in technology",
    timeNote:
      "Timeframes are typical project durations, counted from access to the people and data; they depend on scope, team readiness and the availability of a sponsor on your side.",
    heroAlt: "Paweł Bajorek, founder of Pristis Management",
    // Language switch: shown in the header, leads to the other language.
    switchLabel: "PL",
    switchTitle: "Wersja polska",
  },
};

export type Content = typeof en;
