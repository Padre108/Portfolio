import { useEffect, useRef, type CSSProperties } from "react";
import type { ProjectWithStats } from "@portfolio/content";
import { cx, useInView, usePrefersReducedMotion } from "./hooks";
import { ProjectArt } from "./ProjectArt";

/** Pastel backdrop per project, cycling through the palette. */
const pastels = ["var(--lavender)", "var(--mint)", "var(--peach)", "var(--sky)", "var(--butter)"];

export function ProjectList({ projects, showDevNotes = false }: { projects: ProjectWithStats[]; showDevNotes?: boolean }) {
  return (
    <ol className="projects">
      {projects.map((p, i) => (
        <ProjectRow key={p.slug} project={p} index={i} showDevNotes={showDevNotes} />
      ))}
    </ol>
  );
}

export function ProjectRow({ project: p, index, showDevNotes }: { project: ProjectWithStats; index: number; showDevNotes?: boolean }) {
  const [ref, inView] = useInView<HTMLLIElement>();
  const repoUrl = p.github?.url ?? (p.repo ? `https://github.com/${p.repo}` : undefined);
  const href = p.live ?? repoUrl;
  const style = { "--pastel": pastels[index % pastels.length] } as CSSProperties;
  const media = p.video ? (
    <TeaserVideo src={p.video} poster={p.image} />
  ) : p.image ? (
    <img src={p.image} alt="" loading="lazy" />
  ) : (
    <ProjectArt slug={p.slug} title={p.title} />
  );

  return (
    <li ref={ref} className={cx("project reveal-up", inView && "is-visible")} style={style}>
      {href ? (
        <a className="project-media" href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
          {media}
        </a>
      ) : (
        <div className="project-media" aria-hidden="true">
          {media}
        </div>
      )}

      <div className="project-body">
        <p className="project-meta">
          <span className="project-num">{String(index + 1).padStart(2, "0")}</span>
          {[p.role, p.year].filter(Boolean).join(" · ")}
          {p.status && p.status !== "shipped" && <span className="tag">{p.status.replace("-", " ")}</span>}
        </p>
        <h3 className="project-title">{p.title}</h3>
        <p className="project-summary">{p.summary}</p>
        {p.description && <p className="project-desc">{p.description}</p>}

        {p.highlights?.length ? (
          <div className="project-did">
            <p className="label">What I did</p>
            <ul>
              {p.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {p.stack.length > 0 && (
          <ul className="chips" aria-label="Tech stack">
            {p.stack.map((s) => (
              <li className="chip" key={s}>
                {s}
              </li>
            ))}
          </ul>
        )}

        {(p.live || repoUrl) && (
          <div className="project-links">
            {p.live && (
              <a className="btn btn-sm" href={p.live} target="_blank" rel="noreferrer">
                {p.liveLabel ?? "Live site ↗"}
              </a>
            )}
            {repoUrl && (
              <a className="btn btn-sm" href={repoUrl} target="_blank" rel="noreferrer">
                Source ↗
              </a>
            )}
          </div>
        )}

        {showDevNotes && p.confirm?.length ? <p className="dev-note">to confirm: {p.confirm.join(", ")}</p> : null}
      </div>
    </li>
  );
}

/** Muted, looping teaser that only plays while it is on screen (and never with reduced motion). */
function TeaserVideo({ src, poster }: { src: string; poster?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    const video = ref.current;
    if (!video || reduced || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, [reduced]);
  return <video ref={ref} src={src} poster={poster} muted loop playsInline preload="metadata" />;
}
