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
  /** Path under apps/web/public, e.g. "/projects/trashtrek.webp". Also the video's poster frame. */
  image?: string;
  /** Button text for `live`; defaults to "Live site ↗". */
  liveLabel?: string;
  /** What I personally built or fixed, one short line each. Shown as "What I did". */
  highlights?: string[];
  /** Short muted teaser under apps/web/public (keep it small: ~5–10 MB). Plays while the card is on screen. */
  video?: string;
  featured?: boolean;
  /** Facts still to verify. Shown as a note in dev only, never in production. */
  confirm?: string[];
}

// Curated list. Only facts from the handoff note are filled in; anything unknown is
// left undefined and listed under `confirm` instead of being guessed.
export const projects: Project[] = [
  {
    slug: "cdg-website",
    title: "CDG Website",
    summary: "Website for the Centralian Developer Group, CPU's student developer community.",
    role: "Frontend developer",
    year: "2026",
    highlights: [
      "Built the animated homepage hero: floating geometric shapes, scroll effects with GSAP, and auto-scrolling photo columns",
      "Built homepage sections: Learn, Connect & Grow, vision and mission, officers carousel, partners and testimonials",
      "Laid out the header, footer, events and contact pages",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "shadcn/ui"],
    repo: "wends05/cdg-website",
    live: "https://cdg-website-mu.vercel.app/",
    image: "/projects/cdg-website.webp",
    featured: true,
  },
  {
    slug: "psse-website",
    title: "PSSE Website",
    summary: "Website for CPU's BS Software Engineering program and its student society: academics, events, roster and a merch store.",
    role: "Full-stack developer",
    year: "2026",
    highlights: [
      "Built merch pre-orders end to end: the public catalog and cart, and admin tools to manage orders",
      "Built merchandise inventory management with image uploads to Cloudflare R2",
      "Fixed role-based access on the admin inventory pages",
    ],
    stack: ["TanStack Start", "React", "TypeScript", "Prisma", "PostgreSQL", "Cloudflare R2"],
    // Source repo (psse-dojo/psse-website) is private, so only the live site is linked.
    live: "https://www.cpu-se.org/",
    image: "/projects/psse.webp",
    featured: true,
  },
  {
    slug: "trashtrek",
    title: "TrashTrek",
    summary: "Endless-runner sorting game: collect trash on the run and sort it into the right bin to keep your energy up.",
    description:
      "Made by team GG.exe for GameOn 2025 and published on the GameOn Portal for Windows. Three trash types to sort " +
      "on the fly, a shop for upgrades and skins, difficulty that ramps up the further you go, and online leaderboards.",
    role: "Game artist & developer",
    year: "2025",
    highlights: [
      "Pitched the core idea: an endless runner where you throw trash into bins, inspired by the style of Zombie Tsunami",
      "Built the runner's animation state machine",
      "Drew and designed the student player skin",
      "Drew the 2D trash sprites",
    ],
    stack: ["Godot 4.4", "GDScript", "FastAPI", "MongoDB"],
    repo: "dreyyiizz/TrashTrek",
    live: "https://gameonportal.ph/game/trashtrek",
    liveLabel: "Play on GameOn ↗",
    image: "/projects/trashtrek-poster.webp",
    video: "/projects/trashtrek-teaser.mp4",
    featured: true,
  },
  {
    slug: "toda-max",
    title: "TODA MAX",
    summary:
      "Health platform for tricycle drivers' associations (TODA) in Pototan, Iloilo, with a mobile app for ordering medication and an AI health chat.",
    role: "Full-stack developer",
    year: "2026",
    highlights: [
      "Built medication ordering end to end, from the React Native app to the Node.js backend: checkout, delivery details, stock checks, confirmation and order history",
      "Built REST APIs and Prisma/Supabase services for orders, patient workflows and registration codes",
      "Built and tested the AI health-chat integration",
    ],
    stack: ["React Native", "Node.js", "Prisma", "Supabase", "REST APIs"],
    live: "https://www.toda-max.com/",
    image: "/projects/toda-max.webp",
  },
  {
    slug: "cras-homes",
    title: "CRAS Homes",
    summary: "Real-estate site for Cabansagan Realty and Appraisal Services: browse homes and lots for sale or rent, then inquire.",
    role: "Lead full-stack developer, Scrum Master",
    year: "2025",
    highlights: [
      "Led a team of 4 developers using Agile Scrum",
      "Designed the database and set up CI/CD with GitHub Actions",
      "Built the interface with shadcn/ui and Tailwind CSS, tested with Jest, Cypress and Storybook",
    ],
    stack: ["Next.js 15", "React 19", "TypeScript", "Supabase", "Prisma", "Tailwind CSS", "Vercel"],
    live: "https://crashomesph.com",
    image: "/projects/cras-homes.webp",
  },
];
