export const services = [
  {
    id: "multimedia",
    contactLabel: "Discuss a multimedia project",
    label: "Multimedia systems",
    intro:
      "Plan the workflow and check what visitors will see and hear on launch day.",
    deliverables: [
      "workflow map",
      "production supervision",
      "quality control",
      "screen and playback checks",
    ],
  },
  {
    id: "software",
    contactLabel: "Discuss a software project",
    label: "Software engineering",
    intro:
      "Build an interface, an internal tool or an integration your team can maintain.",
    deliverables: [
      "frontend systems",
      "internal tooling",
      "system integrations",
      "developer workflow cleanup",
    ],
  },
  {
    id: "architecture",
    contactLabel: "Discuss an architecture review",
    label: "Architecture reviews",
    intro: "See how a change will affect the rest of your system.",
    deliverables: [
      "architecture map",
      "dependency review",
      "comparison of options",
      "decision notes",
    ],
  },
  {
    id: "audits",
    contactLabel: "Discuss a technical audit",
    label: "Technical audits",
    intro:
      "I review your code and release process to help you decide what to fix first.",
    deliverables: [
      "risk register",
      "release review",
      "prioritized fixes",
      "recommended next steps",
    ],
  },
  {
    id: "fractional",
    contactLabel: "Discuss technical leadership",
    label: "Fractional CTO",
    intro: "Get ongoing help with technical priorities, hiring and delivery.",
    deliverables: [
      "technical strategy",
      "delivery oversight",
      "hiring support",
      "decision log",
    ],
  },
  {
    id: "ai",
    contactLabel: "Discuss an AI feature",
    label: "AI and LLM integration",
    intro:
      "Test how your prototype handles real requests before customers rely on it.",
    deliverables: [
      "LLM integrations",
      "agent workflows",
      "repeatable quality checks",
      "model comparison",
    ],
  },
] as const;

export const processFlow = [
  {
    step: "01",
    title: "Define the question",
    summary: "Which decision is on hold? What would help you make it?",
    detail:
      "Tell me which decision is on hold. We agree what to check, where to look and who can fill in the gaps.",
    output: "A review brief",
  },
  {
    step: "02",
    title: "Map the system",
    summary: "I trace the dependencies and identify risks.",
    detail:
      "I follow the workflow across the systems it touches and discuss the risks with the people who run them.",
    output: "An architecture map",
  },
  {
    step: "03",
    title: "Agree on the changes",
    summary: "We decide what to fix, what to build and what can wait.",
    detail:
      "We rank the risks, pick the first changes and decide how to tell if they work. I can help implement them.",
    output: "A prioritized action plan",
  },
  {
    step: "04",
    title: "Hand over the work",
    summary: "I walk your team through the findings and what to check next.",
    detail:
      "We walk through the findings together. I document what changed, what remains open and who will follow up.",
    output: "Review notes and next steps",
  },
] as const;

export const noteQueue = [
  {
    service: "architecture",
    title: "What could break when we scale?",
  },
  {
    service: "multimedia",
    title: "How do we check every screen before launch?",
  },
  {
    service: "audits",
    title: "Why do releases keep slipping?",
  },
] as const;

export const credibilitySignal = {
  kicker: "Verified credibility",
  title: "RZETELNA Firma member",
  titleAccent: "RZETELNA",
  titleSuffix: "Firma member",
  description:
    "I participate in the program. Review the company profile and my credibility certificate.",
  actionLabel: "View certificate",
  displayUrl: "rzetelnafirma.pl/D72SOALK4C2PIGNR",
  href: "https://www.rzetelnafirma.pl/D72SOALK4C2PIGNR",
} as const;

export const selectedCollaborations = [
  {
    name: "Dolby",
    tag: "selected work",
    role: "QA Lead · past collaboration",
    src: "/partners/logo_Dolby.svg",
    width: 975,
    height: 247,
    surface: "dark",
  },
  {
    name: "Polestar",
    tag: "selected work",
    role: "DevOps",
    src: "/partners/Polestar_Logo.svg",
    width: 1000,
    height: 221,
    surface: "light",
  },
  {
    name: "Volvo",
    tag: "selected work",
    role: "DevOps",
    src: "/partners/volvo-seeklogo.svg",
    width: 949,
    height: 74,
    surface: "light",
  },
  {
    name: "DHL",
    tag: "selected work",
    role: "Web Developer / Freelance",
    src: "/partners/logo_DHL.svg",
    width: 964,
    height: 358,
    surface: "yellow",
  },
  {
    name: "Leroy Merlin",
    tag: "selected work",
    role: "Web Developer / Freelance",
    src: "/partners/logo_leroy_merlin.svg",
    width: 2500,
    height: 2500,
    surface: "light",
  },
  {
    name: "Budimex",
    tag: "selected work",
    role: "Web Developer / Freelance",
    src: "/partners/logo_budimex.png",
    width: 400,
    height: 400,
    surface: "dark",
  },
  {
    name: "TDJ",
    tag: "selected work",
    role: "Web Developer / Freelance",
    src: "/partners/logo_TDJ.svg",
    width: 57,
    height: 52,
    surface: "dark",
  },
  {
    name: "Lexense",
    tag: "selected work",
    role: "Co-founder / CTO",
    src: "/partners/logo_Lexense.png",
    width: 218,
    height: 218,
    surface: "dark",
  },
  {
    name: "PTTK",
    tag: "selected work",
    role: "Webmaster / Freelance",
    src: "/partners/logo_PTTK.png",
    width: 723,
    height: 723,
    surface: "light",
  },
  {
    name: "Efectivo",
    tag: "selected work",
    src: "/partners/logo_Efectivo.svg",
    width: 108,
    height: 24,
    surface: "light",
    href: "https://efectivo.pro/",
    role: "QA Lead · current",
  },
  {
    name: "KO COACH",
    tag: "selected work",
    src: "/partners/logo_KO_COACH.png",
    width: 513,
    height: 59,
    surface: "dark",
    href: "https://kocoach.tech/",
    role: "QA · past collaboration",
  },
] as const;
