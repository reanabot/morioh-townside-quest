import { useState } from "react";
import { content } from "@/game/content";
import { useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { PhotoSlot, Speech } from "../ui";

/** Kameyu Market: the shopping list. */
export function ShopList() {
  const { save, update } = useGame();
  const { items, together, intro } = content.shop;
  return (
    <div className="panel mx-auto max-w-md p-4 font-bold">
      <h2 className="border-b-2 border-dashed border-ink pb-2 text-center font-display text-2xl">{intro}</h2>
      <ul className="divide-y-2 divide-dashed divide-ink">
        {items.map((it, i) => { const on = save.shop.includes(i); return (
          <li key={i} className="py-2">
            <label className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
              <input type="checkbox" className="h-5 w-5 accent-pop-pink" checked={on} onChange={() => { sfx.click(); update((s) => ({ ...s, shop: on ? s.shop.filter((x) => x !== i) : [...s.shop, i] })); }} />
              <span className={on ? "line-through" : ""}>{it.name}{i === 2 ? it.price : ` ${it.price}`}</span>
            </label>
            {on && <p className="kz-pop ml-7 text-sm text-pop-purple">→ {it.note}</p>}
          </li>); })}
      </ul>
      <h3 className="mt-3 font-display text-xl text-pop-pink">Things we want to buy together</h3>
      <ul className="list-disc pl-6">{together.map((t) => <li key={t}>{t}</li>)}</ul>
      <p className="mt-3 text-center text-xs">THANK YOU FOR SHOPPING · NO REFUNDS ON BOYFRIENDS</p>
    </div>
  );
}

/** Ghost Girl’s Alley: Reimi’s warning, a hidden message and a choice you should not make. */
export function Alley() {
  const { alley } = content;
  const [pos, setPos] = useState({ x: 60, y: 60 });
  const [peel, setPeel] = useState(0);
  const [boo, setBoo] = useState(false);
  return (
    <>
      <Speech who="reimi">{boo ? alley.surprise : alley.intro}</Speech>
      <div className="relative h-56 touch-none overflow-hidden border-[3px] border-paper bg-ink" data-testid="alley-wall"
        onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setPos({ x: e.clientX - r.left, y: e.clientY - r.top }); }}>
        <p className="absolute inset-0 flex items-center justify-center p-6 text-center font-hand text-3xl text-pop-yellow" style={{ maskImage: `radial-gradient(circle 85px at ${pos.x}px ${pos.y}px, black 35%, transparent 100%)` }}>{alley.hiddenMessage}</p>
        <span className="pointer-events-none absolute text-3xl" style={{ left: pos.x - 14, top: pos.y - 14 }}>🏮</span>
        <span className="absolute bottom-1 left-2 text-xs text-paper/60">Move your lantern across the wall…</span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          {peel < 3 ? (
            <button className="btn-pop w-full bg-paper py-10" style={{ rotate: `${peel * -4}deg` }} onClick={() => { sfx.click(); setPeel(peel + 1); }}>
              A faded poster on the wall<br /><span className="font-body text-xs normal-case">{["It looks loose…", "A corner peels away…", "Something's behind it!"][peel]}</span>
            </button>
          ) : <div className="kz-pop"><PhotoSlot src={alley.secretPhoto.photo} focus={alley.secretPhoto.focus} caption={alley.secretPhoto.caption} /></div>}
        </div>
        <div className="flex items-center justify-center">
          {boo && <div className="kz-flash pointer-events-none fixed inset-0 z-50 bg-paper" />}
          <button className="btn-pop bg-pop-red text-xl text-paper" disabled={boo} onClick={() => { sfx.impact(); setBoo(true); }}>{boo ? "You looked." : "Look behind you"}</button>
        </div>
      </div>
    </>
  );
}

/** Riverside Park: random encounters, and a secret for the persistent. */
export function Park() {
  const { encounters, secret } = content.park;
  const [seen, setSeen] = useState<number[]>([]);
  const [cur, setCur] = useState<number | null>(null);
  const e = cur === null ? undefined : encounters[cur];
  const wander = () => { sfx.whoosh(); let n = Math.floor(Math.random() * encounters.length); if (n === cur) n = (n + 1) % encounters.length; setCur(n); setSeen((s) => (s.includes(n) ? s : [...s, n])); };
  return (
    <>
      <div className="panel p-4 text-center">
        <p className="font-bold">Angelo Rock stands beside Jozenji Road, looking far stranger than the locals seem to find it. Who will you bump into?</p>
        <button className="btn-pop mt-2 bg-pop-pink text-xl" onClick={wander}>Look around Angelo Rock</button>
        <p className="mt-2 text-xs font-bold">Strangers met: {seen.length} / {encounters.length}</p>
      </div>
      {e && <div key={cur} className="panel kz-pop rounded-2xl p-4"><div className="font-display text-xl text-pop-purple">{e.who}</div><p className="text-lg font-bold">“{e.line}”</p></div>}
      {seen.length >= encounters.length && <div className="kz-pop panel bg-pop-yellow p-4 text-center font-hand text-2xl">🌸 Secret found: {secret}</div>}
    </>
  );
}

/** Morioh Port: a message in a bottle. */
export function Coast() {
  const { intro, bottleNote } = content.coast;
  const [pulls, setPulls] = useState(0);
  return (
    <>
      <div className="panel p-4 font-bold">{intro}</div>
      <div className="relative h-52 overflow-hidden border-[3px] border-ink bg-pop-teal">
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-pop-yellow/70 transition-transform duration-700" />
        <div className="absolute inset-x-0 top-0 h-2/3 bg-pop-teal transition-transform duration-700" style={{ transform: `translateY(-${pulls * 22}%)` }}><div className="kz-wave absolute inset-x-0 bottom-0 h-3 bg-paper" /></div>
        <span className="absolute bottom-6 left-1/2 -translate-x-1/2 text-5xl transition-opacity duration-700" style={{ opacity: pulls >= 3 ? 1 : 0.12 }}>🍾</span>
      </div>
      {pulls < 3 ? <div className="text-center"><button className="btn-pop bg-paper text-xl" onClick={() => { sfx.whoosh(); setPulls(pulls + 1); }}>Pull back the waves ({pulls}/3)</button></div>
        : <div className="panel kz-pop mx-auto max-w-sm rotate-1 p-5 text-center font-hand text-3xl">{bottleNote}<div className="mt-2 text-right text-xl">— {content.author}</div></div>}
    </>
  );
}




/** Super Fly: a strange broadcast turns the transmission tower into a little soundtrack memory. */
export function SuperFly() {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="space-y-3">
      <div className="panel overflow-hidden bg-pop-purple p-4 text-center text-paper">
        <p className="font-display text-xs tracking-[0.25em] text-pop-yellow">MORIOH OUTSKIRTS · STAND INCIDENT</p>
        <h2 className="mt-1 font-display text-3xl">SUPER FLY</h2>
        <p className="text-sm font-bold">THE TRANSMISSION TOWER</p>
        <svg viewBox="0 0 240 210" role="img" aria-label="Stylised transmission tower" className="mx-auto mt-3 h-48 w-full max-w-xs">
          <path d="M120 12 L42 192 M120 12 L198 192 M42 192 H198 M68 132 H172 M85 91 H155 M101 52 H139 M55 160 H185 M72 124 L168 124 M87 91 L153 91 M103 52 L137 52" fill="none" stroke="#fffdf5" strokeWidth="4" strokeLinejoin="round" />
          <path d="M120 12 L120 192 M42 192 L168 124 M198 192 L72 124 M68 132 L155 52 M172 132 L85 52" fill="none" stroke="#f4d66b" strokeWidth="2.5" />
          <path d="M25 192 H215" stroke="#fffdf5" strokeWidth="3" />
          <path d="M35 38 Q120 4 205 38 M50 55 Q120 25 190 55" fill="none" stroke="#f4d66b" strokeWidth="2" strokeDasharray="5 5" />
          <text x="120" y="207" fill="#fffdf5" fontSize="9" textAnchor="middle" letterSpacing="2">SUPER FLY</text>
        </svg>
      </div>
      <div className="panel p-4">
        <p className="font-bold">Toyohiro Kanedaichi still lives inside this strange transmission tower, which is itself the Stand Super Fly. But something unusual has happened: the tower has picked up a familiar song and started broadcasting it across Morioh.</p>
        <p className="mt-2 text-sm">The signal keeps returning to one track. Maybe Super Fly has decided this one's staying in the airwaves.</p>
      </div>
      <div className="panel space-y-3 p-4 text-center">
        <p className="font-display text-xs tracking-[0.2em] text-pop-purple">A RECORD CAUGHT IN THE SIGNAL</p>
        <div className="relative mx-auto w-fit">
          <div className={`flex h-44 w-44 items-center justify-center rounded-full border-[5px] border-ink bg-[repeating-radial-gradient(circle,#17131f_0px,#17131f_3px,#393044_4px,#17131f_6px)] shadow-xl ${playing ? "animate-spin" : ""}`} style={playing ? { animationDuration: "3s" } : undefined}>
            <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-ink bg-pop-yellow text-center text-[9px] font-black leading-tight text-ink">
              Y + R<br />OUR SONG
            </div>
          </div>
          {playing && <div aria-hidden="true" className="pointer-events-none absolute -inset-x-8 -inset-y-7">
            <svg className="music-note music-note-one" viewBox="0 0 48 64" aria-hidden="true"><path d="M29 4v38c0 8-8 13-16 10S7 41 14 37c4-2 8-2 12 0V9z" fill="#8b35d6" stroke="#21152d" strokeWidth="4" strokeLinejoin="round"/><path d="M29 10v34c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V15l18-5v29c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V5z" fill="#a85cf0" stroke="#21152d" strokeWidth="3" strokeLinejoin="round"/></svg>
            <svg className="music-note music-note-two" viewBox="0 0 48 64" aria-hidden="true"><path d="M29 4v38c0 8-8 13-16 10S7 41 14 37c4-2 8-2 12 0V9z" fill="#8b35d6" stroke="#21152d" strokeWidth="4" strokeLinejoin="round"/><path d="M29 10v34c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V15l18-5v29c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V5z" fill="#a85cf0" stroke="#21152d" strokeWidth="3" strokeLinejoin="round"/></svg>
            <svg className="music-note music-note-three" viewBox="0 0 48 64" aria-hidden="true"><path d="M29 4v38c0 8-8 13-16 10S7 41 14 37c4-2 8-2 12 0V9z" fill="#8b35d6" stroke="#21152d" strokeWidth="4" strokeLinejoin="round"/><path d="M29 10v34c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V15l18-5v29c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V5z" fill="#a85cf0" stroke="#21152d" strokeWidth="3" strokeLinejoin="round"/></svg>
            <svg className="music-note music-note-four" viewBox="0 0 48 64" aria-hidden="true"><path d="M29 4v38c0 8-8 13-16 10S7 41 14 37c4-2 8-2 12 0V9z" fill="#8b35d6" stroke="#21152d" strokeWidth="4" strokeLinejoin="round"/><path d="M29 10v34c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V15l18-5v29c0 8-8 13-16 10-7-3-6-11 0-15 4-3 9-3 13-1V5z" fill="#a85cf0" stroke="#21152d" strokeWidth="3" strokeLinejoin="round"/></svg>
          </div>}
        </div>
        <h3 className="font-display text-2xl text-ink">Unplanned</h3>
        <p className="text-sm font-bold text-ink/70">Clara La San · the song on our frequency</p>
        {!playing ? (
          <button className="btn-pop bg-pop-yellow text-xl" onClick={() => setPlaying(true)}>▶ Play our song</button>
        ) : (
          <button className="btn-pop bg-paper text-lg" onClick={() => setPlaying(false)}>■ Stop the record</button>
        )}
        {playing && (
          <div className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0" aria-hidden="true">
            <iframe
              title="Unplanned by Clara La San — audio"
              src="https://www.youtube-nocookie.com/embed/dOVPqP9tR4Q?autoplay=1&controls=0&modestbranding=1&rel=0"
              className="h-px w-px"
              allow="autoplay; encrypted-media"
              tabIndex={-1}
            />
          </div>
        )}
        <p className="text-xs text-ink/60">Tap play to tune into the official audio.</p>
      </div>
    </div>
  );
}
