import { useState } from "react";
import { content } from "@/game/content";
import { addOnce, useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { Portrait, Speech } from "../ui";

export function Manuscript() {
  const { save, update } = useGame();
  const pages = content.manuscript.pages;
  const [n, setN] = useState(0);
  const page = pages[n];
  if (!page) return null;
  const last = n === pages.length - 1;
  const reveal = (k: number) => {
    sfx.impact();
    update((s) => ({ ...s, revealed: addOnce(s.revealed, `${n}-${k}`), done: last ? addOnce(s.done, "studio") : s.done }));
  };

  return (
    <>
      <Speech who="artist">{page.narration}</Speech>
      <div className="relative overflow-hidden border-[5px] border-ink bg-paper p-3 shadow-[8px_8px_0_#171717]" data-testid="manga-page">
        <div className="pointer-events-none absolute inset-0 opacity-[0.13]" style={{ backgroundImage: "radial-gradient(#171717 0.8px, transparent 0.8px)", backgroundSize: "5px 5px" }} />
        <div className="relative">
          <div className="mb-2 flex items-center justify-between border-b-4 border-ink pb-1 font-mono text-[10px] font-black uppercase tracking-[0.2em]">
            <span>Morioh Monthly · Rohan Kishibe Special</span>
            <span>岸辺露伴</span>
          </div>
          <div className="relative mb-3 overflow-hidden border-[4px] border-ink bg-ink px-3 py-4 text-paper">
            <div className="pointer-events-none absolute inset-0 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 7px, #fff 8px 9px)" }} />
            <div className="relative flex items-end justify-between gap-2">
              <div>
                <p className="mb-1 font-mono text-[10px] font-black tracking-[0.3em] text-pop-yellow">HEAVEN’S DOOR · CASE FILE 001</p>
                <h2 className="font-display text-3xl leading-[0.95] sm:text-4xl">{page.title}</h2>
              </div>
              <span className="shrink-0 -rotate-6 border-[3px] border-pop-yellow px-2 py-1 text-center font-mono text-xs font-black leading-tight text-pop-yellow">ROHAN<br/>ARCHIVE</span>
            </div>
            <span className="absolute -bottom-3 right-20 rotate-[-12deg] font-display text-4xl font-black text-white/20">ドドド</span>
          </div>

          <div className="mb-3 flex items-center justify-between border-y-2 border-ink py-1 font-mono text-[10px] font-black uppercase tracking-widest">
            <span>Diamond is Unbreakable · Original manuscript</span>
            <span>Page {n + 1} / {pages.length}</span>
          </div>

          {n === 0 && (
            <div className="relative mb-3 grid grid-cols-[auto_1fr] items-center gap-3 overflow-hidden border-[4px] border-ink bg-pop-teal p-2">
              <Portrait who="player" className="h-28 w-28 border-[3px] border-ink" />
              <div className="relative">
                <span className="font-mono text-[10px] font-black uppercase tracking-widest">Subject under investigation</span>
                <p className="font-display text-2xl leading-tight">The subject: {content.player}. Drawn from life. He would not stop moving.</p>
                <span className="absolute -right-1 -top-3 rotate-12 font-display text-3xl font-black text-ink/20">!!</span>
              </div>
            </div>
          )}

          <div className={`grid gap-2 ${last ? "grid-cols-1" : "grid-cols-2"}`}>
            {page.panels.map((p, k) => {
              const open = save.revealed.includes(`${n}-${k}`);
              const wide = (k === page.panels.length - 1 && page.panels.length % 2 === 1) || (last && k === page.panels.length - 1);
              return (
                <button
                  key={k}
                  onClick={() => !open && reveal(k)}
                  aria-label={open ? p.label : `Reveal panel: ${p.label}`}
                  className={`group relative min-h-40 overflow-hidden border-[4px] border-ink p-3 text-left transition-transform duration-150 active:scale-[0.985] ${wide ? "col-span-full" : ""} ${open ? "bg-paper text-ink" : "speedlines cursor-pointer bg-ink text-paper hover:-translate-y-0.5"}`}
                >
                  {open ? (
                    <>
                      <div className="pointer-events-none absolute inset-0 opacity-[0.12]" style={{ backgroundImage: "radial-gradient(#171717 0.9px, transparent 0.9px)", backgroundSize: "6px 6px" }} />
                      <div className="relative">
                        <div className="mb-2 flex items-start justify-between gap-2">
                          <span className="inline-block -rotate-2 border-2 border-ink bg-pop-yellow px-2 py-1 font-display text-sm font-black text-ink">{p.label}</span>
                          <span className="font-mono text-[10px] font-black">INKED ✓</span>
                        </div>
                        <p className="kz-pop border-l-4 border-ink bg-white/70 p-2 text-base font-bold leading-snug sm:text-lg">{p.reveal}</p>
                      </div>
                    </>
                  ) : (
                    <div className="relative flex min-h-32 flex-col justify-between">
                      <span className="inline-block w-fit -rotate-2 border-2 border-ink bg-pop-yellow px-2 py-1 font-display text-sm font-black text-ink">{p.label}</span>
                      <div className="flex items-end justify-between gap-2">
                        <p className="font-display text-2xl leading-none">Tap to reveal<br/>the truth…</p>
                        <span className="-rotate-12 font-display text-4xl font-black text-pop-yellow">ドン!</span>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between border-t-4 border-ink pt-2 font-mono text-[10px] font-black uppercase tracking-widest">
            <span>Property of Rohan Kishibe</span>
            <span>Turn the page →</span>
          </div>
        </div>
      </div>
      <div className="flex justify-between gap-2">
        <button className="btn-pop bg-paper" disabled={n === 0} onClick={() => { sfx.whoosh(); setN(n - 1); }}>← Previous page</button>
        <button className="btn-pop bg-pop-yellow" disabled={last} onClick={() => { sfx.whoosh(); setN(n + 1); }}>Next page →</button>
      </div>
    </>
  );
}
