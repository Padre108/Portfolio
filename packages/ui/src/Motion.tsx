import { useEffect, useLayoutEffect, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cx, usePrefersReducedMotion } from "./hooks";

/*
 * Page motion (GSAP + ScrollTrigger). Reveal distances and easing follow the CDG website, kept subtle:
 *   .reveal-up / .reveal-left / .reveal-right  fade in from 42px below / 44px left / 44px right
 *   .stagger-parent > .stagger-item            children rise 28px one after another
 *   .float-shape                               pastel shapes pop in, then bob; the hero set drifts on scroll
 *   .hero-copy-item                            hero text rises in on load, staggered
 * Nothing is hidden by CSS, so with reduced motion (or no JS) the page simply shows everything.
 */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

export function PageMotion() {
  useIsoLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const reveal = (selector: string, from: gsap.TweenVars, duration: number) => {
        gsap.utils.toArray<HTMLElement>(selector).forEach((el) => {
          gsap.fromTo(el, { ...from, opacity: 0 }, {
            x: 0,
            y: 0,
            opacity: 1,
            duration,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 82%", toggleActions: "play none none reverse" },
          });
        });
      };
      reveal(".reveal-up", { y: 42 }, 0.9);
      reveal(".reveal-left", { x: -44 }, 0.95);
      reveal(".reveal-right", { x: 44 }, 0.95);

      gsap.utils.toArray<HTMLElement>(".stagger-parent").forEach((parent) => {
        const items = parent.querySelectorAll<HTMLElement>(".stagger-item");
        if (!items.length) return;
        gsap.fromTo(items, { y: 28, opacity: 0 }, {
          y: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.75,
          ease: "power3.out",
          scrollTrigger: { trigger: parent, start: "top 80%", toggleActions: "play none none reverse" },
        });
      });

      // Hero copy rises in on load, staggered.
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        gsap.fromTo(gsap.utils.toArray<HTMLElement>(".hero-copy-item", hero), { y: 20, opacity: 0 }, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          stagger: 0.12,
          delay: 0.1,
          clearProps: "opacity,transform",
        });
        // Hero shapes drift up a little as the hero scrolls away (on the wrapper, so it doesn't fight the bob).
        const layer = hero.querySelector<HTMLElement>(".shapes");
        if (layer) {
          gsap.to(layer, { y: -60, ease: "none", scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: 0.6 } });
        }
      }

      // Pastel shapes: pop in once, then bob slowly.
      gsap.utils.toArray<HTMLElement>(".shapes").forEach((layer) => {
        const shapes = gsap.utils.toArray<HTMLElement>(".float-shape", layer);
        if (!shapes.length) return;
        gsap.fromTo(shapes, { opacity: 0, scale: 0.4 }, {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: "back.out(2)",
          stagger: 0.07,
          scrollTrigger: { trigger: layer, start: "top 85%", once: true },
          onComplete: () => {
            shapes.forEach((shape, index) => {
              gsap.to(shape, {
                y: index % 2 === 0 ? -10 : 10,
                rotation: index % 2 === 0 ? 8 : -8,
                duration: 3 + index * 0.3,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
              });
            });
          },
        });
      });
    });

    // Fonts and images can shift layout after first paint; recompute trigger positions once settled.
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);
  return null;
}

/** Wrapper that PageMotion reveals when it scrolls into view. */
export function Reveal({ children, from = "up", className }: { children: ReactNode; from?: "up" | "left" | "right"; className?: string }) {
  return <div className={cx(`reveal-${from}`, className)}>{children}</div>;
}

/** Cycles through words with a slide-up transition. Screen readers get the full list once. */
export function RotatingText({ words, interval = 2600 }: { words: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const reduced = usePrefersReducedMotion();
  useEffect(() => {
    if (reduced || words.length < 2) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % words.length), interval);
    return () => window.clearInterval(t);
  }, [reduced, words.length, interval]);
  return (
    <span className="rotator">
      <span className="sr-only">{words.join(", ")}</span>
      <span className="rotator-word" key={i} aria-hidden="true">
        {words[i]}
      </span>
    </span>
  );
}
