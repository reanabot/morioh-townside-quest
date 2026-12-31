import { useEffect, useMemo, useRef, useState } from "react";
import { content } from "@/game/content";
import { addOnce, useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { PhotoSlot, Speech, placeholderArt } from "../ui";

const N = 3;
const COLORS: [string, string][] = [["#ff5fa2", "#7b3fe4"], ["#35c9c0", "#2b5fd9"], ["#ffcf3f", "#ff6b4a"]];
type Puzzle = (typeof content.restore.puzzles)[number];
type Piece = { id: number; x: number; y: number; locked: boolean };

function Board({ puzzle, index, onSolved }: { puzzle: Puzzle; index: number; onSolved: () => void }) {
  const S = useMemo(() => Math.min(330, window.innerWidth - 56), []);
  const c = S / N;
  const [a, b] = COLORS[index % COLORS.length] ?? ["#ff5fa2", "#7b3fe4"];
  const img = puzzle.photo || placeholderArt(puzzle.emoji, puzzle.title, a, b);
  // Fit the photo to the square frame by cropping around its focus point — never by stretching it.
  const [ratio, setRatio] = useState(1);
  useEffect(() => { const i = new Image(); i.onload = () => { if (i.naturalHeight) setRatio(i.naturalWidth / i.naturalHeight); }; i.src = img; }, [img]);
  const [fx = 50, fy = 50] = puzzle.focus.split(" ").map((v) => parseFloat(v));
  const bw = S * Math.max(1, ratio), bh = S * Math.max(1, 1 / ratio);
  const ox = (bw - S) * (fx / 100), oy = (bh - S) * (fy / 100);
  const [pieces, setPieces] = useState<Piece[]>(() => Array.from({ length: N * N }, (_, id) => ({ id, x: Math.random() * (S - c), y: S + 14 + Math.random() * c * 0.7, locked: false })));
  const [burst, setBurst] = useState(false);
  const grab = useRef<{ id: number; dx: number; dy: number } | null>(null);
  const area = useRef<HTMLDivElement>(null);

  const move = (e: React.PointerEvent) => {
    const g = grab.current, r = area.current?.getBoundingClientRect(); if (!g || !r) return;
    const x = e.clientX - r.left - g.dx, y = e.clientY - r.top - g.dy;
    setPieces((ps) => ps.map((p) => (p.id === g.id ? { ...p, x, y } : p)));
  };
  const drop = () => {
    const g = grab.current; grab.current = null; if (!g) return;
    setPieces((ps) => {
      const next = ps.map((p) => {
        if (p.id !== g.id) return p;
        const tx = (p.id % N) * c, ty = Math.floor(p.id / N) * c;
        if (Math.abs(p.x - tx) < c * 0.4 && Math.abs(p.y - ty) < c * 0.4) { sfx.snap(); return { ...p, x: tx, y: ty, locked: true }; }
        return p;
      });
      if (next.every((p) => p.locked) && !ps.every((p) => p.locked)) { setBurst(true); sfx.impact(); window.setTimeout(() => { sfx.fanfare(); onSolved(); }, 1700); }
      return next;
    });
  };

  return (
    <div className={burst ? "kz-shake" : ""}>
      <p className="mb-2 text-center font-bold text-paper">Drag each piece of “{puzzle.object}” back into the frame.</p>
      <div ref={area} data-testid="puzzle-area" className="relative mx-auto touch-none" style={{ width: S, height: S + c * 1.9 }} onPointerMove={move} onPointerUp={drop} onPointerCancel={drop}>
        <div className="absolute left-0 top-0 border-[3px] border-dashed border-paper bg-ink/40" style={{ width: S, height: S, backgroundImage: `url("${img}")`, backgroundSize: "cover", backgroundPosition: puzzle.focus, backgroundBlendMode: "luminosity", opacity: 0.55 }} />
        {pieces.map((p) => (
          <div key={p.id} data-testid={`piece-${p.id}`} data-locked={p.locked}
            onPointerDown={(e) => { if (p.locked || burst) return; const r = e.currentTarget.getBoundingClientRect(); grab.current = { id: p.id, dx: e.clientX - r.left, dy: e.clientY - r.top }; e.currentTarget.setPointerCapture(e.pointerId); sfx.click(); }}
            className={`absolute ${p.locked ? "" : "cursor-grab shadow-[3px_3px_0_var(--ink)]"} ${burst ? "" : "border-2 border-ink"}`}
            style={{ width: c, height: c, left: p.x, top: p.y, zIndex: p.locked ? 1 : grab.current?.id === p.id ? 9 : 5, backgroundImage: `url("${img}")`, backgroundSize: `${bw}px ${bh}px`, backgroundPosition: `-${ox + (p.id % N) * c}px -${oy + Math.floor(p.id / N) * c}px`, transition: p.locked ? "left .15s, top .15s" : "none", rotate: p.locked ? "0deg" : `${((p.id * 37) % 14) - 7}deg` }} />
        ))}
        {burst && (
          <div className="pointer-events-none absolute inset-0 z-20">
            <div className="kz-flash absolute -inset-10 bg-paper" />
            <div className="speedlines absolute -inset-10 opacity-80" />
            {["DORARARARA!", "DORARARARA!", "DORARARARA!!", "GOOD AS NEW!"].map((t, i) => (
              <span key={i} className="kz-pop absolute font-display text-4xl text-pop-yellow [text-shadow:3px_3px_0_var(--ink)]" style={{ left: `${[6, 52, 20, 12][i]}%`, top: `${[8, 22, 44, 66][i]}%`, animationDelay: `${i * 0.28}s`, rotate: `${[-12, 9, -5, 4][i]}deg` }}>{t}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function RestoreGame() {
  const { save, update } = useGame();
  const { puzzles, finalMemory, intro } = content.restore;
  const [active, setActive] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<number | null>(null);
  const allDone = puzzles.every((p) => save.puzzles.includes(p.id));
  const current = active === null ? undefined : puzzles[active];

  if (current && active !== null && revealed === null)
    return <Board key={current.id} puzzle={current} index={active} onSolved={() => { update((s) => ({ ...s, puzzles: addOnce(s.puzzles, current.id) })); setRevealed(active); }} />;

  const shown = revealed === null ? undefined : puzzles[revealed];
  if (shown) return (
    <div className="kz-pop mx-auto max-w-sm space-y-3 text-center">
      <h2 className="font-display text-4xl text-pop-yellow [text-shadow:3px_3px_0_var(--ink)]">Restored: {shown.title}</h2>
      <PhotoSlot src={shown.photo} focus={shown.focus} caption={shown.message} />
      <button className="btn-pop bg-pop-yellow" onClick={() => { setRevealed(null); setActive(null); if (puzzles.every((p) => save.puzzles.includes(p.id))) update((s) => ({ ...s, done: addOnce(s.done, "mender") })); }}>Continue</button>
    </div>
  );

  return (
    <>
      <Speech who="mender">{allDone ? "You did it! Every memory, good as new. And look — one of them was never broken at all." : intro}</Speech>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {puzzles.map((p, i) => { const solved = save.puzzles.includes(p.id); return (
          <button key={p.id} onClick={() => { sfx.whoosh(); setActive(i); }} className={`btn-pop ${solved ? "bg-pop-green" : "bg-paper"} p-3 text-left`}>
            <span className={`block text-5xl ${solved ? "" : "-rotate-6 grayscale"}`}>{p.emoji}</span>
            <span className="block text-xl">{p.object}</span>
            <span className="block font-body text-xs font-bold normal-case tracking-normal">{solved ? `Restored — ${p.title}` : "Broken — tap to mend"}</span>
          </button>); })}
      </div>
      {allDone && (
        <div className="kz-pop mx-auto max-w-sm space-y-2 text-center">
          <h2 className="font-display text-4xl text-pop-yellow [text-shadow:3px_3px_0_var(--ink)]">★ {finalMemory.title} ★</h2>
          <PhotoSlot src={finalMemory.photo} focus={finalMemory.focus} caption={finalMemory.message} />
        </div>
      )}
    </>
  );
}
