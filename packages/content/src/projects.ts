export type ProjectStatus = "shipped" | "in-progress" | "concept";

export interface Project {
  slug: string;
  title: string;
  /** One line. Shown under the title. */
  summary: string;
  description?: string;
  role?: string;
  year?: string;
  stack: string[];
  /** Only set when known. "shipped" is the default and shows no label. */
  status?: ProjectStatus;
  /** GitHub "owner/name". Live stats are pulled for it at build time. */
  repo?: string;
  live?: string;
  /** Path under apps/web/public, e.g. "/projects/trashtrek.webp". */
  image?: string;
  featured?: boolean;
  /** Facts still to verify. Shown as a note in dev only, never in production. */
  confirm?: string[];
}

// Curated list. Only facts from the handoff note are filled in; anything unknown is
// left undefined and listed under `confirm` instead of being guessed.
export const projects: Project[] = [
  {
    slug: "trashtrek",
    title: "TrashTrek",
    summary: "Full-stack web app with a Next.js frontend and an Express + TypeScript API.",
    stack: ["Next.js", "Express", "TypeScript", "Prisma"],
    featured: true,
    confirm: ["role", "year", "repo link", "demo link", "team", "impact"],
  },
  {
    slug: "icast",
    title: "ICAST",
    summary: "Team project I worked on as a collaborator.",
    role: "Collaborator",
    stack: [],
    featured: true,
    confirm: ["summary", "stack", "year", "repo link", "demo link"],
  },
  {
    slug: "toda-max",
    title: "TODA MAX",
    summary: "Chatbot concept that helps with local tricycle transport.",
    stack: [],
    status: "concept",
    confirm: ["features", "stack", "year", "whether it was deployed", "screenshots"],
  },
  {
    slug: "cras-homes",
    title: "CRAS Homes",
    summary: "Real-estate project: taking a domain problem and turning it into a working product.",
    stack: [],
    confirm: ["exact name", "role", "stack", "status", "links"],
  },
];
