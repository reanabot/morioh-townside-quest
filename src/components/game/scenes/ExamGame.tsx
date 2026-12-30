import { useState } from "react";
import { content } from "@/game/content";
import { ratingFor } from "@/game/progress";
import { addOnce, useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { Speech } from "../ui";

/** The examiner's ribbons lash across the whole screen on a wrong answer. */
function RibbonWhip() {
  return (
    <div className="pointer-events-none fixed inset-0 z-50" data-testid="ribbon-whip">
      <div className="kz-flash absolute inset-0 bg-pop-red" />
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="kz-whip absolute inset-0 h-full w-full">
        {["M-50,80 C200,300 400,-80 620,260 S900,520 1080,340", "M1060,60 C760,160 640,520 380,300 S120,120 -60,480", "M-60,560 C260,360 480,640 700,380 S940,60 1070,200"].map((d, i) => (
          <path key={i} d={d} className="fill-none stroke-pop-red" strokeWidth={26 - i * 5} strokeLinecap="round" style={{ animationDelay: `${i * 0.08}s`, filter: "drop-shadow(5px 5px 0 var(--ink))" }} />
        ))}
      </svg>
      <div className="kz-slam absolute inset-0 flex items-center justify-center font-display text-7xl text-paper [text-shadow:5px_5px_0_var(--ink)] sm:text-9xl">WRONG!!</div>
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
    if (o === q.answer) { setScore((s) => s + 1); sfx.right(); } else sfx.wrong();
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
