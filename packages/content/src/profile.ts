export interface Education {
  degree: string;
  school: string;
  period: string;
  note?: string;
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
  education: Education[];
  /** Things still to verify before they go on the page (shown in dev only). */
  confirm?: string[];
}

export const profile: Profile = {
  name: "John Patrick Gerona",
  headline: "Software Engineering student",
  bio:
    "I build full-stack web apps and REST APIs, and I'm getting deep into local LLMs and knowledge retrieval. " +
    "I like turning everyday local problems into software that people actually use.",
  motto: "Serious about my work, easygoing with people.",
  links: {
    github: "https://github.com/Padre108",
    email: "nonoyjpgerona@gmail.com",
  },
  skills: [
    { category: "Languages", items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"] },
    { category: "Web", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
    { category: "Backend & data", items: ["Node.js", "Express", "REST APIs", "Prisma", "PostgreSQL", "Supabase"] },
    { category: "Tools", items: ["Git", "GitHub", "Docker", "Postman", "Agile / Scrum"] },
    { category: "AI & infra", items: ["Ollama", "RAG", "Qdrant", "Neo4j", "Tailscale", "Self-hosting"] },
  ],
  education: [
    {
      degree: "BS Software Engineering",
      school: "Central Philippine University",
      period: "2023 – 2027",
      note: "Capstone direction: hybrid knowledge retrieval for local LLM assistants.",
    },
  ],
  confirm: ["LinkedIn URL", "résumé PDF"],
};
