import { getProjects, profile } from "@portfolio/content";
import { Footer, Header, ProjectList, Section, SkillList } from "@portfolio/ui";

// "To confirm" notes for unverified facts show only in `pnpm dev`, never in a production build.
const showDevNotes = import.meta.env.DEV;

export function App() {
  return (
    <main className="page">
      <Header profile={profile} />
      {showDevNotes && profile.confirm?.length ? (
        <p className="dev-note">profile to confirm: {profile.confirm.join(", ")}</p>
      ) : null}

      <Section title="Projects">
        <ProjectList projects={getProjects()} showDevNotes={showDevNotes} />
      </Section>

      <Section title="Skills">
        <SkillList skills={profile.skills} />
      </Section>

      <Section title="Education">
        {profile.education.map((e) => (
          <div className="edu" key={e.degree}>
            <div className="project-head">
              <h3>{e.degree}</h3>
              <span className="project-year">{e.period}</span>
            </div>
            <p className="school">{e.school}</p>
            {e.note && <p className="note">{e.note}</p>}
          </div>
        ))}
      </Section>

      <Footer profile={profile} />
    </main>
  );
}
