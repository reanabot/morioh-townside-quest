import { useEffect, useState } from "react";
import { content } from "@/game/content";
import { addOnce, useGame } from "@/game/store";
import { sfx } from "@/game/sound";
import { PhotoSlot } from "../ui";

const List = ({ title, items }: { title: string; items: string[] }) => (
  <section className="rounded-xl border border-paper/30 bg-paper/10 p-4">
    <h3 className="font-display text-xl tracking-wide text-pop-yellow">{title}</h3>
    <ul className="mt-1 space-y-1 font-hand text-2xl leading-snug">{items.map((t) => <li key={t}>· {t}</li>)}</ul>
  </section>
);

/** The emotional conclusion — the chaos calms down into four quiet chapters. */
export function FinalChapter() {
  const { update } = useGame();
  const f = content.finale;
  const [step, setStep] = useState(0);
  const tabs = ["Our 2026", "Things I love about you", "Our 2027", "The final letter"];
  useEffect(() => { if (step === 3) { sfx.chime(); update((s) => ({ ...s, done: addOnce(s.done, "finale") })); } }, [step, update]);
  return (
    <div className="text-paper">
      <nav className="mb-4 flex flex-wrap justify-center gap-2">
        {tabs.map((t, i) => <button key={t} onClick={() => setStep(i)} className={`rounded-full border border-paper/50 px-3 py-1 text-sm font-bold ${i === step ? "bg-paper text-ink" : ""}`}>{t}</button>)}
      </nav>
      <div key={step} className="kz-rise space-y-4">
        <h2 className="text-center font-hand text-5xl text-pop-yellow">{tabs[step]}</h2>
        {step === 0 && (<>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">{f.year2026.photos.map((p, i) => <PhotoSlot key={i} src={p.photo} focus={p.focus} caption={p.caption} />)}</div>
          <List title="Favourite memories" items={f.year2026.memories} /><List title="Funny moments" items={f.year2026.funny} /><List title="Relationship highlights" items={f.year2026.highlights} />
        </>)}
        {step === 1 && (<><List title="The first things I noticed" items={f.love.compliments} /><List title="The little things" items={f.love.littleThings} /><List title="Getting to know you" items={f.love.admire} /><List title="Who you are to me now" items={f.love.notice} /></>)}
        {step === 2 && (<><List title="Future dates" items={f.year2027.dates} /><List title="Places to visit" items={f.year2027.places} /><List title="Things to do together" items={f.year2027.activities} /><List title="Things to look forward to" items={f.year2027.lookingForward} /></>)}
        {step === 3 && (
          <div className="relative">
            <div className="pointer-events-none absolute -inset-8 z-10 overflow-visible" aria-hidden>
              {[
                ["-3%", "2%", "bg-pop-pink", "8rem", 0],
                ["88%", "0%", "bg-pop-yellow", "9rem", 0.35],
                ["-5%", "48%", "bg-pop-teal", "7rem", 0.7],
                ["92%", "55%", "bg-pop-pink", "8rem", 1.05],
                ["18%", "92%", "bg-pop-yellow", "6rem", 1.4],
                ["76%", "94%", "bg-pop-teal", "7rem", 1.75],
                ["48%", "-8%", "bg-pop-pink", "6rem", 2.1],
                ["52%", "62%", "bg-pop-yellow", "5rem", 2.45],
              ].map(([l, t, c, size, delay], i) => (
                <span
                  key={i}
                  className={`absolute rounded-full opacity-0 [mask-image:repeating-conic-gradient(black_0_3deg,transparent_3deg_12deg)]`}
                  style={{
                    left: l,
                    top: t,
                    width: size,
                    height: size,
                    backgroundColor: c === "bg-pop-pink" ? "hsl(var(--pop-pink))" : c === "bg-pop-yellow" ? "hsl(var(--pop-yellow))" : "hsl(var(--pop-teal))",
                    animation: `kz-firework 2.8s ${delay}s ease-out infinite`,
                  }}
                />
              ))}
            </div>
            <article className="relative mx-auto max-w-xl rounded-sm bg-paper p-6 font-hand text-2xl leading-relaxed text-ink shadow-2xl" data-testid="final-letter">
              <p className="text-3xl">{f.letter.greeting}</p>
              {f.letter.paragraphs.map((p) => <p key={p} className="mt-3">{p}</p>)}
              <p className="mt-5 text-3xl">{f.letter.closing}</p>
              <p className="mt-3 text-right text-3xl">— {content.author}</p>
            </article>
          </div>
        )}
        <div className="flex justify-center gap-3 pt-2">
          {step > 0 && <button className="rounded-full border border-paper/50 px-4 py-1.5 font-bold" onClick={() => setStep(step - 1)}>← Back</button>}
          {step < 3 && <button className="rounded-full bg-pop-yellow px-4 py-1.5 font-bold text-ink" onClick={() => setStep(step + 1)}>Continue →</button>}
        </div>
      </div>
    </div>
  );
}
