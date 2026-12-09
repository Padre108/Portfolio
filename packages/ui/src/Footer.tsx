import type { Profile } from "@portfolio/content";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="footer">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <span>
        <a href={`mailto:${profile.links.email}`}>{profile.links.email}</a>
      </span>
    </footer>
  );
}
