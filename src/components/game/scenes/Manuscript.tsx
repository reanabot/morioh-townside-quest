import { useState } from "react";
import { content } from "@/game/content";
import { addOnce, useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { Speech } from "../ui";

function YohaanPortrait({ className }: { className: string }) {
  return (
    <div role="img" aria-label="Dramatic Part 4-inspired manga portrait of Yohaan, with brown skin, straight fluffy dark hair and a cleft chin" className={`${className} shrink-0 overflow-hidden border-[3px] border-ink bg-[#e9d6b7]`}>
      <svg viewBox="0 0 180 180" className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <clipPath id="yohaan-panel-clip"><rect width="180" height="180" /></clipPath>
          <linearGradient id="yohaan-face" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#bd8058" />
            <stop offset=".55" stopColor="#945638" />
            <stop offset="1" stopColor="#60372f" />
          </linearGradient>
          <pattern id="yohaan-dots" width="4" height="4" patternUnits="userSpaceOnUse">
            <circle cx="1" cy="1" r=".7" fill="#171717" opacity=".45" />
          </pattern>
        </defs>
        <g clipPath="url(#yohaan-panel-clip)">
          <rect width="180" height="180" fill="#e9d6b7" />
          <path d="M0 0H180V180H0Z" fill="url(#yohaan-dots)" opacity=".3" />
          <path d="M-20 34L200 4M-20 58L200 28M-20 82L200 52M-20 106L200 76M-20 130L200 100" stroke="#fff" strokeWidth="2" opacity=".42" />
          <path d="M4 180Q15 137 53 126L123 122Q164 139 177 180Z" fill="#28283b" stroke="#171717" strokeWidth="5" />
          <path d="M58 130L89 165L119 128L111 180H68Z" fill="#f3e8d5" stroke="#171717" strokeWidth="3" />
          <path d="M81 148L89 160L97 148L94 180H84Z" fill="#80618c" />
          <path d="M52 57Q50 36 72 30Q103 18 124 45L130 81L120 120Q109 143 87 145Q63 139 54 116L48 84Z" fill="url(#yohaan-face)" stroke="#171717" strokeWidth="4.5" />
          <path d="M49 77Q34 57 48 31L40 19L62 25L57 9L79 22L91 5L100 22L122 13L116 31Q140 40 132 76L124 64L117 77L108 61L99 76L89 60L78 75L68 60L58 77Z" fill="#171923" stroke="#111116" strokeWidth="5" strokeLinejoin="miter" />
          <path d="M46 52L32 40L49 43M64 32L59 16M91 27L91 10M115 33L130 22" fill="none" stroke="#55556b" strokeWidth="3" />
          <path d="M55 83Q67 73 80 81L77 87Q66 84 57 91Z" fill="#211b1c" />
          <path d="M96 81Q110 72 122 82L119 90Q108 84 98 89Z" fill="#211b1c" />
          <path d="M59 91L78 91M99 91L119 91" stroke="#f2c08e" strokeWidth="2" />
          <path d="M84 86L79 109L88 112" fill="none" stroke="#542d27" strokeWidth="3" strokeLinecap="round" />
          <path d="M70 124Q89 132 108 121" fill="none" stroke="#251719" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M85 135Q90 138 94 134" fill="none" stroke="#3e211e" strokeWidth="2" />
          <path d="M49 97Q42 91 46 82M128 96Q137 88 132 78" fill="none" stroke="#171717" strokeWidth="3" />
          <path d="M51 101L61 117L53 121M126 101L116 117L124 121" fill="#6e3d31" opacity=".7" />
          <path d="M13 153L46 135L62 145L68 180M166 153L132 135L117 145L110 180" fill="none" stroke="#d5b46b" strokeWidth="4" />
          <path d="M8 10L30 2M12 21L36 12M148 12L173 2M145 24L172 15" stroke="#171717" strokeWidth="2.5" />
          <text x="12" y="171" fontSize="13" fontWeight="900" fontFamily="serif" fill="#f5d66d" stroke="#171717" strokeWidth="1.4" paintOrder="stroke">ドドド</text>
        </g>
      </svg>
    </div>
  );
}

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
              <YohaanPortrait className="h-28 w-28" />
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
