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
  qa: {
    slug: "test-automation-health",
    title: "Test automation health report",
    context:
      "The checkout test passes on retry. Parallel runs share one customer account.",
    risk: "Retries hide a conflict between orders and make a real checkout failure harder to spot.",
    priority:
      "Hold the release until an isolated checkout succeeds and the order is verified.",
    nextStep:
      "Give each worker a separate account. Repeat the parallel run with retries off and inspect the trace of any failure.",
    link: "Explore QA automation",
  },
  devops: {
    slug: "release-readiness",
    title: "Release readiness checklist",
    context:
      "The pipeline passed, but one server still reports the previous build.",
    risk: "Customers may see different versions during the same session.",
    nextStep:
      "Pause the rollout. Match each running version to the approved build, check errors and verify the rollback path before resuming.",
    link: "Explore DevOps and CI/CD",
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
    nextStep:
      "Sync each status change automatically. Send unmatched orders to a review queue and verify that retries never duplicate an order.",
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
      "“Can I return a sale item?” Section 2 says “Sale items may be returned within 14 days.”",
    risk: "The assistant gives the same answer when section 2 is missing.",
    nextStep:
      "Expect “Yes, within 14 days (section 2).” Remove the clause and retest. Expect “The policy doesn’t say. Please ask support.”",
    link: "Explore AI engineering and evaluation",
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
