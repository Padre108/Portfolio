import type { Profile } from "@portfolio/content";

export function Header({ profile }: { profile: Profile }) {
  const { links } = profile;
  return (
    <header className="header">
      <h1>{profile.name}</h1>
      <p className="headline">{profile.headline}</p>
      <p className="bio">{profile.bio}</p>
      <p className="motto">“{profile.motto}”</p>
      <nav className="links" aria-label="Contact">
        <a href={links.github}>GitHub ↗</a>
        {links.linkedin && <a href={links.linkedin}>LinkedIn ↗</a>}
        <a href={`mailto:${links.email}`}>Email</a>
        {links.resume && <a href={links.resume}>Résumé</a>}
      </nav>
    </header>
  );
}
