import type { ReactNode } from "react";
import { Reveal } from "./Motion";

export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="container">
        <Reveal from="left">
          <h2 className="section-title" id={`${id}-title`}>
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
