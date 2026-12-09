import { useEffect, useState } from "react";
import type { Profile } from "@portfolio/content";
import { cx } from "./hooks";
import { EmailButton, ThemeToggle } from "./Actions";
import { SeasonToggle } from "./Seasonal";

export interface NavItem {
  id: string;
  label: string;
}

/** Sticky top bar: initials, section links with the current one highlighted, and an email button. */
export function Nav({ profile, items }: { profile: Profile; items: NavItem[] }) {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      // A section counts as current while it crosses a band just below the nav.
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const { id } of items) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, [items]);

  const initials = profile.name
    .split(/\s+/)
    .map((w) => w[0])
    .join("");

  return (
    <div className={cx("nav-wrap", scrolled && "is-scrolled")}>
      <nav className="nav" aria-label="Main">
        <a href="#top" className="nav-logo" aria-label={`${profile.name}, back to top`}>
          <span className="nav-logo-mark">{initials}</span>
        </a>
        <ul className="nav-links">
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} className={cx(active === it.id && "is-active")} aria-current={active === it.id ? "true" : undefined}>
                {it.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <SeasonToggle />
          <ThemeToggle />
          <EmailButton email={profile.links.email} className="btn btn-solid btn-sm nav-cta">
            Get in touch
          </EmailButton>
        </div>
      </nav>
    </div>
  );
}
