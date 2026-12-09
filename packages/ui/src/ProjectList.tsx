import type { ProjectWithStats } from "@portfolio/content";

const monthYear = new Intl.DateTimeFormat("en", { month: "short", year: "numeric" });

export function ProjectList({ projects, showDevNotes = false }: { projects: ProjectWithStats[]; showDevNotes?: boolean }) {
  return (
    <ul className="projects">
      {projects.map((p) => (
        <ProjectRow key={p.slug} project={p} showDevNotes={showDevNotes} />
      ))}
    </ul>
  );
}

export function ProjectRow({ project: p, showDevNotes }: { project: ProjectWithStats; showDevNotes?: boolean }) {
  const repoUrl = p.github?.url ?? (p.repo ? `https://github.com/${p.repo}` : undefined);
  const href = p.live ?? repoUrl;
  return (
    <li className="project">
      <div className="project-head">
        <h3>{href ? <a href={href}>{p.title}</a> : p.title}</h3>
        {p.year && <span className="project-year">{p.year}</span>}
      </div>
      {p.image && <img className="project-image" src={p.image} alt={`${p.title} screenshot`} loading="lazy" />}
      <p>{p.summary}</p>
      {p.description && <p>{p.description}</p>}
      <div className="meta">
        {p.status && p.status !== "shipped" && <span className="status">{p.status.replace("-", " ")}</span>}
        {p.role && <span>{p.role}</span>}
        {p.stack.length > 0 && <span>{p.stack.join(" · ")}</span>}
        {p.github?.language && !p.stack.includes(p.github.language) && <span>{p.github.language}</span>}
        {p.github && p.github.stars > 0 && <span>★ {p.github.stars}</span>}
        {p.github?.pushedAt && <span>updated {monthYear.format(new Date(p.github.pushedAt))}</span>}
        {p.live && repoUrl && <a href={repoUrl}>source ↗</a>}
      </div>
      {showDevNotes && p.confirm?.length ? <p className="dev-note">to confirm: {p.confirm.join(", ")}</p> : null}
    </li>
  );
}
