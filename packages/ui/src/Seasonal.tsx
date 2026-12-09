import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { playTune, tunes } from "./tunes";

/*
 * Seasonal modes. Each one switches on by itself during its dates (visitors can turn it off, and that's
 * remembered for the season), adds a light particle effect, a hat on the hero photo, a few accent colors,
 * and a tune that only plays when someone clicks the player.
 * Preview any season with ?season=halloween | christmas | newyear (or ?season=off).
 */

export type SeasonId = "halloween" | "christmas" | "newyear";

interface Season {
  id: SeasonId;
  emoji: string;
  name: string;
  tuneLabel: string;
}

const seasons: Record<SeasonId, Season> = {
  halloween: { id: "halloween", emoji: "🎃", name: "Halloween mode", tuneLabel: "spooky tune" },
  christmas: { id: "christmas", emoji: "🎄", name: "Christmas mode", tuneLabel: "Jingle Bells" },
  newyear: { id: "newyear", emoji: "🎆", name: "New Year mode", tuneLabel: "Auld Lang Syne" },
};

/** Oct 15 – Nov 1: Halloween · Dec 1 – Dec 26: Christmas · Dec 27 – Jan 6: New Year */
export function seasonFor(date: Date): SeasonId | null {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if ((m === 10 && d >= 15) || (m === 11 && d === 1)) return "halloween";
  if (m === 12 && d <= 26) return "christmas";
  if ((m === 12 && d >= 27) || (m === 1 && d <= 6)) return "newyear";
  return null;
}

/* ---- tiny store shared by the toggle, the effects and the hat ---- */

interface State {
  season: Season | null;
  active: boolean;
}

let state: State = { season: null, active: false };
let initialised = false;
const listeners = new Set<() => void>();

function offKey(id: SeasonId) {
  const now = new Date();
  // New Year spans two calendar years; key it to the December it started in.
  const year = id === "newyear" && now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  return `season-off:${id}:${year}`;
}

function init() {
  if (initialised || typeof window === "undefined") return;
  initialised = true;
  const param = new URLSearchParams(window.location.search).get("season");
  const id = param === "off" ? null : param && param in seasons ? (param as SeasonId) : seasonFor(new Date());
  if (!id) return;
  let off = false;
  try {
    off = !param && localStorage.getItem(offKey(id)) === "1";
  } catch {
    /* storage blocked: default to on */
  }
  state = { season: seasons[id], active: !off };
  apply();
}

function apply() {
  const root = document.documentElement;
  if (state.season && state.active) root.dataset.season = state.season.id;
  else delete root.dataset.season;
}

function setActive(active: boolean) {
  const season = state.season;
  if (!season) return;
  state = { season, active };
  try {
    if (active) localStorage.removeItem(offKey(season.id));
    else localStorage.setItem(offKey(season.id), "1");
  } catch {
    /* fine: the choice just won't persist */
  }
  apply();
  listeners.forEach((l) => l());
}

function useSeason(): State {
  return useSyncExternalStore(
    (cb) => {
      init();
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => {
      init();
      return state;
    },
    () => state,
  );
}

/* ---- nav button ---- */

export function SeasonToggle() {
  const { season, active } = useSeason();
  if (!season) return null;
  return (
    <button
      type="button"
      className={`season-toggle${active ? " is-on" : ""}`}
      aria-pressed={active}
      aria-label={`${season.name}: ${active ? "on" : "off"}`}
      title={`${season.name} (${active ? "on" : "off"})`}
      onClick={() => setActive(!active)}
    >
      <span aria-hidden="true">{season.emoji}</span>
    </button>
  );
}

/* ---- hat on the hero photo ---- */

export function SeasonHat() {
  const { season, active } = useSeason();
  if (!season || !active) return null;
  return (
    <svg className={`season-hat hat-${season.id}`} viewBox="0 0 64 64" aria-hidden="true">
      {season.id === "christmas" && (
        <>
          <path d="M10 46 C 18 22, 34 8, 52 14 C 46 20, 44 30, 46 44 Z" fill="#e0565b" />
          <circle cx="53" cy="14" r="6" fill="#fff" />
          <rect x="6" y="42" width="44" height="11" rx="5.5" fill="#fff" />
        </>
      )}
      {season.id === "newyear" && (
        <>
          <path d="M14 52 L32 6 L50 52 Z" fill="#b9a6ff" />
          <path d="M20 37 L44 37 L46 43 L18 43 Z M25 24 L39 24 L41 30 L23 30 Z" fill="#ffd66b" />
          <circle cx="32" cy="6" r="5" fill="#ff9fb2" />
          <path d="M12 52 Q32 58 52 52" stroke="#ffd66b" strokeWidth="4" fill="none" strokeLinecap="round" />
        </>
      )}
      {season.id === "halloween" && (
        <>
          <ellipse cx="32" cy="50" rx="29" ry="7" fill="#4b3470" />
          <path d="M18 50 C 22 30, 26 16, 42 6 C 38 18, 42 34, 46 50 Z" fill="#5d4290" />
          <path d="M20 44 Q32 47 45 44 L46 49 Q32 52 19 49 Z" fill="#ff9a3c" />
        </>
      )}
    </svg>
  );
}

/* ---- particles + tune player ---- */

export function SeasonalEffects() {
  const { season, active } = useSeason();
  if (!season || !active) return null;
  return (
    <>
      <Particles id={season.id} />
      <TunePlayer season={season} />
    </>
  );
}

function TunePlayer({ season }: { season: Season }) {
  const [playing, setPlaying] = useState(false);
  const player = useRef<{ stop: () => void } | null>(null);

  useEffect(
    () => () => {
      player.current?.stop();
      player.current = null;
    },
    [season.id],
  );

  const toggle = () => {
    if (playing) {
      player.current?.stop();
      player.current = null;
      setPlaying(false);
    } else {
      try {
        player.current = playTune(tunes[season.id]);
        setPlaying(true);
      } catch {
        /* no Web Audio: leave the button idle */
      }
    }
  };

  return (
    <button type="button" className={`season-player${playing ? " is-playing" : ""}`} aria-pressed={playing} onClick={toggle}>
      <span className="season-player-icon" aria-hidden="true">
        {playing ? "❚❚" : "♪"}
      </span>
      {playing ? "Pause" : "Play"} {season.tuneLabel}
    </button>
  );
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vr: number;
  phase: number;
  color: string;
  glyph?: string;
}

const confettiColors = ["#ffd66b", "#ff9fb2", "#b9a6ff", "#8fd3ff", "#9be3c1"];

function Particles({ id }: { id: SeasonId }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const make = (anywhere: boolean): Particle => {
      if (id === "halloween") {
        return {
          x: rand(0, w),
          y: anywhere ? rand(0, h) : h + 30,
          vx: rand(-0.3, 0.3),
          vy: rand(-0.55, -0.25),
          size: rand(16, 26),
          rot: 0,
          vr: 0,
          phase: rand(0, Math.PI * 2),
          color: "",
          glyph: Math.random() < 0.7 ? "🦇" : "👻",
        };
      }
      return {
        x: rand(0, w),
        y: anywhere ? rand(0, h) : -20,
        vx: rand(-0.2, 0.2),
        vy: id === "christmas" ? rand(0.35, 1) : rand(0.8, 1.6),
        size: id === "christmas" ? rand(1.5, 4) : rand(5, 9),
        rot: rand(0, Math.PI * 2),
        vr: rand(-0.06, 0.06),
        phase: rand(0, Math.PI * 2),
        color: confettiColors[Math.floor(rand(0, confettiColors.length))]!,
      };
    };

    const count = id === "halloween" ? 9 : Math.round(Math.min(id === "christmas" ? 80 : 45, w / (id === "christmas" ? 16 : 26)));
    const parts = Array.from({ length: count }, () => make(true));

    let raf = 0;
    let t = 0;
    const frame = () => {
      t += 1;
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme === "dark";
      for (let i = 0; i < parts.length; i++) {
        const p = parts[i]!;
        p.x += p.vx + Math.sin(t / 60 + p.phase) * (id === "halloween" ? 0.6 : 0.35);
        p.y += p.vy;
        p.rot += p.vr;
        if (p.y > h + 30 || p.y < -40 || p.x < -40 || p.x > w + 40) parts[i] = make(false);

        if (p.glyph) {
          ctx.globalAlpha = 0.55;
          ctx.font = `${p.size}px "Segoe UI Emoji", "Apple Color Emoji", sans-serif`;
          ctx.fillText(p.glyph, p.x, p.y + Math.sin(t / 20 + p.phase) * 3);
        } else if (id === "christmas") {
          ctx.globalAlpha = dark ? 0.85 : 0.7;
          ctx.fillStyle = dark ? "#ffffff" : "#b7c6e2";
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.globalAlpha = 0.8;
          ctx.fillStyle = p.color;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
          ctx.restore();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [id]);

  return <canvas ref={ref} className="season-canvas" aria-hidden="true" />;
}
