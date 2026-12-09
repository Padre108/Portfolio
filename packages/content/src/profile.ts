export interface Education {
  degree: string;
  school: string;
  period: string;
  note?: string;
}

export interface Experience {
  org: string;
  team?: string;
  role: string;
  period: string;
  points?: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Profile {
  name: string;
  headline: string;
  bio: string;
  motto: string;
  /** Portrait under apps/web/public, shown small and round in the hero. */
  photo?: string;
  /** Short phrases cycled in the hero: "I build ___". */
  focus: string[];
  location?: string;
  links: {
    github: string;
    email: string;
    /** Fill in once confirmed. Left out of the page while undefined. */
    linkedin?: string;
    /** Path or URL to a résumé PDF, e.g. "/resume.pdf" in apps/web/public. */
    resume?: string;
  };
  skills: SkillGroup[];
  experience: Experience[];
  education: Education[];
  /** Things still to verify before they go on the page (shown in dev only). */
  confirm?: string[];
}

export const profile: Profile = {
  name: "John Patrick Gerona",
  headline: "Full-stack developer",
  bio:
    "I build web and mobile apps end to end with React, Next.js, React Native and TypeScript, backed by Node.js, Prisma and PostgreSQL. " +
    "I like turning everyday local problems into software people actually use, and lately I've been adding AI to it, " +
    "like the health chat in TODA MAX and LLMs that run on my own machine.",
  motto: "Serious about my work, easygoing with people.",
  photo: "/me.webp",
  focus: ["full-stack web apps", "mobile apps", "REST APIs", "AI-powered features", "2D games"],
  links: {
    github: "https://github.com/Padre108",
    email: "nonoyjpgerona@gmail.com",
    linkedin: "https://www.linkedin.com/in/geronajohnpatrick/",
    resume: "/resume.pdf",
  },
  skills: [
    { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "Scala", "SQL"] },
    { category: "Frontend & mobile", items: ["React", "Next.js", "React Native", "TanStack Start", "Tailwind CSS", "shadcn/ui", "GSAP"] },
    { category: "Backend & data", items: ["Node.js", "Express.js", "REST APIs", "Prisma", "PostgreSQL", "Supabase", "Neon", "Cloudflare R2"] },
    { category: "Testing", items: ["Vitest", "Jest", "Playwright", "Cypress", "Storybook"] },
    { category: "DevOps & tools", items: ["Git", "GitHub Actions", "Vercel", "Docker", "Postman", "Godot", "Agile / Scrum"] },
    { category: "AI & self-hosting", items: ["AI chat integrations", "Ollama", "RAG", "Tailscale"] },
  ],
  experience: [
    {
      org: "TODA MAX",
      team: "LaunchBytes Studios",
      role: "Full-stack developer",
      period: "Jan – May 2026",
      points: [
        "End-to-end medication ordering across a React Native app and Node.js backend: checkout, delivery, stock checks, order history",
        "REST APIs and Prisma/Supabase services for orders, patient workflows and registration codes",
        "Built and tested AI health-chat integrations",
      ],
    },
    {
      org: "Cabansagan Realty and Appraisal Services",
      team: "AGcube",
      role: "Lead full-stack developer, Scrum Master",
      period: "Feb – May 2025",
      points: [
        "Led a team of 4 developers with Agile Scrum",
        "Designed the database architecture and CI/CD pipelines with GitHub Actions",
      ],
    },
    {
      org: "Code Green",
      role: "Full-stack developer",
      period: "Nov – Dec 2024",
      points: [
        "REST APIs for user registration, including approval and deletion",
        "Connected the backend to a React frontend (React 18, Express.js, Neon, Vitest)",
      ],
    },
    {
      org: "ICAST",
      role: "Frontend developer",
      period: "Nov 2024",
      points: ["Built dynamic frontend components and pages (Vite, React 18, shadcn/ui)"],
    },
  ],
  education: [
    {
      degree: "BS Software Engineering",
      school: "Central Philippine University",
      period: "2023 – present",
    },
  ],

};
