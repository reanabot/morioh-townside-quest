import { useState } from "react";
import { content } from "@/game/content";
import { ratingFor } from "@/game/progress";
import { addOnce, useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { Speech } from "../ui";

/** Yukako's long black hair lashes across the screen, then spiderweb cracks appear. */
function RibbonWhip() {
  const hairLock = "M-180 150 C40 85 170 92 330 142 C520 202 720 105 1180 58 L1180 278 C760 322 585 385 350 282 C170 202 35 238 -180 315 Z";
  const hairShine = [
    "M-120 176 C90 122 195 135 340 177 C540 235 730 151 1110 105",
    "M-100 224 C95 178 210 190 355 231 C545 285 735 205 1110 160",
  ];
  const cracks = [
    "M500 300 L460 245 L430 190 L390 160 L370 105",
    "M460 245 L390 260 L340 235 L285 245 L240 215",
    "M430 190 L455 130 L440 75 L465 25",
    "M500 300 L560 255 L610 250 L655 205 L710 195",
    "M560 255 L585 315 L640 350 L660 410",
    "M610 250 L635 190 L690 150 L720 95",
    "M500 300 L470 365 L420 405 L390 470 L350 520",
    "M470 365 L520 415 L535 475 L580 530",
    "M500 300 L555 345 L600 390 L665 420 L720 480",
    "M390 160 L335 120 L300 70",
    "M710 195 L770 220 L820 205 L875 240",
  ];
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" data-testid="ribbon-whip" aria-hidden="true">
      <style>{`
        @keyframes yukako-hair-sweep {
          0% { opacity: 0; transform: translateX(-125%) skewX(-13deg); }
          10% { opacity: 1; }
          48% { opacity: 1; transform: translateX(0) skewX(-5deg); }
          70% { opacity: 0; transform: translateX(125%) skewX(8deg); }
          100% { opacity: 0; transform: translateX(125%) skewX(8deg); }
        }
        @keyframes yukako-crack {
          0%, 42% { opacity: 0; stroke-dashoffset: 900; }
          58% { opacity: 1; stroke-dashoffset: 0; }
          100% { opacity: 1; stroke-dashoffset: 0; }
        }
        @keyframes yukako-impact-flash {
          0%, 45%, 100% { opacity: 0; }
          49% { opacity: .75; }
          60% { opacity: .12; }
        }
        .yukako-hair { animation: yukako-hair-sweep .82s cubic-bezier(.2,.8,.25,1) both; transform-box: fill-box; transform-origin: center; }
        .yukako-label { animation: yukako-label-in 1.05s ease-out both; }
        @keyframes yukako-label-in { 0%, 45% { opacity: 0; } 62%, 100% { opacity: 1; } }
        .yukako-cracks { animation: yukako-crack 1.05s ease-out both; }
        .yukako-flash { animation: yukako-impact-flash 1.05s ease-out both; }
      `}</style>
      <div className="yukako-flash absolute inset-0 bg-white" />
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="yukako-hair-gradient" x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0%" stopColor="#29252d" />
            <stop offset="42%" stopColor="#08070b" />
            <stop offset="100%" stopColor="#020204" />
          </linearGradient>
        </defs>
        <g className="yukako-hair" style={{ filter: "drop-shadow(4px 8px 0 rgba(0,0,0,.35))" }}>
          <path d={hairLock} fill="url(#yukako-hair-gradient)" />
          {hairShine.map((d, i) => <path key={i} d={d} fill="none" stroke="#514b58" strokeWidth={i === 0 ? 5 : 2.5} strokeLinecap="round" opacity={i === 0 ? 0.65 : 0.35} />)}
        </g>
        <g className="yukako-cracks" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="900" filter="drop-shadow(2px 2px 0 #09070c)">
          {cracks.map((d, i) => <path key={i} d={d} />)}
        </g>
        <g className="yukako-cracks" fill="none" stroke="#111" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="900">
          {cracks.map((d, i) => <path key={`dark-${i}`} d={d} />)}
        </g>
      </svg>
      <div className="yukako-label absolute inset-x-0 top-[18%] text-center font-display text-5xl text-white [text-shadow:4px_4px_0_#08070b] sm:text-7xl">YUKAKO IS NOT IMPRESSED.</div>
    </div>
  );
}

export function ExamGame() {
  const { update } = useGame();
  const { questions, ratings, intro } = content.exam;
  const [i, setI] = useState(-1);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const q = questions[i];
  const finished = i >= questions.length;

  const pick = (o: number) => {
    if (!q || picked !== null) return;
    setPicked(o);
    if (o === q.answer) { setScore((s) => s + 1); sfx.right(); } else { sfx.wrong(); sfx.yukakoWhip(); }
  };
  const next = () => {
    setPicked(null);
    if (i + 1 >= questions.length) update((s) => ({ ...s, done: addOnce(s.done, "school"), examScore: Math.max(s.examScore ?? 0, score) }));
    setI(i + 1);
  };

  if (i < 0) return (<><Speech who="examiner">{intro}</Speech><div className="text-center"><button className="btn-pop bg-pop-pink text-xl" onClick={() => { sfx.whoosh(); setI(0); }}>Begin the examination</button></div></>);

  if (finished) {
    const r = ratingFor(score, ratings);
    return (
      <div className="panel kz-pop space-y-2 p-5 text-center">
        <div className="text-sm font-bold uppercase tracking-widest">Final score</div>
        <div className="font-display text-7xl text-pop-pink" data-testid="exam-score">{score} / {questions.length}</div>
        <h2 className="font-display text-3xl">{r?.title}</h2>
        <p className="font-bold">{r?.text}</p>
        <button className="btn-pop bg-pop-yellow" onClick={() => { setI(0); setScore(0); }}>Retake the exam</button>
      </div>
    );
  }
  if (!q) return null;
  const wrong = picked !== null && picked !== q.answer;
  return (
    <div className={wrong ? "kz-shake" : ""}>
      {wrong && <RibbonWhip key={i} />}
      <div className="mb-3 flex justify-between font-display text-xl text-paper"><span>Question {i + 1} / {questions.length}</span><span>Score {score}</span></div>
      <Speech who="examiner">{picked === null ? q.q : wrong ? q.wrong : q.right}</Speech>
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {q.options.map((o, k) => (
          <button key={k} disabled={picked !== null} onClick={() => pick(k)}
            className={`btn-pop text-left text-lg ${picked === null ? "bg-paper" : k === q.answer ? "bg-pop-green" : k === picked ? "bg-pop-red text-paper" : "bg-paper"}`}>
            {String.fromCharCode(65 + k)}. {o}
          </button>
        ))}
      </div>
      {picked !== null && (
        <div className="kz-pop mt-4 text-center">
          {!wrong && <div className="font-display text-5xl text-pop-yellow [text-shadow:3px_3px_0_var(--ink)]">✿ CORRECT! ✿</div>}
          <button className="btn-pop relative z-[60] mt-2 bg-pop-yellow text-xl" onClick={next}>{i + 1 >= questions.length ? "See my rating" : "Next question"}</button>
        </div>
      )}
    </div>
  );
}
