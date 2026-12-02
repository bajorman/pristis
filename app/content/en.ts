// English copy (default language, served at /). The Polish version in pl.ts
// has the same shape, enforced by the Content type. No prices on the site:
// formats give typical durations only. Career facts follow the master CV
// (C:\HAI\PristisManagement\Pawel_Bajorek_Master_CV.txt).
import type { Locale } from "../site";

export type Service = { title: string; text: string; format: string };

export type Pillar = {
  id: string;
  number: string;
  title: string;
  tagline: string;
  lead: string;
  icon: string;
  services: Service[];
  note: string;
};

// An entry point into one of the two pillars: a short package or a focused
// engagement. `id` is shared by both languages (anchors, analytics).
export type Entry = {
  id: string;
  title: string;
  time: string;
  text: string;
  icon: string;
  link?: { href: string; label: string };
};

export const en = {
  locale: "en" as Locale,
  meta: {
    title: "Pristis Management — AI system reviews, IT project rescue, fractional CTO",
    description:
      "Independent help for CEOs and technology leaders: assessing the quality and cost of AI systems before they scale, recovering troubled IT projects, and fractional or interim CTO leadership. B2B, in English and Polish.",
    ogTitle: "Pristis Management — get AI ready for production, get projects back on track",
    ogLocale: "en_GB",
    privacyTitle: "Privacy",
    privacyDescription: "How PRISTIS Paweł Bajorek (Pristis Management) handles personal data.",
  },

  nav: [
    { href: "#services", label: "Services" },
    { href: "#start", label: "Engagements" },
    { href: "#ai", label: "AI" },
    { href: "#leadership", label: "Leadership" },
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
        note: "After an AI pilot",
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
        result: "Senior leadership a few days a month",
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

  problems: {
    kicker: "Why clients get in touch",
    title: "Questions I hear most often",
    items: [
      {
        q: "“We ran an AI pilot. How do we know if its answers are good enough?”",
        a: "Without a test set and quality metrics, nobody knows. That is why AI work starts with evaluation — then the board decides on facts, not on a demo.",
      },
      {
        q: "“Our developers use AI coding assistants. Is it actually paying off?”",
        a: "Often nobody measures it. Clear rules for security and code quality, plus a few honest metrics, show where the gain is real — and where it is only a feeling.",
      },
      {
        q: "“We need a CTO, but not full-time. Is that possible?”",
        a: "Yes. A fractional CTO works a few days a month on strategy, architecture, the team and delivery — and an interim CTO bridges the gap until you hire.",
      },
      {
        q: "“Our teams are agile, yet every larger change needs five teams and still slips. Why?”",
        a: "Usually it is the structure and the dependencies between teams, not the people — and nobody coordinates across them. It can be diagnosed and fixed step by step.",
      },
    ],
  },

  // The two pillars of the offer: the full scope of services.
  pillars: {
    kicker: "Services",
    title: "Two pillars,",
    accent: "one partner.",
    lead: "Everything I do comes down to two things: making AI work in practice, and leading technology organisations that deliver. Each service below has a clear place: what it decides, and what comes after it.",
    cta: "Discuss your situation",
    items: [
      {
        id: "pillar-ai",
        number: "01",
        title: "AI in practice",
        tagline: "Evidence before scale.",
        lead: "AI that works on your data and in your processes, with quality and cost measured before anyone decides to scale it.",
        icon: "spark",
        services: [
          {
            title: "AI strategy and use-case selection",
            text: "A decision workshop for the board: priorities, risks and the next decisions. If needed, a strategy with a plan, owners and funding — and for each use case a build, buy or defer option with a baseline and its risks.",
            format: "workshop · 1–2 days · strategy 3–4 weeks",
          },
          {
            title: "AI application engineering",
            text: "I design the architecture and lead the build: assistants on company knowledge (RAG), agents that use your tools, model selection. Who implements, who maintains the system and how the code is handed over are agreed up front.",
            format: "6–12 weeks · project",
          },
          {
            title: "Production readiness (LLMOps)",
            text: "The next step after an AI system review: acceptance criteria, guardrails and protection against prompt injection, monitoring, runbooks and a named owner of the system.",
            format: "3–6 weeks",
          },
          {
            title: "AI for engineering teams",
            text: "Rules for using AI coding assistants and agents safely, and a measured rollout: lead time for changes, rework after review and regressions, against a baseline.",
            format: "4–8 weeks",
          },
        ],
        note: "AI governance is scoped to each use case: an AI use policy, a register of AI systems and an initial AI Act risk classification. The legal assessment stays with your lawyers.",
      },
      {
        id: "pillar-leadership",
        number: "02",
        title: "Technology leadership",
        tagline: "Experienced leadership where it is missing.",
        lead: "A technology organisation that delivers predictably: clear direction, sound architecture, strong leaders and projects that land — as a fractional CTO a few days a month, or as an interim CTO for a transition.",
        icon: "compass",
        services: [
          {
            title: "Interim CTO",
            text: "For a vacancy or a period of transition: the mandate, availability, working rhythm and the handover to a permanent leader are agreed before we start.",
            format: "defined period",
          },
          {
            title: "Technology and architecture audit",
            text: "For companies without an acute crisis: what works, what blocks growth, where the technical debt is. You get a risk register and a plan of changes. A security penetration test is a separate service.",
            format: "3–5 weeks",
          },
          {
            title: "Delivery and project management",
            text: "Predictable delivery across projects: a short diagnosis with a written result, then changes rolled out over 2–4 months — priorities, portfolio governance, a working PMO and a method that fits (PRINCE2, PMI practices, agile or a mix).",
            format: "diagnosis 2–3 weeks · changes 2–4 months",
          },
          {
            title: "Engineering processes and organisation design",
            text: "Usually after an audit or as part of a CTO role: team structure for fast flow, fewer dependencies, CI/CD and release management. Measured by flow, the number of hand-offs and lead time to production.",
            format: "2–4 months",
          },
          {
            title: "Leadership development and hiring",
            text: "One-on-one mentoring for CTOs and VPs of Engineering, a programme for engineering managers, and help with hiring for key roles: the process, taking part in assessment, and a succession plan.",
            format: "1:1 monthly · cohort 3–6 months",
          },
        ],
        note: "IT project rescue, fractional CTO and Scaled Agile are run as engagements with a defined start — see below.",
      },
    ] as Pillar[],
  },

  // Engagements: the three main ways to start first, the others folded below.
  // Entry ids match the hero offers (anchors, analytics).
  entries: {
    kicker: "Engagements",
    title: "Start with one concrete step,",
    accent: "grow into a partnership.",
    lead: "Each engagement has a defined result, the data it needs and a clear handover. Timeframes are typical and run from the moment we have access to the people and the data.",
    cta: "Ask about this",
    featuredTitle: "Most clients start here",
    moreTitle: "Other engagements",
    moreNote: "Narrower or follow-on steps, usually after one of the three above.",
    featured: [
      {
        id: "ai-health-check",
        title: "AI system review",
        time: "2 weeks",
        text: "For CTOs and product owners after a pilot. One system or process, a test sample of real cases: answer quality, cost per request, latency, security and monitoring. You get a list of fixes ranked by impact and a recommendation for the next step.",
        icon: "pulse",
      },
      {
        id: "project-rescue",
        title: "IT project rescue",
        time: "2 weeks",
        text: "For the CEO, CIO or sponsor of a late or over-budget project. An independent diagnosis and a 30/60/90-day recovery plan you can defend in front of the board. Leading the recovery is a separate next stage.",
        icon: "lifebuoy",
      },
      {
        id: "fractional-cto",
        title: "Fractional CTO",
        time: "from 2 days a month",
        text: "Senior technology leadership without a full-time hire: architecture, priorities, the team and delivery, decided together with you in a fixed rhythm. A broader mandate needs more time each month, agreed up front.",
        icon: "compass",
      },
    ] as Entry[],
    more: [
      {
        id: "ai-sprint",
        title: "AI Sprint",
        time: "5 days",
        text: "One process, an agreed data sample and a limited prototype with a test result, so the build-or-not decision rests on evidence. It needs a sponsor, access to data, an approved environment and no complex integration; without data, we start with a diagnosis.",
        icon: "bolt",
      },
      {
        id: "ai-coding-pilot",
        title: "AI coding assistants pilot",
        time: "4–6 weeks",
        text: "Security and code-quality rules, then a pilot on comparable work: lead time for changes, rework after review and regressions, measured against a baseline. You see whether the gain is real.",
        icon: "chart",
      },
      {
        id: "scaled-agile",
        title: "Scaled Agile (SAFe®)",
        time: "first ART in 8–12 weeks",
        text: "For several teams working on one product. After assessing readiness, the mandate and team availability: value streams and the launch of the first Agile Release Train (ART) with its first PI Planning.",
        icon: "train",
      },
      {
        id: "due-diligence",
        title: "Technical due diligence, including AI",
        time: "2–4 weeks",
        text: "For VC and PE funds: technology, architecture, team, vendor dependence and costs — and whether the company's AI is a real advantage or a wrapper around someone else's model. A risk register and a summary for the investment committee; the scope depends on access to data.",
        icon: "search",
      },
      {
        id: "cost-optimisation",
        title: "Cloud and AI cost optimisation",
        time: "3–6 weeks",
        text: "A review of your cloud and AI model bills, with savings you can implement and measure. If the fee is linked to savings, we first agree the baseline, volumes, discounts, cost of change, measurement period and quality.",
        icon: "chart",
      },
      {
        id: "rd-review",
        title: "Technical R&D review (Poland)",
        time: "1–2 weeks",
        text: "For companies taxed in Poland: I help IT and R&D teams reconstruct and document how the work on software was done — project cards, a list of evidence sources and the gaps to fill. The material goes to you and your tax adviser, who assesses the R&D tax relief (ulga B+R) separately.",
        icon: "coins",
      },
    ] as Entry[],
  },

  // What stands behind each pillar: the experience (two cards) and the
  // principles. Rendered by the same component for #ai and #leadership.
  aiExpertise: {
    kicker: "Behind pillar 01",
    title: "Both sides of AI:",
    accent: "the boardroom and the build.",
    lead: "AI projects fail in two places: in the boardroom, when expectations are built on a demo, and in the build, when nobody measures quality and cost. I work on both sides.",
    items: [
      {
        title: "In the boardroom",
        text: "A background in applied mathematics: I understand how models learn, why they fail and where their limits are — and I explain it to boards in plain language.",
        points: [
          "Board and leadership briefings without the hype",
          "Business cases with an honest “don't do it” option",
          "Impact on roles and people, not only on processes",
          "An AI use policy and an initial AI Act risk classification",
        ],
        icon: "compass",
      },
      {
        title: "In the build",
        text: "Hands-on experience of delivering AI and machine-learning systems — from the first prototype to production.",
        points: [
          "A machine-learning product for airline retailing, built with a global technology partner",
          "In 2026: a multi-agent LLM application, a production web app and a scheduled AI agent (see below)",
          "Hands-on with RAG, agents and evaluation on today's foundation models",
          "Cost, latency and security built in from the first prototype",
        ],
        icon: "spark",
      },
    ],
  },

  aiPrinciples: {
    kicker: "How I approach AI",
    title: "Less hype,",
    accent: "more evidence.",
    items: [
      {
        title: "Start with the problem, not the model",
        text: "First the process and the metric that matters, then the technology. Sometimes the best answer is a simpler tool — or no AI at all.",
      },
      {
        title: "Evaluate before you scale",
        text: "No test set and quality criteria, no decision to roll out. Evaluation is built in from the first prototype, not added at the end.",
      },
      {
        title: "Know the cost of every answer",
        text: "Cost and latency are part of the architecture, not a surprise on the invoice: the right model for each task, caching, and monitoring of usage.",
      },
      {
        title: "Keep people in the loop",
        text: "AI should support the judgement of experienced people, not quietly replace it. Clear ownership, feedback and the ability to correct the system.",
      },
    ],
  },

  // Own AI projects from 2026 (master CV, section 4.11): proof for pillar 01.
  // Described technically, without project names or private details.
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

  steps: {
    kicker: "How I work",
    title: "Short phases, clear commitments",
    items: [
      {
        when: "Week 0",
        title: "Intro call",
        text: "30 minutes, free of charge. We look at where you are, what you need, and whether I'm the right person to help.",
      },
      {
        when: "Weeks 1–3",
        title: "Diagnosis",
        text: "A review of technology, team and processes. In writing: what we will do, the expected result, and how we will measure it.",
      },
      {
        when: "Weeks 4–12",
        title: "Delivery",
        text: "I work with your team, not next to it. Short cycles and regular reviews of the results with the board.",
      },
      {
        when: "At the end",
        title: "Handover",
        text: "Your team takes over: documentation, metrics and runbooks. I stay reachable whenever you need me.",
      },
    ],
  },

  models: {
    kicker: "Ways to work together",
    items: [
      { title: "Defined project", text: "Scope and outcome agreed up front." },
      { title: "Ongoing support", text: "A few days a month, e.g. as a fractional CTO." },
      { title: "Linked to results", text: "For cost optimisation: a fee linked to savings measured against an agreed baseline." },
      { title: "Interim", text: "A leadership role for a defined period, with the mandate and availability agreed up front." },
    ],
  },

  leadership: {
    kicker: "Behind pillar 02",
    title: "Leadership in practice:",
    accent: "people, structure, delivery.",
    lead: "Technology organisations slow down for two reasons: the structure stops fitting the size of the company, and delivery loses its rhythm. I have fixed both, from the inside.",
    items: [
      {
        title: "Organisation and people",
        text: "Building and leading engineering organisations — from a few teams to about 300 engineers in several countries.",
        points: [
          "An IT organisation built from an early-stage start-up to about 100 people in 2 years, with its product rolled out in 8 countries",
          "Team structure and architecture shaped together",
          "Leaders developed from within, with clear decision levels",
          "Candid feedback as everyday practice, not an annual event",
        ],
        icon: "compass",
      },
      {
        title: "Delivery",
        text: "Large programmes in banking, airline technology and energy — delivered with the method that fits, not the one in fashion.",
        points: [
          "Software delivery cycle time cut by half",
          "Scaled Agile rolled out in several organisations",
          "PMP®, PRINCE2® and Scrum, tailored to the company",
          "Portfolio governance the board can rely on",
        ],
        icon: "layers",
      },
    ],
  },

  orgPrinciples: {
    kicker: "How I build organisations",
    title: "Four principles,",
    accent: "one system.",
    items: [
      {
        title: "Design teams for flow",
        text: "Team structure sets the pace of delivery more than any methodology does.",
      },
      {
        title: "Manage the system, not the people",
        text: "A leader creates the conditions for good work instead of controlling every step.",
      },
      {
        title: "Candour builds trust",
        text: "Clear, honest feedback is a form of respect — for people and for results.",
      },
      {
        title: "Strategy is simple, execution is everything",
        text: "The direction fits on one page. What makes the difference is following through.",
      },
    ],
  },

  bookshelf: {
    kicker: "Bookshelf",
    title: "Books that shaped how I work",
    items: [
      {
        title: "Winning",
        author: "Jack Welch, Suzy Welch",
        text: "Candour, the right people in the right roles, and relentless execution.",
      },
      {
        title: "Management 3.0",
        author: "Jurgen Appelo",
        text: "Managing the system, not the people — and giving teams real ownership.",
      },
      {
        title: "Team Topologies",
        author: "Matthew Skelton, Manuel Pais",
        text: "Designing teams for fast flow, with structure and architecture shaped together.",
      },
      {
        title: "Quo vAIdis",
        author: "Andrzej Dragan",
        text: "How machines learn, what they can really do, and what it means for people.",
      },
      {
        title: "AI Engineering",
        author: "Chip Huyen",
        text: "Building production applications on foundation models — with evaluation first.",
      },
    ],
  },

  about: {
    kicker: "About",
    name: "Paweł Bajorek",
    role: "Founder, Pristis Management",
    text: [
      "For more than 20 years I have been building software and the teams that create it. I started as a software engineer and architect at a large software house, then led programmes in banking and at a global airline technology company. As Software Engineering Director at a global energy technology company, I led an organisation of about 300 engineers.",
      "My background in applied mathematics lets me understand AI from the inside — how neural networks learn, why they fail, and where their limits are. I combine that with hands-on knowledge of building production systems on foundation models: retrieval over company knowledge, agents, evaluation, fine-tuning, and keeping cost and latency under control. In airline technology, I worked with a global technology partner on a machine-learning product for airline retailing. Today I build my own AI systems as product owner and architect, directing AI coding agents — with evaluation, cost control and guardrails from the first day.",
      "My approach to leadership is simple. Get the right people in the right roles, be candid with them, and keep strategy clear enough that everyone can act on it. Then manage the system, not the people: give teams real ownership with clear limits on decisions, and design the organisation so that work flows fast — with team structure and architecture shaped together, and no team carrying more than it can handle.",
      "Project management is one of my core strengths: I am certified in PRINCE2 and Scrum, earned the PMP® in 2011, and I have rolled out Scaled Agile in several organisations. I don't defend any single method — I pick and tailor the one that fits the company.",
      "I am a mathematician (AGH University) and hold an MBA. I work personally with every client — no handing the project over to juniors, and no slide decks that change nothing.",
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
    linkedin: "LinkedIn profile",
  },

  faq: {
    kicker: "FAQ",
    title: "Frequently asked questions",
    items: [
      {
        q: "When does it make sense to get in touch?",
        a: "When you already have a technical team and face a concrete decision: whether to scale an AI pilot, how to regain control of a project, or how to fill a gap in technology leadership. I work with companies only (B2B), from startups to large organisations.",
      },
      {
        q: "How do we agree on the cost of working together?",
        a: "After the first call I propose a scope and a quote in writing, matched to your situation. Engagements have a defined scope and result, so you know up front what you get.",
      },
      {
        q: "Do you only advise, or do you help build AI systems?",
        a: "Both. I design the architecture, set the quality criteria and lead the build with your team. Who writes the code, who maintains the system and how it is handed over are agreed before we start.",
      },
      {
        q: "Which AI model should we use?",
        a: "It depends on the task and on your requirements for quality, cost, latency and data. I choose based on tests on your own cases, not on public rankings — and often different tasks get different models.",
      },
      {
        q: "What about data security in AI projects?",
        a: "It is the first topic in every project: choosing models and where data is processed, access rules, confidentiality and how the model provider may use the data. I help put in place the technical measures for GDPR and the EU AI Act and document the roles; the legal assessment is agreed with your lawyers.",
      },
      {
        q: "Do you work with clients outside Poland?",
        a: "Yes. I have spent most of my career in international, distributed teams. I work remotely and on site.",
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
