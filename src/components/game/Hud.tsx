import { useState } from "react";
import { content } from "@/game/content";
import { ACHIEVEMENTS, progressPercent } from "@/game/progress";
import { TOTALS, useGame } from "@/game/store";
import { LOCATIONS } from "@/game/world";
import { sfx } from "@/game/sound";

export function Hud({ onZoom, onHome }: { onZoom: (f: number) => void; onHome: () => void }) {
  const { save, update, reset } = useGame();
  const [open, setOpen] = useState(false);
  const pct = progressPercent(save, TOTALS);
  return (
    <>
      <div className="panel pointer-events-auto absolute left-2 top-2 z-20 w-[min(15rem,60vw)] p-2">
        <div className="truncate font-display text-xl leading-none text-pop-purple">{content.gameTitle}</div>
        <div className="truncate text-[11px] font-bold uppercase tracking-wider">{content.subtitle}</div>
        <div className="mt-1.5 h-3 border-2 border-ink bg-paper" role="progressbar" aria-label="Story progress" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full bg-pop-pink transition-all" style={{ width: `${pct}%` }} />
        </div>
        <div className="mt-1 flex justify-between gap-2 text-xs font-bold">
          <span data-testid="sprite-counter">🌱 Korobi {save.sprites.length}/{TOTALS.sprites}</span>
          <span>🗺️ {save.visited.length}/{TOTALS.locations}</span>
          <span>{pct}%</span>
        </div>
      </div>
      <div className="pointer-events-auto absolute right-2 top-2 z-20 flex flex-col gap-2">
        <button aria-label="Open journal" className="btn-pop bg-pop-yellow" onClick={() => { sfx.click(); setOpen(true); }}>🏆</button>
        <button aria-label={save.muted ? "Turn sound on" : "Turn sound off"} className="btn-pop bg-paper" onClick={() => update((s) => ({ ...s, muted: !s.muted }))}>{save.muted ? "🔇" : "🔊"}</button>
        <button aria-label="Zoom in" className="btn-pop bg-paper" onClick={() => onZoom(1.4)}>＋</button>
        <button aria-label="Zoom out" className="btn-pop bg-paper" onClick={() => onZoom(1 / 1.4)}>－</button>
        <button aria-label="Show whole town" className="btn-pop bg-paper" onClick={onHome}>⌂</button>
      </div>
      {open && (
        <div className="pointer-events-auto fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-3" onClick={() => setOpen(false)}>
          <div className="panel kz-pop max-h-[90vh] w-full max-w-md overflow-y-auto p-4" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Journal">
            <h2 className="font-display text-3xl text-pop-purple">Journal</h2>
            <h3 className="mt-2 font-display text-xl">Achievements</h3>
            <ul className="space-y-1.5">
              {ACHIEVEMENTS.map((a) => { const got = save.achievements.includes(a.id); return (
                <li key={a.id} className={`grid grid-cols-[auto_minmax(0,1fr)] gap-2 border-2 border-ink p-1.5 ${got ? "bg-pop-yellow" : "opacity-55"}`}>
                  <span className="text-2xl">{got ? a.icon : "❔"}</span>
                  <span><b className="block leading-tight">{a.name}</b><span className="text-xs">{a.desc}</span></span>
                </li>); })}
            </ul>
            <h3 className="mt-3 font-display text-xl">Places visited</h3>
            <ul className="grid grid-cols-2 gap-x-2 text-sm font-bold">
              {LOCATIONS.map((l) => <li key={l.id} className={save.visited.includes(l.id) ? "" : "opacity-45"}>{save.visited.includes(l.id) ? "✅" : "⬜"} {l.name}</li>)}
            </ul>
            <div className="mt-4 flex flex-wrap justify-between gap-2">
              <button className="btn-pop bg-pop-red text-sm text-paper" onClick={() => { if (window.confirm("Erase all progress and start again?")) { reset(); setOpen(false); } }}>Start over</button>
              <button className="btn-pop bg-pop-teal" onClick={() => setOpen(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
