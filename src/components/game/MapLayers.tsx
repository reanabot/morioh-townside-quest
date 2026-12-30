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
          <ellipse cx="1" cy="1.5" rx="5" ry="8" className="fill-ink" opacity="0.25" />
          <g className="kz-feet"><rect x="-1" y="-5.5" width="4" height="3" rx="1.5" className="fill-ink" /><rect x="-3" y="2.5" width="4" height="3" rx="1.5" className="fill-ink" /></g>
          <ellipse rx="4.2" ry="7" className={`${w.coat} stroke-ink`} strokeWidth="1.2" />
          <circle r="3.8" className={`${w.hair} stroke-ink`} strokeWidth="1.2" />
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
