export const services = [
  {
    id: "audits",
    contactLabel: "Discuss a technical audit",
    label: "Technology & process audits",
    intro:
      "Find out what depends on your suppliers, what could fail and what to fix first.",
    deliverables: [
      "risk register",
      "dependency map",
      "prioritized fixes",
      "recommended next steps",
    ],
  },
  {
    id: "qa",
    contactLabel: "Discuss test automation",
    label: "QA automation",
    intro:
      "Find out which failed tests should stop a release and fix unreliable checks.",
    deliverables: [
      "risk-based test strategy",
      "automated regression suite",
      "release criteria",
      "test maintenance guide",
    ],
  },
  {
    id: "devops",
    contactLabel: "Discuss your pipeline",
    label: "DevOps & CI/CD",
    intro:
      "Trace a change from code to production and know when to roll it back.",
    deliverables: [
      "deployment pipeline",
      "release dashboard",
      "actionable alerts",
      "rollback instructions",
    ],
  },
  {
    id: "ai",
    contactLabel: "Discuss an AI feature",
    label: "AI engineering & evaluation",
    intro: "Build an AI workflow and check its answers against your documents.",
    deliverables: [
      "LLM integrations",
      "agent workflows",
      "repeatable quality checks",
      "model comparison",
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
    summary: "We decide what to tackle first and who will do the work.",
    detail:
      "We rank the risks and agree on acceptance criteria. I can implement the first changes or guide your team through them.",
    output: "A prioritized action plan",
  },
  {
    step: "04",
    title: "Hand over the work",
    summary: "Your team runs the checks and knows what to do if they fail.",
    detail:
      "We verify the result together. I leave your team with repeatable checks, documented decisions and an owner for each open issue.",
    output: "Review notes and next steps",
  },
] as const;

export const noteQueue = [
  {
    service: "architecture",
    title: "What could break when we scale?",
  },
  {
    service: "qa",
    title: "Which test failures should block a release?",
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
    role: "QA Lead · Hardware and software interoperability",
    src: "/partners/logo_Dolby.svg",
    width: 975,
    height: 247,
    surface: "dark",
  },
  {
    name: "Polestar",
    role: "DevOps Engineer · CI/CD and infrastructure",
    src: "/partners/Polestar_Logo.svg",
    width: 1000,
    height: 221,
    surface: "light",
  },
  {
    name: "Volvo Cars",
    role: "DevOps Engineer · Platform engineering",
    src: "/partners/volvo-seeklogo.svg",
    width: 949,
    height: 74,
    surface: "light",
  },
] as const;

export const projects = [
  {
    name: "efectivo",
    logo: {
      src: "/partners/logo_Efectivo.svg",
      width: 108,
      height: 24,
      surface: "light",
    },
    role: "QA Team Lead",
    headline: "Regression effort fell from 3 person-days to 1.",
    summary:
      "My team improved pre-release checks across integration, contract and end-to-end tests. We brought quarantined tests down to near zero by stabilising selectors, test data and environments.",
    detail:
      "I built the Playwright and TypeScript framework and integrated it with GitHub Actions. I managed and mentored the QA team, coordinated client acceptance tests and decided when to hold a release.",
    service: "qa",
    link: "Explore QA automation",
  },
  {
    name: "Lexense",
    logo: {
      src: "/partners/logo_Lexense.png",
      width: 218,
      height: 218,
      surface: "dark",
    },
    role: "Co-founder & CTO",
    headline: "A legal AI product from idea to production",
    summary:
      "I built the Flutter app for iOS and Android and the services behind it. To check whether answers were supported by the documents, I added citation checks and automated evaluations.",
    detail:
      "Scanned files went through OCR, hybrid search and reranking. I checked quoted passages against the original text and tracked retrieval accuracy, evidence coverage, response quality, latency and cost.",
    service: "ai",
    link: "Explore AI evaluation",
  },
  {
    name: "Human Group",
    logo: {
      src: "/partners/logo_Human_Group.svg",
      width: 197,
      height: 87,
      surface: "light",
    },
    role: "Technical Lead",
    headline: "One audit across mobile, e-commerce and CRM",
    summary:
      "My role covers the technology and processes behind the business, from the mobile app and online store to the workflows that connect them.",
    detail:
      "I trace dependencies across hosting, domains and cloud functions, review where manual work creates operational risks and identify tasks suitable for automation with AI agents.",
    service: "audits",
    link: "Explore technical audits",
  },
] as const;

type ServiceId = (typeof services)[number]["id"];

type ServiceIntent = {
  id: "review" | "releases" | "build" | "direction";
  label: string;
  description: string;
  serviceIds: readonly ServiceId[];
};

export const serviceIntents: readonly ServiceIntent[] = [
  {
    id: "review",
    description:
      "Check risks before changing a supplier, taking over a system or changing its architecture.",
    label: "Review my systems",
    serviceIds: ["audits", "architecture"],
  },
  {
    id: "releases",
    description:
      "Start with QA if your team distrusts the tests. Choose DevOps if you can’t tell which version went live or how it’s behaving.",
    label: "Improve my releases",
    serviceIds: ["qa", "devops"],
  },
  {
    id: "build",
    description:
      "Build and evaluate an AI workflow, connect existing systems or commission a specialist integration.",
    label: "Build a product",
    serviceIds: ["ai", "software", "multimedia"],
  },
  {
    id: "direction",
    description:
      "Bring a technical lead into recurring decisions about the product and team.",
    label: "Get technical direction",
    serviceIds: ["fractional"],
  },
];

export type ExplorerChoice = {
  id: string;
  label: string;
  summary: string;
  serviceIds: readonly ServiceId[];
};

export const primaryChoices: readonly ExplorerChoice[] = [
  {
    id: "review",
    label: "Review my systems",
    summary: "Technology & process audits",
    serviceIds: ["audits"],
  },
  {
    id: "releases",
    label: "Improve my releases",
    summary: "QA automation and CI/CD",
    serviceIds: ["qa", "devops"],
  },
  {
    id: "build",
    label: "Check my AI product",
    summary: "AI engineering & evaluation",
    serviceIds: ["ai"],
  },
];

export const primaryServiceIds = primaryChoices.flatMap(
  (choice) => choice.serviceIds,
);
export const portfolioServiceIds: readonly ServiceId[] = [
  ...primaryServiceIds,
  "architecture",
  "software",
  "fractional",
  "multimedia",
];

type ServiceDetail = {
  id: ServiceId;
  title: string;
  description: string;
  heading: string;
  introduction: string;
  fit: string;
  scopeTitle: string;
  scope: readonly string[];
  preparation: string;
  questions: readonly { question: string; answer: string }[];
  relatedServiceIds: readonly ServiceId[];
};

export const serviceDetails: readonly ServiceDetail[] = [
  {
    id: "qa",
    title: "QA Automation & Test Architecture | Wojciech Bajer",
    description:
      "Build reliable Playwright tests, resolve flaky failures and decide which checks should block a release. I can also lead your QA team part-time.",
    heading: "QA automation and test architecture",
    introduction:
      "If a failed test usually leads to a rerun, it’s hard to spot a real defect. I help your team decide when to stop a release and when it’s safe to continue.",
    fit: "We can start with an unreliable suite or a manual regression checklist. I ask which customer journeys matter most and how you decide to ship today.",
    scopeTitle: "Which failures should block a release?",
    scope: [
      "I trace recent failures back to product behaviour, test data, selectors or environment setup. We agree who investigates each failure and what a quarantined test must demonstrate before it can return. We check that critical journeys still run while tracking unexplained failures and regression effort.",
      "I build checks at the integration, contract and end-to-end levels. We can run Playwright and TypeScript smoke tests on pull requests in GitHub Actions and schedule broader browser coverage separately.",
      "At efectivo, my team cut pre-release regression effort from 3 person-days to 1. As QA Team Lead, I mentored engineers, coordinated client acceptance tests and made release decisions based on the remaining risks.",
    ],
    preparation:
      "Bring a recent failure report with private data removed, your regression checklist and the date of the next release.",
    questions: [
      {
        question: "How will we know the suite is improving?",
        answer:
          "We compare the effort per regression cycle, unexplained failures and tests in quarantine against the starting point. We also check that the critical journeys still run.",
      },
      {
        question: "Can you lead QA while we grow the team?",
        answer:
          "Yes. As a fractional QA Lead I can set the strategy, mentor engineers, support hiring and coordinate user acceptance testing with clients.",
      },
    ],
    relatedServiceIds: ["devops", "audits", "fractional"],
  },
  {
    id: "devops",
    title: "DevOps, CI/CD & Observability | Wojciech Bajer",
    description:
      "Trace software releases from commit to production. I build deployment pipelines, connect monitoring and rehearse rollback with your team.",
    heading: "DevOps, CI/CD and observability",
    introduction:
      "A build passed, but customers still see the old version. I help your team trace what actually went live and spot problems before the next rollout.",
    fit: "This works well if deployments rely on manual steps, environments drift apart or nobody knows which alert matters during a release.",
    scopeTitle: "How do you verify a deployment?",
    scope: [
      "I follow one change from the commit through the build and deployment to the version running in the target environment. We identify manual steps and agree which checks should stop the rollout.",
      "I automate the path and connect release markers to logs and metrics. For handover, a team member identifies the running version, checks its health and rolls it back in a test environment using the written instructions.",
      "My work at Polestar and Volvo Cars included Docker, Kubernetes and delivery pipelines. Depending on your stack, I can work with GitHub Actions, Azure DevOps, Grafana or Datadog.",
    ],
    preparation:
      "Bring a diagram or walkthrough of the deployment path and a redacted log from a recent release. Describe who responds to a failed deployment.",
    questions: [
      {
        question: "Do we need Kubernetes?",
        answer:
          "No. We start with the platform you run today and compare the operational cost of any change with the problem it solves.",
      },
      {
        question: "What can my team check after handover?",
        answer:
          "An engineer should be able to identify the running build, inspect its health and follow the recovery instructions without relying on whoever wrote the pipeline.",
      },
    ],
    relatedServiceIds: ["qa", "architecture", "audits"],
  },
  {
    id: "multimedia",
    title: "Multimedia Consulting for Launches & Showrooms",
    description:
      "I help studios and agencies plan media delivery, coordinate production and check how content works on the screens and systems that will run it.",
    heading: "Multimedia systems consulting",
    introduction:
      "I help production teams check what visitors will see and hear before the showroom opens or the event goes live.",
    fit: "When several suppliers work on the same experience, a file can pass review on a laptop and still fail on the day.",
    scopeTitle: "What I check before a launch.",
    scope: [
      "I follow the files from the production brief to the screens and playback devices. We agree who supplies each asset, which formats the equipment supports and when we can test the whole setup.",
      "I can coordinate production and run quality checks with your team. We use the rehearsal to catch problems with timing, playback and interaction while there’s still time to fix them.",
    ],
    preparation:
      "Send the brief, launch date and a list of the screens or players. Share a sample file if you have one. Tell me when the team can get access to the equipment.",
    questions: [
      {
        question: "Can you join an existing production?",
        answer:
          "Yes. I start with the materials you already have and the work each supplier has agreed to do. Then we decide which gaps need attention before rehearsal.",
      },
      {
        question: "What happens when media and software overlap?",
        answer:
          "I check how the software loads, triggers and updates the content. If playback fails, we can test the file, the player and the application separately to narrow down the cause.",
      },
    ],
    relatedServiceIds: ["software", "architecture"],
  },
  {
    id: "software",
    title: "Software Engineering & Integrations | Wojciech Bajer",
    description:
      "I build product interfaces, internal tools and integrations. Bring the workflow that slows your team down and the systems it needs to connect.",
    heading: "Software engineering and integrations",
    introduction:
      "Show me the work your team still does by hand. I build interfaces, internal tools and integrations around that workflow.",
    fit: "A useful starting point is a task that makes people copy data between systems, repeat a check or work around a missing feature.",
    scopeTitle: "What I build and test.",
    scope: [
      "I walk through the task with the people who do it and check the existing code. We choose a change small enough to test in the product and agree what has to keep working.",
      "For an integration, we decide which system owns each record and how to handle missing or repeated updates. I implement the change and show your team how to check it.",
    ],
    preparation:
      "Bring a walkthrough of the task, an example of the input and the result you expect. Existing designs, API documentation and a description of your stack help me estimate the work.",
    questions: [
      {
        question: "Do you work with an existing codebase?",
        answer:
          "Yes. I start with the parts that the change touches, including the tests and the release process. I can also work on one part of a larger project with your agency.",
      },
      {
        question: "Should we start with development or a review?",
        answer:
          "If we can describe the change and how to test it, we can start there. If the team disagrees about why a feature keeps breaking, I’d first review the affected code and dependencies.",
      },
    ],
    relatedServiceIds: ["ai", "architecture", "audits"],
  },
  {
    id: "architecture",
    title: "Software Architecture Reviews | Wojciech Bajer",
    description:
      "Before a major change, see which dependencies matter. I map the relevant parts of your system and compare the costs and risks of each option.",
    heading: "Software architecture reviews",
    introduction:
      "Before you split a service or change a shared database, I trace which parts of the product depend on it and who needs to be involved.",
    fit: "An architecture review helps when the team has a specific change in mind. If you’re still trying to find the cause of repeated delays, a technical audit may be a better starting point.",
    scopeTitle: "Which systems will the change affect?",
    scope: [
      "I follow the relevant data through your code and diagrams. I check with the team where responsibilities overlap and which assumptions still need a test.",
      "We compare the cost and risks of keeping the current design, changing one part or separating the work into stages. I map the dependencies and record which decisions have to come first.",
    ],
    preparation:
      "Describe the change you’re considering and one recent change that was harder than expected. Send any diagrams you already use. It’s useful to see where they differ from the code.",
    questions: [
      {
        question: "Does an architecture review mean a rewrite?",
        answer:
          "No. Sometimes it’s enough to clarify who owns a shared table or change how two components communicate. I’ll explain which risks a larger change would address and what it would cost to leave things as they are.",
      },
      {
        question: "How is this different from a technical audit?",
        answer:
          "Here we compare design options for one decision. An audit can cover a wider problem across code, ownership and the way the team releases software.",
      },
    ],
    relatedServiceIds: ["audits", "software"],
  },
  {
    id: "audits",
    title: "Technology & Process Audits | Wojciech Bajer",
    description:
      "Review systems, suppliers and workflows before a handover. Get a dependency map, a risk register and a prioritized plan your team can act on.",
    heading: "Technology and process audits",
    introduction:
      "Before you change agencies or take over a system, I check what could break, who controls each dependency and what your team needs to do first.",
    fit: "An audit can focus on one feature, a codebase or the path from a change request to a release. We agree on the question and what falls outside the review.",
    scopeTitle: "What I check in an audit.",
    scope: [
      "At Human Group, my remit as Technical Lead covers mobile, e-commerce and CRM workflows. A review can also cover hosting, domain ownership, cloud functions and opportunities to automate manual steps.",
      "I trace a recent change or incident through the relevant code, tests and release steps. I ask the people involved where work stalled and check their explanations against the evidence.",
      "For each finding I record what I saw, who it could affect and how to check the proposed fix. We rank the risks and assign an owner to each next step. I flag questions that still need evidence.",
    ],
    preparation:
      "Start with one incident, a delayed release or a decision you’re struggling to make. A short timeline and the relevant code or documentation help me narrow the review.",
    questions: [
      {
        question: "Can the review focus on a single feature?",
        answer:
          "Yes. We identify the feature, the failure you’re concerned about and the dependencies worth checking. The report names the parts I reviewed so you know where the findings apply.",
      },
      {
        question: "Can you help implement the recommendations?",
        answer:
          "Yes. Your team can take the prioritized fixes and work through them independently. If you want help implementing a change, we can agree on that work after the review.",
      },
    ],
    relatedServiceIds: ["architecture", "fractional"],
  },
  {
    id: "fractional",
    title: "Fractional CTO for Product Teams | Wojciech Bajer",
    description:
      "Get ongoing help with architecture, hiring and delivery priorities. I work with founders and teams that need technical leadership on a part-time basis.",
    heading: "Fractional CTO for product teams",
    introduction:
      "I work with founders and product teams who need a technical lead for recurring decisions about architecture, hiring and delivery.",
    fit: "This works well when the team needs someone to stay involved as priorities change, but a full-time CTO would be an early hire.",
    scopeTitle: "Which decisions will I own?",
    scope: [
      "We agree which decisions I can make, which ones stay with you and how often we’ll review progress. That may include assessing a technical proposal, setting release priorities or helping you decide whom to hire.",
      "I keep a record of what we decided and why. When the team learns something new, we can revisit the assumption behind a decision and check how it affects the roadmap.",
    ],
    preparation:
      "Tell me who makes technical decisions today. Bring the roadmap and a recent decision that took too long, or one you expect to face again.",
    questions: [
      {
        question: "How does this differ from a one-off consultation?",
        answer:
          "A consultation can settle one question. As a fractional CTO, I stay involved after the decision, follow the work and help the team adjust when the facts change.",
      },
      {
        question: "Does this include hands-on engineering?",
        answer:
          "It can. We agree which implementation tasks I’ll take on and how much time to reserve for technical leadership.",
      },
    ],
    relatedServiceIds: ["audits", "architecture"],
  },
  {
    id: "ai",
    title: "AI Engineering & RAG Evaluation | Wojciech Bajer",
    description:
      "Test an AI prototype against real tasks. I build integrations and repeatable checks for answer quality, failure cases and running costs.",
    heading: "AI engineering and evaluation",
    introduction:
      "I test how an AI prototype handles real requests, including questions it should pass to a person. Then I help your team integrate it into the product.",
    fit: "A useful test includes cases where the model has too little information to answer. We agree when it should ask for more detail, stop or hand the task to a person.",
    scopeTitle: "How I test an AI feature.",
    scope: [
      "For the returns example, the check passes only if the answer cites the right clause and declines to decide when the clause is missing. A correct guess without a source fails.",
      "We agree on representative questions, the passages needed to answer them and an acceptable response for each. I measure how often search finds the required passage and what share of factual claims the retrieved text supports.",
      "I test each change against the same questions. We compare answer quality and unnecessary refusals alongside the time and cost per request. Your team can repeat those checks after changing the model, prompt or documents.",
      "At Lexense I built a legal AI product from document ingestion to the Flutter app. The retrieval pipeline combined OCR, hybrid search and reranking. I added checks that compared citations with the source text.",
    ],
    preparation:
      "Bring a few real questions with sensitive details removed. Include an answer you’d accept, a difficult case and an example where the system should ask for help. Share any limits on cost or response time.",
    questions: [
      {
        question: "Can you review an existing AI prototype?",
        answer:
          "Yes. We start with the requests it already handles well and those it gets wrong. I check which failures come from missing context, the integration or the model itself.",
      },
      {
        question: "Do we need a particular model or vendor?",
        answer:
          "No. I can compare the options on your test cases and show how the choice affects cost, response time and the answers customers receive.",
      },
    ],
    relatedServiceIds: ["software", "architecture"],
  },
];
