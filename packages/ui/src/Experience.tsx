import type { Experience as ExperienceEntry } from "@portfolio/content";

export function Experience({ entries }: { entries: ExperienceEntry[] }) {
  return (
    <ul className="rows stagger-parent">
      {entries.map((e) => (
        <li className="row stagger-item" key={`${e.org}-${e.period}`}>
          <span className="row-label">{e.period}</span>
          <div>
            <h3 className="row-title">{e.role}</h3>
            <p className="row-sub">
              {e.org}
              {e.team && <span className="muted"> · {e.team}</span>}
            </p>
            {e.points?.length ? (
              <ul className="row-points">
                {e.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
