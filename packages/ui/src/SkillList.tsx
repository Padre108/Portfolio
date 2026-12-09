import type { SkillGroup } from "@portfolio/content";

export function SkillList({ skills }: { skills: SkillGroup[] }) {
  return (
    <ul className="skills">
      {skills.map((s) => (
        <li key={s.category}>
          <span className="category">{s.category}</span>
          <span>{s.items.join(", ")}</span>
        </li>
      ))}
    </ul>
  );
}
