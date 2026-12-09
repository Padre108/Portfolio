import type { Profile } from "@portfolio/content";
import { contactShapes, Shapes } from "./Decor";
import { Reveal } from "./Motion";
import { CopyEmail, EmailButton, ResumeButton } from "./Actions";

/** Closing call to action, so a recruiter who scrolled to the end has an obvious next step. */
export function Contact({ profile }: { profile: Profile }) {
  const { links } = profile;
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal>
          <div className="contact-card">
            <Shapes shapes={contactShapes} />
            <h2 id="contact-title" className="contact-title">
              Let's <em>work</em> together.
            </h2>
            <p className="contact-text">Open to internships, projects and a good chat about software.</p>
            <div className="cta-row cta-row-center">
              <CopyEmail email={links.email} className="btn btn-solid" />
              <EmailButton email={links.email}>Email me ↗</EmailButton>
              {links.linkedin && (
                <a className="btn" href={links.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn ↗
                </a>
              )}
              <a className="btn" href={links.github} target="_blank" rel="noreferrer">
                GitHub ↗
              </a>
              {links.resume && (
                <ResumeButton href={links.resume}>Résumé ↗</ResumeButton>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="footer container">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>“{profile.motto}”</span>
    </footer>
  );
}
