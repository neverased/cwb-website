import type { ServiceId } from "./services";

type Example = {
  slug: string;
  title: string;
  context: string;
  risk: string;
  priority?: string;
  nextStep: string;
  link: string;
};

export const workExamples: Record<ServiceId, Example> = {
  audits: {
    slug: "risk-register",
    title: "Risk register",
    context: "Checkout times out after the customer pays.",
    risk: "A second attempt could charge the customer twice.",
    priority: "High. Fix before the next release.",
    nextStep: "Check the first payment’s status before allowing a retry.",
    link: "See what a technical audit covers",
  },
  architecture: {
    slug: "architecture-map",
    title: "Architecture map",
    context: "Orders and invoices share a data table.",
    risk: "A change to the order status could stop invoices from going out.",
    nextStep:
      "Have both teams agree who owns each field before separating the workflows.",
    link: "See how I review software architecture",
  },
  software: {
    slug: "integration-plan",
    title: "Integration plan",
    context: "Support staff copy orders into a second system.",
    risk: "A missed update leaves two versions of an order.",
    nextStep: "Sync the order status and flag records that need review.",
    link: "Explore software engineering",
  },
  multimedia: {
    slug: "showroom-checklist",
    title: "Showroom checklist",
    context: "Three showroom screens play the same film.",
    risk: "The screens drift out of sync at the first transition.",
    nextStep:
      "Run the final files on all three displays before rehearsal. Check the first transition and the loop.",
    link: "Explore multimedia consulting",
  },
  ai: {
    slug: "evaluation-plan",
    title: "Evaluation plan",
    context:
      "A customer asks if they can return a sale item. The policy doesn’t say.",
    risk: "The assistant promises a refund without checking.",
    nextStep:
      "Add this question to the test set. The assistant should pass it to a person without promising a refund.",
    link: "Explore AI and LLM integration",
  },
  fractional: {
    slug: "decision-log",
    title: "Decision log",
    context: "Should the team build a reporting tool or buy one?",
    risk: "A custom build could delay the next product release.",
    nextStep:
      "Compare costs and missing features. Revisit the decision when the team has tried the existing tools.",
    link: "Explore fractional CTO support",
  },
};
