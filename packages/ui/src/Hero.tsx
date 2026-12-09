import type { CSSProperties } from "react";
import type { Profile, ProjectWithStats } from "@portfolio/content";
import { RotatingText } from "./Motion";
import { Shapes } from "./Decor";

export function Hero({ profile, projects }: { profile: Profile; projects: ProjectWithStats[] }) {
  const { links } = profile;
  const edu = profile.education[0];
  const [first, ...rest] = profile.name.split(" ");
  return (
    <header className="hero" id="top">
      <Shapes />
      <div className="hero-inner container">
        <div className="hero-copy">
          <div className="hero-id hero-copy-item">
            {profile.photo && (
              <span className="avatar">
                <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={88} height={88} />
              </span>
            )}
            <p className="hero-kicker">
              <span className="dot" aria-hidden="true" />
              {profile.headline}
              {edu && <span className="muted"> at {edu.school}</span>}
            </p>
          </div>
          <h1 className="hero-title hero-copy-item">
            {first} <em>{rest.join(" ")}</em>
          </h1>
          <p className="hero-lede hero-copy-item">
            I build <RotatingText words={profile.focus} />
          </p>
          <p className="hero-bio hero-copy-item">{profile.bio}</p>
          <div className="cta-row hero-copy-item">
            <a className="btn btn-solid" href="#projects">
              View work <span aria-hidden="true">↓</span>
            </a>
            <a className="btn" href={`mailto:${links.email}`}>
              Email me
            </a>
            {links.linkedin && (
              <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">
                LinkedIn ↗
              </a>
            )}
            <a className="btn" href={links.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            {links.resume && (
              <a className="btn" href={links.resume} download="Gerona-resume.pdf">
                Résumé ↓
              </a>
            )}
          </div>
        </div>

        <Polaroids projects={projects.filter((p) => p.image).slice(0, 3)} />
      </div>
    </header>
  );
}

const tapes = ["var(--lavender)", "var(--mint)", "var(--peach)"];

/* A small stack of project "polaroids" taped down with pastel washi tape. Hover fans them out. */
function Polaroids({ projects }: { projects: ProjectWithStats[] }) {
  return (
    <div className="polaroids reveal-right" aria-hidden="true">
      {projects.map((p, i) => (
        <a key={p.slug} href="#projects" tabIndex={-1} className={`polaroid polaroid-${i}`} style={{ "--tape": tapes[i % tapes.length] } as CSSProperties}>
          <span className="tape" />
          <img src={p.image} alt="" />
          <span className="polaroid-caption">{p.title}</span>
        </a>
      ))}
    </div>
  );
}
