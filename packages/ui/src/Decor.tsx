import type { CSSProperties } from "react";

/* Soft pastel shapes that float around the hero and contact card. A nod to the CDG hero shapes, made calmer.
   Motion comes from PageMotion (.float-shape: pop in, then a slow bob; the hero set also drifts on scroll). */

type Shape = { kind: "circle" | "square" | "triangle" | "sparkle"; x: string; y: string; size: number; color: string; rotate?: number };

export const heroShapes: Shape[] = [
  { kind: "circle", x: "3%", y: "18%", size: 18, color: "var(--peach)" },
  { kind: "square", x: "44%", y: "8%", size: 22, color: "var(--mint)", rotate: 18 },
  { kind: "sparkle", x: "92%", y: "10%", size: 26, color: "var(--butter)" },
  { kind: "triangle", x: "2%", y: "82%", size: 24, color: "var(--lavender)", rotate: -12 },
  { kind: "circle", x: "50%", y: "88%", size: 12, color: "var(--sky)" },
  { kind: "sparkle", x: "47%", y: "52%", size: 16, color: "var(--lavender)" },
];

export const contactShapes: Shape[] = [
  { kind: "sparkle", x: "7%", y: "18%", size: 26, color: "var(--butter)" },
  { kind: "circle", x: "90%", y: "22%", size: 18, color: "var(--peach)" },
  { kind: "square", x: "86%", y: "72%", size: 20, color: "var(--mint)", rotate: 20 },
  { kind: "triangle", x: "10%", y: "74%", size: 22, color: "var(--sky)", rotate: 10 },
];

export function Shapes({ shapes = heroShapes }: { shapes?: Shape[] }) {
  return (
    <div className="shapes" aria-hidden="true">
      {shapes.map((s, i) => (
        <span key={i} className="shape float-shape" style={{ left: s.x, top: s.y, width: s.size, height: s.size, color: s.color } as CSSProperties}>
          {/* rotation lives on the svg: GSAP owns the span's transform */}
          <svg viewBox="0 0 24 24" style={{ transform: `rotate(${s.rotate ?? 0}deg)` }}>
            {s.kind === "circle" && <circle cx="12" cy="12" r="11" />}
            {s.kind === "square" && <rect x="2" y="2" width="20" height="20" rx="5" />}
            {s.kind === "triangle" && <path d="M12 2.5L22 20.5H2Z" strokeLinejoin="round" />}
            {s.kind === "sparkle" && <path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" />}
          </svg>
        </span>
      ))}
    </div>
  );
}
