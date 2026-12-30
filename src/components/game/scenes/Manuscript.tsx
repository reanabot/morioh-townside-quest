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
      <div className="panel p-3" data-testid="manga-page">
        <div className="mb-2 flex items-end justify-between border-b-[3px] border-ink pb-1">
          <h2 className="font-display text-3xl">{page.title}</h2>
          <span className="text-xs font-bold">PAGE {n + 1} / {pages.length}</span>
        </div>
        <div className={`grid gap-2 ${last ? "grid-cols-1" : "grid-cols-2"}`}>
          {n === 0 && <div className="col-span-2 flex items-center gap-3 border-[3px] border-ink bg-pop-teal p-2"><Portrait who="player" className="h-28 w-28" /><p className="font-display text-2xl leading-tight">The subject: {content.player}. Drawn from life. He would not stop moving.</p></div>}
          {page.panels.map((p, k) => { const open = save.revealed.includes(`${n}-${k}`); return (
            <button key={k} onClick={() => !open && reveal(k)} aria-label={open ? p.label : `Reveal panel: ${p.label}`}
              className={`relative min-h-32 border-[3px] border-ink p-3 text-left ${k === page.panels.length - 1 && page.panels.length % 2 ? "col-span-full" : ""} ${open ? "bg-paper" : "speedlines cursor-pointer bg-ink text-paper"}`}>
              <span className="inline-block -rotate-2 border-2 border-ink bg-pop-yellow px-1.5 font-display text-ink">{p.label}</span>
              {open ? <p className="kz-pop mt-2 rounded-2xl border-2 border-ink bg-paper p-2 text-lg font-bold">{p.reveal}</p> : <p className="mt-3 font-display text-2xl">Tap to ink this panel…</p>}
            </button>); })}
        </div>
      </div>
      <div className="flex justify-between">
        <button className="btn-pop bg-paper" disabled={n === 0} onClick={() => { sfx.whoosh(); setN(n - 1); }}>← Previous page</button>
        <button className="btn-pop bg-pop-yellow" disabled={last} onClick={() => { sfx.whoosh(); setN(n + 1); }}>Next page →</button>
      </div>
    </>
  );
}
