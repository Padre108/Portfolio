import snapshot from "./generated/github.json";
import { projects, type Project } from "./projects";

export interface RepoStats {
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  pushedAt: string;
}

export type ProjectWithStats = Project & { github?: RepoStats };

const stats = snapshot as Record<string, RepoStats>;

/** Curated projects merged with the GitHub snapshot, featured first. */
export function getProjects(): ProjectWithStats[] {
  return projects
    .map((p) => ({ ...p, github: p.repo ? stats[p.repo] : undefined }))
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
}
