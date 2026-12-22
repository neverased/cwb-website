import type { ServiceId } from "./services";

export const selectedNotes = [
  {
    slug: "playwright-release-decisions",
    service: "qa",
    question: "Can your team rely on its release checks?",
  },
  {
    slug: "checking-ai-citations",
    service: "ai",
    question: "How do you check the evidence behind an answer?",
  },
  {
    slug: "agency-handover",
    service: "audits",
    question: "Taking over a system from another team?",
  },
] as const satisfies readonly {
  slug: string;
  service: ServiceId;
  question: string;
}[];

export const notesWithServices = [
  ...selectedNotes,
  {
    slug: "green-pipeline-wrong-release",
    service: "devops",
    question: "Can you trace a change to the version customers use?",
  },
  {
    slug: "measuring-rag-quality",
    service: "ai",
    question: "Which AI failures should stop a release?",
  },
  {
    slug: "fractional-technical-lead",
    service: "fractional",
    question: "Need someone to own recurring technical decisions?",
  },
] as const;

export const selectedNote = (slug: string) =>
  notesWithServices.find((note) => note.slug === slug);

export function curateNotes<T extends { slug: string }>(published: T[]) {
  return selectedNotes.flatMap(({ slug }) =>
    published.filter((post) => post.slug === slug),
  );
}
