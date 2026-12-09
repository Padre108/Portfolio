import type { Education as EducationEntry } from "@portfolio/content";

export function Education({ entries }: { entries: EducationEntry[] }) {
  return (
    <ul className="rows stagger-parent">
      {entries.map((e) => (
        <li className="row stagger-item" key={e.degree}>
          <span className="row-label">{e.period}</span>
          <div>
            <h3 className="row-title">{e.degree}</h3>
            <p className="row-sub">{e.school}</p>
            {e.note && <p className="row-note">{e.note}</p>}
          </div>
        </li>
      ))}
    </ul>
  );
}
