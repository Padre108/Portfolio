import { getProjects, profile } from "@portfolio/content";
import { Contact, Education, Experience, Footer, Hero, Nav, PageMotion, ProjectList, Section, SeasonalEffects, SkillList, type NavItem } from "@portfolio/ui";

// "To confirm" notes for unverified facts show only in `pnpm dev`, never in a production build.
const showDevNotes = import.meta.env.DEV;

const projects = getProjects();

const navItems: NavItem[] = [
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function App() {
  return (
    <>
      <a className="skip-link" href="#projects">
        Skip to projects
      </a>
      <PageMotion />
      <SeasonalEffects />
      <Nav profile={profile} items={navItems} />
      <Hero profile={profile} projects={projects} />

      <main>
        {showDevNotes && profile.confirm?.length ? (
          <p className="container dev-note">profile to confirm: {profile.confirm.join(", ")}</p>
        ) : null}

        <Section id="projects" title="Projects">
          <ProjectList projects={projects} showDevNotes={showDevNotes} />
        </Section>

        <Section id="experience" title="Experience">
          <Experience entries={profile.experience} />
        </Section>

        <Section id="skills" title="Skills">
          <SkillList skills={profile.skills} />
        </Section>

        <Section id="education" title="Education">
          <Education entries={profile.education} />
        </Section>

        <Contact profile={profile} />
      </main>

      <Footer profile={profile} />
    </>
  );
}
