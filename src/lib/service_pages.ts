import { type ServiceId, serviceSlugs } from "@/lib/services";

export { servicePath } from "@/lib/services";

type ServicePage = {
  id: ServiceId;
  slug: string;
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

export const servicePages: readonly ServicePage[] = [
  {
    id: "multimedia",
    slug: serviceSlugs.multimedia,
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
    slug: serviceSlugs.software,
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
    slug: serviceSlugs.architecture,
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
    slug: serviceSlugs.audits,
    title: "Technical Audits & Code Reviews | Wojciech Bajer",
    description:
      "Find out why releases keep slipping. I review code and delivery practices, explain the risks and help your team prioritize fixes.",
    heading: "Technical audits and code reviews",
    introduction:
      "When releases keep slipping or a bug keeps coming back, I review the code and the release process to help you decide what to fix first.",
    fit: "An audit can focus on one feature, a codebase or the path from a change request to a release. We agree on the question and what falls outside the review.",
    scopeTitle: "What I check in an audit.",
    scope: [
      "I trace a recent change or incident through the relevant code, tests and release steps. I ask the people involved where work stalled and check their explanations against the evidence.",
      "For each finding I record what I saw, who it could affect and how to check the proposed fix. I flag the questions I couldn’t answer with the information available.",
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
    slug: serviceSlugs.fractional,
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
    slug: serviceSlugs.ai,
    title: "LLM Integration & Evaluation | Wojciech Bajer",
    description:
      "Test an AI prototype against real tasks. I build integrations and repeatable checks for answer quality, failure cases and running costs.",
    heading: "AI and LLM integration",
    introduction:
      "I test how an AI prototype handles real requests, including questions it should pass to a person. Then I help your team integrate it into the product.",
    fit: "A useful test includes cases where the model has too little information to answer. We agree when it should ask for more detail, stop or hand the task to a person.",
    scopeTitle: "How I test an AI feature.",
    scope: [
      "We collect representative requests, expected answers and examples of mistakes that matter to your users. I trace failures through the model, the available data and the surrounding application.",
      "I can build the integration or agent workflow and set up checks your team can repeat after changing a prompt, model or data source. We compare answer quality, response time and cost on the same tasks.",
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

export const findServicePage = (slug: string) =>
  servicePages.find((page) => page.slug === slug);

export const servicePageById = (id: ServiceId) =>
  servicePages.find((page) => page.id === id)!;
