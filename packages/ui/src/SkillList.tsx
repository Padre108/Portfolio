import type { CSSProperties } from "react";
import type { SkillGroup } from "@portfolio/content";

const pastels = ["var(--lavender)", "var(--mint)", "var(--peach)", "var(--sky)", "var(--butter)"];

export function SkillList({ skills }: { skills: SkillGroup[] }) {
  return (
    <ul className="skills stagger-parent">
      {skills.map((s, i) => (
        <li className="skill-group stagger-item" key={s.category} style={{ "--pastel": pastels[i % pastels.length] } as CSSProperties}>
          <h3>{s.category}</h3>
          <ul className="chips">
            {s.items.map((item) => (
              <li className="chip chip-pastel" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  );
}
