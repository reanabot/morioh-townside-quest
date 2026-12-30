import mapAsset from "@/assets/kazenami-town-map.webp.asset.json";
import { content } from "@/game/content";
import { isUnlocked, type Save } from "@/game/progress";
import { EGGS, LAMPS, LOCATIONS, POLAROIDS, SPRITE_SPOTS, WALKERS, WAVES, type Location } from "@/game/world";

const layer = "pointer-events-none absolute inset-0 h-full w-full";
const VB = "0 0 1000 1000";

/** Layer 1: background scenery (the illustrated town). */
export function SceneryLayer() {
  return <img src={content.mapImage || mapAsset.url} alt={`Overhead map of ${content.town}`} draggable={false} fetchPriority="high" className="absolute inset-0 h-full w-full" />;
}


/** Part 4 landmark motion: each hotspot gets a visual cue tied to its actual Morioh event. */
export function LandmarkMotionLayer() {
  return (
    <svg viewBox={VB} className={layer} aria-hidden="true">
      {/* Josuke's Part 4 family home: detached suburban house and garage. */}
      <g transform="translate(690 212)" className="p4-residence">
        <path d="M-38 -3 L0 -30 L38 -3 V27 H-38 Z" fill="#fffdf5" stroke="#211b2b" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-43 -3 L0 -35 L43 -3" fill="none" stroke="#d94b79" strokeWidth="5" strokeLinejoin="round" />
        <rect x="-8" y="5" width="16" height="22" fill="#78bfc0" stroke="#211b2b" strokeWidth="2.5" />
        <rect x="-31" y="3" width="13" height="12" fill="#f2d88b" stroke="#211b2b" strokeWidth="2" />
        <rect x="18" y="3" width="13" height="12" fill="#f2d88b" stroke="#211b2b" strokeWidth="2" />
        <path d="M-46 28 H46" stroke="#211b2b" strokeWidth="3" />
      </g>
      {/* Budogaoka High: school gate and fluttering pennant */}
      <g transform="translate(165 100)" className="p4-school">
        <path d="M-39 18 V-13 H39 V18 M-46 18 H46 M-30 -13 V-25 H30 V-13" fill="none" stroke="#211b2b" strokeWidth="4" strokeLinejoin="round" />
        <path d="M-10 -25 V-43 L15 -37 L-10 -31" fill="#d94b79" stroke="#211b2b" strokeWidth="2" className="p4-flag" />
        <path d="M-19 18 V-3 H19 V18" fill="#f2d88b" stroke="#211b2b" strokeWidth="2.5" />
      </g>
      {/* Rohan's home: manga pages flutter in the breeze */}
      <g transform="translate(540 110)" className="p4-pages">
        <path d="M-30 -8 Q-14 -18 0 -7 V20 Q-14 9 -30 17 Z M0 -7 Q14 -18 30 -8 V17 Q14 9 0 20 Z" fill="#fffdf5" stroke="#211b2b" strokeWidth="2.5" />
        <path d="M-22 -1 L-7 -5 M-22 6 L-7 2 M8 -5 L23 -1 M8 2 L23 6" stroke="#211b2b" strokeWidth="1.5" />
        <path d="M-38 -22 l-8 -7 M38 -22 l8 -7" stroke="#d94b79" strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* Kameyu Market: striped awning gently bobs */}
      <g transform="translate(190 490)" className="p4-awning">
        <path d="M-36 -4 L-28 -25 H28 L36 -4 Z" fill="#f2d88b" stroke="#211b2b" strokeWidth="2.5" />
        {[-22,-7,8,23].map((x) => <path key={x} d={`M${x} -24 L${x-3} -4`} stroke="#d94b79" strokeWidth="5" />)}
        <path d="M-30 -4 V19 H30 V-4" fill="#fffdf5" stroke="#211b2b" strokeWidth="2.5" />
        <rect x="-10" y="3" width="20" height="16" fill="#78bfc0" stroke="#211b2b" strokeWidth="2" />
      </g>
      {/* Angelo Rock: the famous landmark has a subtle, eerie pulse */}
      <g transform="translate(580 690)" className="p4-rock">
        <path d="M-34 22 L-28 -8 L-12 -29 L4 -20 L19 -34 L32 -7 L36 22 Z" fill="#85828c" stroke="#211b2b" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-15 -14 L-4 -5 L8 -12 L19 -3" fill="none" stroke="#fffdf5" strokeWidth="2" opacity=".8" />
        <ellipse cx="0" cy="24" rx="42" ry="7" fill="#211b2b" opacity=".2" />
        <circle r="47" fill="none" stroke="#d94b79" strokeWidth="2" className="p4-aura" />
      </g>
      {/* Ghost Girl's Alley: a thin spirit-light curls around the alley entrance */}
      <g transform="translate(255 735)" className="p4-ghost">
        <path d="M-28 28 V-26 H-13 V-4 H13 V-26 H28 V28" fill="none" stroke="#fffdf5" strokeWidth="3" strokeLinecap="round" />
        <path d="M-5 16 C-25 0 8 -3 -3 -20 C-13 -34 13 -38 9 -17 C6 -3 26 -7 18 12" fill="none" stroke="#b9a2e8" strokeWidth="4" strokeLinecap="round" className="p4-wisp" />
        <circle cx="0" cy="-28" r="3" fill="#fffdf5" className="p4-glow" />
      </g>
      {/* Morioh Port: harbour water ripples */}
      <g transform="translate(935 855)" className="p4-port">
        {[0,1,2].map((i) => <path key={i} d={`M-36 ${-12+i*13} q9 -6 18 0 t18 0 t18 0`} fill="none" stroke="#fffdf5" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: `${i*.45}s` }} />)}
        <path d="M-8 -35 V-15 L22 -15 L-8 -35 M-8 -35 L-8 14" fill="none" stroke="#211b2b" strokeWidth="2.5" />
      </g>
      {/* Morioh Station: the station clock ticks above the entrance. */}
      <g transform="translate(500 478)" className="p4-station">
        <path d="M-36 16 V-12 H36 V16 M-43 16 H43 M-29 -12 L0 -28 L29 -12" fill="#fffdf5" stroke="#211b2b" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="0" cy="-15" r="7" fill="#f2d88b" stroke="#211b2b" strokeWidth="2" />
        <path d="M0 -19 V-15 L3 -13" stroke="#211b2b" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M-9 16 V1 H9 V16" fill="#78bfc0" stroke="#211b2b" strokeWidth="2" />
      </g>
      {/* Super Fly: the transmission tower's warning beacon flashes */}
      <g transform="translate(830 340)" className="p4-tower">
        <path d="M0 -42 L-28 35 H28 Z M-20 9 H20 M-14 -8 H14 M-8 -25 H8 M-28 35 H28" fill="none" stroke="#211b2b" strokeWidth="3" strokeLinejoin="round" />
        <path d="M-18 -8 H18 M-23 8 H23" stroke="#211b2b" strokeWidth="2" />
        <circle cy="-45" r="5" fill="#e65a55" className="p4-beacon" />
      </g>
    </svg>
  );
}

/** Layer 2: roads and environmental objects — lamps, water, drifting cloud shadows. */
export function AmbientLayer() {
  return (
    <svg viewBox={VB} className={layer} aria-hidden>
      {WAVES.map(([x, y], i) => <path key={i} className="kz-wave fill-none stroke-paper" style={{ animationDelay: `${i * 0.4}s` }} strokeWidth="2.2" strokeLinecap="round" d={`M${x},${y} q8,-5 16,0 t16,0`} />)}
      {LAMPS.map(([x, y], i) => (
        <g key={i} className="kz-lamp" style={{ animationDelay: `${(i * 1.3) % 5}s`, animationDuration: `${4 + (i % 4)}s` }}>
          <circle cx={x} cy={y} r="9" className={i > 13 ? "fill-pop-red" : "fill-pop-yellow"} opacity="0.35" />
          <circle cx={x} cy={y} r="3" className="fill-paper" />
        </g>
      ))}
      {[120, 480, 800].map((y, i) => <ellipse key={y} className="kz-cloud fill-ink" style={{ animationDelay: `${-i * 24}s` }} cx="0" cy={y} rx="140" ry="60" opacity="0.1" />)}
    </svg>
  );
}


/** Character Polaroids pinned around the town map. */
export function PolaroidLayer() {
  return (
    <svg viewBox={VB} className={layer} aria-hidden="true">
      {POLAROIDS.map((p) => (
        <g key={p.id} transform={`translate(${p.x} ${p.y}) rotate(${p.rotate} 36 44)`}>
          <rect x="0" y="0" width="72" height="88" rx="1.5" fill="#fffdf5" stroke="#211b2b" strokeWidth="2.2" />
          <rect x="5" y="5" width="62" height="60" fill="#e8e0d2" />
          <image href={p.image} x="5" y="5" width="62" height="60" preserveAspectRatio="xMidYMid slice" />
          <text x="36" y="78" textAnchor="middle" fill="#211b2b" style={{ fontFamily: "var(--font-display)", fontSize: 9, letterSpacing: 0.8 }}>{p.name}</text>
          <path d="M27 0 L45 0 L43 7 L29 7 Z" fill="#f2d88b" opacity="0.9" />
        </g>
      ))}
    </svg>
  );
}

/** Layer 4: townsfolk walking the streets (click one to hear them). */
export function CharacterLayer({ onTalk }: { onTalk: (line: string) => void }) {
  return (
    <svg viewBox={VB} className={layer}>
      {WALKERS.map((w, i) => (
        <g key={i} className="pointer-events-auto cursor-pointer" role="button" aria-label="Talk to a passer-by" onClick={() => onTalk(content.walkerLines[i % content.walkerLines.length] ?? "…")}>
          <animateMotion dur={`${w.dur}s`} repeatCount="indefinite" rotate="auto" path={w.path} />
          <circle r="12" fill="transparent" />
          <ellipse cx="0" cy="9" rx="7" ry="3" className="fill-ink" opacity="0.2" />
          <g className="kz-person-legs" fill="none" stroke="#211b2b" strokeWidth="2.4" strokeLinecap="round">
            <path d="M-2 3 L-4 10" className="kz-leg-a" />
            <path d="M2 3 L5 10" className="kz-leg-b" />
          </g>
          <path d="M-4 -3 Q-6 -1 -5 5 L5 5 Q6 -1 4 -3 L2 -5 H-2 Z" className={`${w.coat} stroke-ink`} strokeWidth="1.3" />
          <g className="kz-person-arms" fill="none" stroke="#211b2b" strokeWidth="2" strokeLinecap="round">
            <path d="M-4 -2 L-7 3" className="kz-arm-a" />
            <path d="M4 -2 L7 3" className="kz-arm-b" />
          </g>
          <path d="M-4 -8 Q-4 -13 0 -13 Q5 -13 5 -8 L4 -3 Q0 0 -4 -3 Z" fill="#f1c6a6" stroke="#211b2b" strokeWidth="1.2" />
          <path d="M-5 -8 Q-6 -15 1 -15 Q7 -14 5 -7 L2 -9 L-2 -8 L-4 -5 Z" className={`${w.hair} stroke-ink`} strokeWidth="1.2" />
        </g>
      ))}
      <g opacity="0.9"><animateMotion dur="34s" repeatCount="indefinite" rotate="auto" path="M-40,960 Q300,880 520,950 T1040,900" /><path d="M-8,0 Q-4,-6 0,0 Q4,-6 8,0" className="fill-none stroke-paper" strokeWidth="2.4" strokeLinecap="round" /></g>
    </svg>
  );
}

/** Layer 5: collectible Harvest hiding around town. */
export function CollectibleLayer({ save, onCollect }: { save: Save; onCollect: (i: number) => void }) {
  return (
    <svg viewBox={VB} className={layer}>
      {SPRITE_SPOTS.map(([x, y], i) => save.sprites.includes(i) ? null : (
        <g key={i} transform={`translate(${x} ${y})`} className="kz-sprite pointer-events-auto" role="button" aria-label={`Harvest ${i + 1}`} onClick={() => onCollect(i)}>
          <circle r="16" fill="transparent" />
          <g className="body" style={{ animationDelay: `${i * 0.17}s` }}>
            <path d="M0,-9 q-5,-7 -1,-10 q3,3 1,10 M0,-9 q6,-5 9,-2 q-4,4 -9,2" className="fill-pop-green stroke-ink" strokeWidth="1" />
            <ellipse cy="0" rx="8.5" ry="8" className="fill-pop-yellow stroke-ink" strokeWidth="1.6" />
            <path d="M-6,3 h12 M-5,6 h10" className="stroke-pop-pink" strokeWidth="1.3" />
            <circle cx="-3" cy="-2" r="1.5" className="fill-ink" /><circle cx="3" cy="-2" r="1.5" className="fill-ink" />
          </g>
        </g>
      ))}
    </svg>
  );
}

/** Layer 6: interactive hotspots, labels and hidden Easter eggs. */
export function HotspotLayer({ save, onEnter, onEgg }: { save: Save; onEnter: (l: Location) => void; onEgg: (id: string) => void }) {
  return (
    <svg viewBox={VB} className={layer}>
      {EGGS.map((e) => <circle key={e.id} cx={e.x} cy={e.y} r={e.r} className="kz-egg pointer-events-auto" role="button" aria-label={`Something odd (${e.id})`} onClick={() => onEgg(e.id)} />)}
      {LOCATIONS.map((l) => {
        const open = isUnlocked(l.id, save); const seen = save.visited.includes(l.id);
        const w = l.name.length * 6.4 + 34;
        return (
          <g key={l.id} className="kz-hotspot pointer-events-auto" role="button" tabIndex={0} aria-label={`${open ? "Enter" : "Locked:"} ${l.name}`}
            onClick={() => onEnter(l)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") onEnter(l); }}>
            <circle cx={l.x} cy={l.y} r={l.r} className="pulse fill-none stroke-paper" strokeWidth="2" />
            <circle cx={l.x} cy={l.y} r={l.r} className={`ring stroke-ink ${open ? (seen ? "fill-pop-teal" : "fill-pop-yellow") : "fill-ink"}`} fillOpacity={open ? 0.14 : 0.45} strokeWidth="3.5" />
            <g className="label">
              <g transform={`translate(${l.x} ${l.y - l.r - 6})`}>
                <rect x={-w / 2} y="-22" width={w} height="22" rx="4" className={`${open ? "fill-pop-yellow" : "fill-paper"} stroke-ink`} strokeWidth="2.5" />
                <text y="-6.5" textAnchor="middle" className="fill-ink" style={{ fontFamily: "var(--font-display)", fontSize: 12.5, letterSpacing: 0.6 }}>{open ? l.icon : "🔒"} {l.name}</text>
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
