import type { CSSProperties, ReactNode } from "react";

/*
 * Illustrations for projects that don't have a real screenshot yet. Drawn in SVG so they follow the
 * light/dark theme (colors come from CSS variables in styles.css) and animate when the card scrolls into
 * view (`.is-visible` on an ancestor). Once a project gets `image`, the screenshot replaces these.
 */

/** Accent color per project. Used for the illustration and the card's hover glow. */
export const projectTints: Record<string, string> = {
  trashtrek: "#5f9a3e",
  icast: "#5b6cf0",
  "toda-max": "#e0892a",
  "cras-homes": "#d0654a",
};

const d = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

function Frame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <svg className="art" viewBox="0 0 640 360" role="img" aria-label={label} preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="360" className="art-wash" />
      <circle cx="560" cy="40" r="160" className="art-glow" />
      {children}
    </svg>
  );
}

/** Browser window with traffic-light dots. Content area starts at y + 30. */
function Window({ x = 48, y = 28, w = 544, h = 304, children }: { x?: number; y?: number; w?: number; h?: number; children?: ReactNode }) {
  return (
    <g>
      <rect x={x} y={y + 6} width={w} height={h} rx="12" className="art-shadow" />
      <rect x={x} y={y} width={w} height={h} rx="12" className="art-surface" />
      <path d={`M${x} ${y + 30} V${y + 12} a12 12 0 0 1 12 -12 H${x + w - 12} a12 12 0 0 1 12 12 V${y + 30} Z`} className="art-chrome" />
      <circle cx={x + 18} cy={y + 15} r="4" className="art-dot-r" />
      <circle cx={x + 32} cy={y + 15} r="4" className="art-dot-y" />
      <circle cx={x + 46} cy={y + 15} r="4" className="art-dot-g" />
      <rect x={x + w / 2 - 80} y={y + 9} width="160" height="12" rx="6" className="art-addr" />
      {children}
    </g>
  );
}

/* TrashTrek: pixel-style endless runner. Scrolling skyline and ground, a runner, trash pickups,
   the three sorting bins (biodegradable / recyclable / toxic) and the energy HUD. */
function TrashTrekArt() {
  const skyline = (dx: number) => (
    <g transform={`translate(${dx} 0)`}>
      {[
        [0, 196, 44, 98],
        [48, 170, 34, 124],
        [86, 210, 56, 84],
        [146, 150, 30, 144],
        [180, 188, 48, 106],
        [300, 178, 40, 116],
        [344, 204, 60, 90],
        [408, 160, 36, 134],
        [448, 192, 52, 102],
        [560, 182, 44, 112],
        [606, 204, 34, 90],
      ].map(([x, y, w, h]) => (
        <rect key={x} x={x} y={y} width={w} height={h} className="tt-bldg" />
      ))}
      {/* church-like landmark with a bell tower */}
      <rect x="236" y="176" width="56" height="118" className="tt-bldg" />
      <rect x="252" y="136" width="24" height="42" className="tt-bldg" />
      <path d="M248 138L264 112L280 138Z" className="tt-bldg" />
      <rect x="512" y="166" width="40" height="128" className="tt-bldg" />
    </g>
  );
  const bins: [number, string, string][] = [
    [446, "tt-bin-bio", "leaf"],
    [500, "tt-bin-rec", "loop"],
    [554, "tt-bin-tox", "skull"],
  ];
  return (
    <Frame label="Illustration: TrashTrek, a pixel-art endless runner where the player collects trash and sorts it into green, blue and red bins">
      <g shapeRendering="crispEdges">
        <rect width="640" height="360" className="tt-sky" />
        <g className="tt-clouds">
          {[60, 300, 520, 700, 940, 1160].map((x, i) => (
            <g key={x} transform={`translate(${x} ${40 + (i % 3) * 22})`} className="tt-cloud">
              <rect x="0" y="8" width="56" height="12" />
              <rect x="10" y="0" width="28" height="10" />
            </g>
          ))}
        </g>
        <g className="tt-skyline">
          {skyline(0)}
          {skyline(640)}
        </g>

        <rect x="0" y="292" width="640" height="10" className="tt-grass" />
        <rect x="0" y="302" width="640" height="58" className="tt-dirt" />
        <g className="tt-ground">
          {Array.from({ length: 24 }, (_, i) => (
            <g key={i}>
              <rect x={i * 32} y="316" width="12" height="6" className="tt-dirt-dark" />
              <rect x={i * 32 + 18} y="336" width="8" height="6" className="tt-dirt-dark" />
              <rect x={i * 32 + 6} y="288" width="6" height="4" className="tt-grass" />
            </g>
          ))}
        </g>

        {/* trash pickups on the path */}
        <g className="art-pop" style={d(700)}>
          <rect x="300" y="268" width="10" height="22" className="tt-bottle" />
          <rect x="302" y="262" width="6" height="6" className="tt-bottle-cap" />
        </g>
        <g className="art-pop" style={d(900)}>
          <rect x="350" y="280" width="18" height="10" className="tt-peel" />
          <rect x="346" y="276" width="6" height="6" className="tt-peel" />
          <rect x="366" y="276" width="6" height="6" className="tt-peel" />
        </g>
        <g className="art-pop" style={d(1100)}>
          <rect x="398" y="272" width="12" height="18" className="tt-battery" />
          <rect x="402" y="268" width="4" height="4" className="tt-battery-cap" />
          <rect x="398" y="278" width="12" height="4" className="tt-battery-band" />
        </g>

        {bins.map(([x, cls, icon], i) => (
          <g key={cls} className="art-rise" style={d(500 + i * 150)}>
            <rect x={x} y="236" width="40" height="56" className={cls} />
            <rect x={x + 30} y="236" width="10" height="56" className="tt-bin-shade" />
            <g className={i === 0 ? "tt-lid tt-lid-open" : "tt-lid"}>
              <rect x={x - 4} y="228" width="48" height="8" className={cls} />
              <rect x={x + 12} y="224" width="16" height="4" className={cls} />
            </g>
            <rect x={x + 8} y="252" width="20" height="20" className="tt-badge" />
            {icon === "leaf" && <rect x={x + 13} y="257" width="10" height="10" className="tt-icon-green" transform={`rotate(45 ${x + 18} 262)`} />}
            {icon === "loop" && (
              <g className="tt-icon-green">
                <rect x={x + 12} y="256" width="12" height="4" />
                <rect x={x + 12} y="264" width="12" height="4" />
                <rect x={x + 20} y="256" width="4" height="10" />
              </g>
            )}
            {icon === "skull" && (
              <g>
                <rect x={x + 12} y="256" width="12" height="9" className="tt-icon-bone" />
                <rect x={x + 14} y="259" width="3" height="3" className="tt-icon-dark" />
                <rect x={x + 19} y="259" width="3" height="3" className="tt-icon-dark" />
                <rect x={x + 14} y="266" width="8" height="3" className="tt-icon-bone" />
              </g>
            )}
          </g>
        ))}

        {/* the runner */}
        <g className="tt-runner">
          <rect x="150" y="222" width="18" height="18" className="tt-skin" />
          <rect x="148" y="218" width="22" height="7" className="tt-hair" />
          <rect x="162" y="228" width="3" height="3" className="tt-icon-dark" />
          <rect x="146" y="240" width="26" height="26" className="art-tint" />
          <rect x="140" y="244" width="8" height="16" className="tt-skin tt-arm" />
          <rect x="140" y="240" width="10" height="20" className="tt-pack" />
          <g className="tt-leg-a">
            <rect x="148" y="266" width="9" height="20" className="tt-pants" />
            <rect x="146" y="286" width="13" height="6" className="tt-shoe" />
          </g>
          <g className="tt-leg-b">
            <rect x="161" y="266" width="9" height="20" className="tt-pants" />
            <rect x="161" y="286" width="13" height="6" className="tt-shoe" />
          </g>
        </g>
        <g className="tt-plus">
          <rect x="186" y="206" width="30" height="14" rx="2" className="art-tint" />
          <rect x="192" y="211" width="18" height="4" className="art-on-tint" />
        </g>

        {/* HUD: energy bar, trash-type selector, score */}
        <g>
          <rect x="24" y="22" width="170" height="30" rx="4" className="tt-hud" />
          <rect x="34" y="31" width="20" height="12" className="tt-bolt" />
          <rect x="62" y="31" width="122" height="12" className="tt-bar-bg" />
          <rect x="62" y="31" width="92" height="12" className="art-tint tt-energy" />
        </g>
        <g>
          {["tt-bin-bio", "tt-bin-rec", "tt-bin-tox"].map((c, i) => (
            <rect key={c} x={272 + i * 34} y="22" width="26" height="26" rx="3" className={`${c} ${i === 1 ? "tt-selected" : ""}`} />
          ))}
        </g>
        <g>
          <rect x="500" y="22" width="116" height="30" rx="4" className="tt-hud" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect key={i} x={512 + i * 20} y="30" width="14" height="14" className="tt-digit" />
          ))}
        </g>
      </g>
    </Frame>
  );
}

/* ICAST: violator management. A records table with paid / unpaid badges, a toolbar with search and an
   "encode" button, and a stats panel with a sync indicator (the app works offline and syncs). */
function IcastArt() {
  const rows = [
    { paid: true, w: 70 },
    { paid: false, w: 58 },
    { paid: true, w: 82 },
    { paid: false, w: 64 },
    { paid: true, w: 52 },
  ];
  return (
    <Frame label="Illustration: ICAST violator records table with paid and unpaid badges and a stats panel">
      <Window>
        <rect x="64" y="72" width="200" height="26" rx="13" className="art-row" />
        <circle cx="82" cy="85" r="5" className="art-glass" />
        <path d="M86 89L90 93" className="art-glass" />
        <rect x="96" y="82" width="90" height="5" rx="2.5" className="art-ink-soft" />
        <rect x="272" y="72" width="36" height="26" rx="13" className="art-pill" />
        <rect x="316" y="72" width="76" height="26" rx="13" className="art-tint art-pop" style={d(300)} />
        <rect x="330" y="83" width="48" height="5" rx="2.5" className="art-on-tint" />

        <rect x="64" y="110" width="328" height="20" rx="4" className="art-row" />
        {[76, 176, 262, 330].map((x) => (
          <rect key={x} x={x} y="118" width="36" height="4" rx="2" className="art-ink-soft" />
        ))}
        {rows.map((r, i) => {
          const y = 140 + i * 36;
          return (
            <g key={y} className="art-rise" style={d(400 + i * 120)}>
              <circle cx="84" cy={y + 14} r="10" className={`art-avatar art-c${(i % 4) + 1}`} />
              <rect x="102" y={y + 8} width={r.w} height="5" rx="2.5" className="art-ink" />
              <rect x="102" y={y + 17} width={r.w - 20} height="4" rx="2" className="art-ink-soft" />
              <rect x="190" y={y + 10} width="44" height="5" rx="2.5" className="art-ink-soft" />
              <rect x="262" y={y + 10} width="40" height="5" rx="2.5" className="art-ink-soft" />
              <rect x="326" y={y + 5} width="56" height="18" rx="9" className={r.paid ? "art-badge-ok" : "art-badge-due"} />
              <rect x="338" y={y + 12} width="32" height="4" rx="2" className={r.paid ? "art-badge-ok-ink" : "art-badge-due-ink"} />
              <path d={`M64 ${y + 32}H392`} className="art-axis" />
            </g>
          );
        })}

        <rect x="410" y="72" width="166" height="116" rx="10" className="art-row" />
        <rect x="422" y="84" width="60" height="6" rx="3" className="art-ink-soft" />
        <circle cx="470" cy="138" r="30" className="art-ring-bg" />
        <circle cx="470" cy="138" r="30" pathLength={1} className="art-ring" style={d(600)} transform="rotate(-90 470 138)" />
        <rect x="514" y="122" width="50" height="6" rx="3" className="art-ink" />
        <rect x="514" y="134" width="36" height="5" rx="2.5" className="art-ink-soft" />
        <rect x="514" y="146" width="44" height="5" rx="2.5" className="art-ink-soft" />

        <rect x="410" y="198" width="166" height="118" rx="10" className="art-row" />
        <rect x="422" y="210" width="70" height="6" rx="3" className="art-ink-soft" />
        {[40, 26, 52, 34, 46].map((h, i) => (
          <rect key={i} x={428 + i * 28} y={300 - h} width="16" height={h} rx="3" className={`art-grow ${i === 2 ? "art-tint" : "art-tint-soft"}`} style={d(900 + i * 80)} />
        ))}
        <g className="art-spin-slow">
          <path d="M556 46a8 8 0 1 1-3-6" className="art-sync" />
          <path d="M553 36v5h5" className="art-sync" />
        </g>
      </Window>
    </Frame>
  );
}

/* TODA MAX: a health dashboard on a phone, next to a tricycle (the platform serves tricycle drivers' associations). */
function TodaMaxArt() {
  return (
    <Frame label="Illustration: TODA MAX health dashboard on a phone beside a tricycle">
      {[
        [318, 176, 36, 92],
        [360, 146, 28, 122],
        [394, 196, 46, 72],
        [446, 156, 32, 112],
        [484, 186, 44, 82],
        [566, 166, 34, 102],
      ].map(([x, y, w, h], i) => (
        <rect key={i} x={x} y={y} width={w} height={h} rx="3" className="art-building" />
      ))}
      <circle cx="540" cy="96" r="26" className="art-tint-soft" />
      <rect x="296" y="266" width="344" height="40" className="art-road" />
      <path d="M296 286H640" className="art-lane" />

      <path d="M486 250C506 236 520 232 548 222" className="art-trail" />
      <g className="art-bob" style={d(400)}>
        <ellipse cx="556" cy="226" rx="9" ry="3" className="art-ink-soft" />
        <path d="M556 222C550 212 542 206 542 196A14 14 0 0 1 570 196C570 206 562 212 556 222Z" className="art-tint" />
        <circle cx="556" cy="196" r="5" className="art-on-tint" />
      </g>

      <g transform="translate(376 270)">
        <g className="art-speed">
          <path d="M-44 -46H-18M-52 -32H-22M-40 -18H-16" />
        </g>
        <g className="art-bob">
          <rect x="-12" y="-74" width="88" height="10" rx="4" className="art-tint-deep" />
          <rect x="-6" y="-66" width="76" height="50" rx="8" className="art-tint" />
          <rect x="4" y="-58" width="36" height="20" rx="4" className="art-window" />
          <rect x="-6" y="-28" width="76" height="4" className="art-on-tint art-stripe" />
          <path d="M70 -40H84L98 -2" className="art-frame" />
          <path d="M80 -48L92 -44" className="art-frame" />
          <circle cx="90" cy="-32" r="3.5" className="art-c2" />
        </g>
        {[8, 52, 98].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="0" r="14" className="art-wheel" />
            <g className="art-spin">
              <circle cx={cx} cy="0" r="6" className="art-hub" />
              <path d={`M${cx - 6} 0H${cx + 6}`} className="art-spoke" />
            </g>
          </g>
        ))}
      </g>

      <rect x="88" y="30" width="184" height="312" rx="26" className="art-shadow" />
      <rect x="88" y="24" width="184" height="312" rx="26" className="art-surface" />
      <rect x="150" y="34" width="60" height="8" rx="4" className="art-chrome" />
      <circle cx="118" cy="70" r="14" className="art-tint" />
      <path d="M118 78l-7-7a4 4 0 0 1 7-5a4 4 0 0 1 7 5z" className="art-on-tint" />
      <rect x="140" y="62" width="70" height="7" rx="3.5" className="art-ink" />
      <rect x="140" y="74" width="44" height="5" rx="2.5" className="art-ink-soft" />
      <path d="M100 96H260" className="art-axis" />

      <g className="art-rise" style={d(300)}>
        <rect x="102" y="106" width="156" height="66" rx="12" className="art-bubble-bot" />
        <rect x="114" y="116" width="54" height="5" rx="2.5" className="art-ink-soft" />
        <path d="M112 150H140L148 132L158 164L168 140L174 150H248" pathLength={1} className="art-pulse-line art-draw" style={d(500)} />
      </g>
      <g className="art-rise" style={d(700)}>
        <rect x="102" y="182" width="74" height="56" rx="12" className="art-bubble-bot" />
        <rect x="112" y="192" width="34" height="5" rx="2.5" className="art-ink-soft" />
        <rect x="112" y="206" width="44" height="12" rx="3" className="art-tint" />
        <rect x="112" y="224" width="28" height="5" rx="2.5" className="art-ink-soft" />
      </g>
      <g className="art-rise" style={d(850)}>
        <rect x="184" y="182" width="74" height="56" rx="12" className="art-bubble-bot" />
        <rect x="194" y="192" width="34" height="5" rx="2.5" className="art-ink-soft" />
        <rect x="194" y="206" width="36" height="12" rx="3" className="art-ink" />
        <rect x="194" y="224" width="40" height="5" rx="2.5" className="art-ink-soft" />
      </g>
      <g className="art-rise" style={d(1000)}>
        <rect x="102" y="248" width="156" height="56" rx="12" className="art-bubble-bot" />
        {[22, 30, 18, 36, 28, 40, 32].map((h, i) => (
          <rect key={i} x={114 + i * 20} y={294 - h} width="10" height={h} rx="3" className={`art-grow ${i === 5 ? "art-tint" : "art-tint-soft"}`} style={d(1200 + i * 70)} />
        ))}
      </g>
      <rect x="150" y="316" width="60" height="5" rx="2.5" className="art-chrome" />
    </Frame>
  );
}

/* CRAS Homes: real-estate listing search with filter pills and home cards. */
function CrasHomesArt() {
  const cards = [72, 240, 408];
  const house = (cx: number, kind: number) => {
    if (kind === 0)
      return (
        <>
          <rect x={cx - 30} y="160" width="60" height="46" className="art-house" />
          <path d={`M${cx - 38} 164L${cx} 134L${cx + 38} 164Z`} className="art-tint art-roof" />
          <rect x={cx - 7} y="184" width="14" height="22" rx="2" className="art-tint-soft" />
          <rect x={cx + 12} y="172" width="12" height="12" rx="2" className="art-window" />
        </>
      );
    if (kind === 1)
      return (
        <>
          <rect x={cx - 26} y="146" width="52" height="60" className="art-house" />
          <rect x={cx - 31} y="138" width="62" height="10" rx="2" className="art-tint art-roof" />
          {[0, 1].flatMap((r) =>
            [0, 1].map((c) => <rect key={`${r}${c}`} x={cx - 18 + c * 24} y={156 + r * 20} width="12" height="12" rx="2" className="art-window" />),
          )}
          <rect x={cx - 6} y="192" width="12" height="14" rx="2" className="art-tint-soft" />
        </>
      );
    return (
      <>
        <rect x={cx - 40} y="170" width="80" height="36" className="art-house" />
        <path d={`M${cx - 46} 172L${cx - 22} 148H${cx + 22}L${cx + 46} 172Z`} className="art-tint art-roof" />
        <rect x={cx - 30} y="180" width="16" height="12" rx="2" className="art-window" />
        <rect x={cx + 14} y="180" width="16" height="12" rx="2" className="art-window" />
        <rect x={cx - 7} y="186" width="14" height="20" rx="2" className="art-tint-soft" />
      </>
    );
  };
  return (
    <Frame label="Illustration: CRAS Homes property listings with search, filters and home cards">
      <Window>
        <rect x="72" y="72" width="296" height="30" rx="15" className="art-row" />
        <circle cx="91" cy="86" r="6" className="art-glass" />
        <path d="M95.5 90.5L100 95" className="art-glass" />
        <rect x="108" y="84" width="120" height="5" rx="2.5" className="art-ink-soft" />
        <rect x="380" y="74" width="60" height="26" rx="13" className="art-tint art-pop" style={d(300)} />
        <rect x="394" y="85" width="32" height="5" rx="2.5" className="art-on-tint" />
        {[448, 516].map((x, i) => (
          <g key={x} className="art-pop" style={d(400 + i * 100)}>
            <rect x={x} y="74" width="60" height="26" rx="13" className="art-pill" />
            <rect x={x + 14} y="85" width="32" height="5" rx="2.5" className="art-ink-soft" />
          </g>
        ))}
        {cards.map((x, i) => {
          const cx = x + 80;
          return (
            <g key={x} className="art-rise" style={d(500 + i * 160)}>
              <rect x={x} y="116" width="160" height="200" rx="10" className="art-card" />
              <rect x={x + 8} y="124" width="144" height="94" rx="7" className="art-sky" />
              <circle cx={x + 128} cy="144" r="9" className="art-sun" />
              <circle cx={x + 24} cy="196" r="10" className="art-tree" />
              <g className="art-drop" style={d(800 + i * 160)}>
                {house(cx, i)}
              </g>
              <rect x={x + 8} y="206" width="144" height="12" className="art-lawn" />
              {i === 1 && <rect x={x + 16} y="132" width="38" height="13" rx="6.5" className="art-tint" />}
              <rect x={x + 12} y="230" width="96" height="8" rx="4" className="art-ink" />
              <rect x={x + 12} y="246" width="124" height="5" rx="2.5" className="art-ink-soft" />
              <rect x={x + 12} y="258" width="76" height="5" rx="2.5" className="art-ink-soft" />
              <rect x={x + 12} y="280" width="58" height="20" rx="10" className="art-tint-soft" />
              <rect x={x + 22} y="288" width="38" height="4" rx="2" className="art-tint" />
              <path
                d={`M${x + 140} 296c-6-4-10-7-10-11a4.5 4.5 0 0 1 10-2a4.5 4.5 0 0 1 10 2c0 4-4 7-10 11z`}
                className={i === 1 ? "art-tint art-pop" : "art-heart"}
                style={i === 1 ? d(1500) : undefined}
              />
            </g>
          );
        })}
      </Window>
    </Frame>
  );
}

/* Fallback for any project without its own illustration: an editor window with code lines. */
function GenericArt({ title }: { title: string }) {
  const lines = [120, 180, 90, 210, 150, 70, 190, 130];
  return (
    <Frame label={`Illustration for ${title}`}>
      <Window>
        {lines.map((w, i) => (
          <g key={i} className="art-rise" style={d(300 + i * 90)}>
            <rect x="72" y={86 + i * 26} width="16" height="6" rx="3" className="art-ink-soft" />
            <rect x={100 + (i % 3) * 20} y={86 + i * 26} width={w} height="6" rx="3" className={i % 3 === 0 ? "art-tint" : "art-ink"} />
          </g>
        ))}
      </Window>
    </Frame>
  );
}

const arts: Record<string, () => ReactNode> = {
  trashtrek: TrashTrekArt,
  icast: IcastArt,
  "toda-max": TodaMaxArt,
  "cras-homes": CrasHomesArt,
};

export function ProjectArt({ slug, title }: { slug: string; title: string }) {
  const Art = arts[slug];
  return Art ? <Art /> : <GenericArt title={title} />;
}
