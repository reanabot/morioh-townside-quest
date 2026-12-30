import { useState } from "react";
import { content } from "@/game/content";
import { useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { PhotoSlot, Speech } from "../ui";

/** Department store: the shopping list. */
export function ShopList() {
  const { save, update } = useGame();
  const { items, together, intro } = content.shop;
  return (
    <div className="panel mx-auto max-w-md p-4 font-bold">
      <h2 className="border-b-2 border-dashed border-ink pb-2 text-center font-display text-2xl">{intro}</h2>
      <ul className="divide-y-2 divide-dashed divide-ink">
        {items.map((it, i) => { const on = i === 4 || save.shop.includes(i); return (
          <li key={i} className="py-2">
            <label className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
              <input type="checkbox" className="h-5 w-5 accent-pop-pink" checked={on} disabled={i === 4} onChange={() => { sfx.click(); update((s) => ({ ...s, shop: on ? s.shop.filter((x) => x !== i) : [...s.shop, i] })); }} />
              <span className={on ? "line-through" : ""}>{it.name}{i === 2 || i === 4 ? it.price : ` ${it.price}`}</span>
            </label>
            {on && i !== 4 && <p className="kz-pop ml-7 text-sm text-pop-purple">→ {it.note}</p>}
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
          ) : <div className="kz-pop"><PhotoSlot src={alley.secretPhoto.photo} caption={alley.secretPhoto.caption} /></div>}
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
        <p className="font-bold">Cherry blossom drifts over the river path. Who will you bump into?</p>
        <button className="btn-pop mt-2 bg-pop-pink text-xl" onClick={wander}>Wander the park</button>
        <p className="mt-2 text-xs font-bold">Strangers met: {seen.length} / {encounters.length}</p>
      </div>
      {e && <div key={cur} className="panel kz-pop rounded-2xl p-4"><div className="font-display text-xl text-pop-purple">{e.who}</div><p className="text-lg font-bold">“{e.line}”</p></div>}
      {seen.length >= encounters.length && <div className="kz-pop panel bg-pop-yellow p-4 text-center font-hand text-2xl">🌸 Secret found: {secret}</div>}
    </>
  );
}

/** Lighthouse Point: a message in a bottle. */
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


