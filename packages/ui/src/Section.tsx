import type { ReactNode } from "react";

export function Section({ title, children }: { title: string; children: ReactNode }) {
  const id = title.toLowerCase().replace(/\s+/g, "-");
  return (
    <section className="section" aria-labelledby={id}>
      <h2 className="section-label" id={id}>
        {title}
      </h2>
      <div>{children}</div>
    </section>
  );
}
