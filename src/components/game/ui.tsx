import type { ReactNode } from "react";
import { content, type CastId } from "@/game/content";

/** Character artwork slot: shows the art from the content file, or a labelled frame to fill later. */
export function Portrait({ who, className = "h-24 w-24" }: { who: CastId; className?: string }) {
  const c = content.cast[who];
  if (c.art) return <img src={c.art} alt={c.name} className={`${className} shrink-0 border-[3px] border-ink object-cover`} />;
  return (
    <div role="img" aria-label={`Artwork placeholder: ${c.name}`} className={`${className} placeholder-frame flex shrink-0 flex-col items-center justify-center p-1 text-center`}>
      <span className="text-[10px] font-bold uppercase leading-tight">Add artwork</span>
      <span className="font-display text-sm leading-tight">{c.name}</span>
    </div>
  );
}

export function PhotoSlot({ src, caption, focus = "50% 50%", className = "aspect-square w-full" }: { src: string; caption: string; focus?: string; className?: string }) {
  return (
    <figure className="panel -rotate-1 p-2">
      {src ? <img src={src} alt={caption} draggable={false} style={{ objectPosition: focus }} className={`${className} object-cover`} /> : (
        <div role="img" aria-label="Photo placeholder" className={`${className} placeholder-frame flex items-center justify-center text-center text-xs font-bold uppercase`}>Add photo</div>
      )}
      <figcaption className="pt-2 text-center font-hand text-xl leading-tight">{caption}</figcaption>
    </figure>
  );
}

export function Speech({ who, children }: { who: CastId; children: ReactNode }) {
  const c = content.cast[who];
  const hasPortrait = Boolean(c.art);
  return (
    <div className={`kz-rise grid items-start gap-3 ${hasPortrait ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-1"}`}>
      {hasPortrait && <Portrait who={who} />}
      <div className="panel relative rounded-2xl p-3">
        <div className="font-display text-lg text-pop-purple">{c.name}</div>
        <div className="text-xs italic text-muted-foreground">{c.role}</div>
        <p className="mt-1 text-base font-bold">{children}</p>
      </div>
    </div>
  );
}

export function SceneShell({ episode, title, onClose, children, calm = false }: { episode: string; title: string; onClose: () => void; children: ReactNode; calm?: boolean }) {
  return (
    <div className={`fixed inset-0 z-40 overflow-y-auto ${calm ? "bg-night" : "halftone"} kz-rise`}>
      <header className="sticky top-0 z-10 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 border-b-[3px] border-ink bg-pop-yellow px-3 py-2 text-ink">
        <div className="min-w-0">
          <div className="text-xs font-bold uppercase tracking-widest">{episode}</div>
          <h1 className="truncate font-display text-2xl leading-none">{title}</h1>
        </div>
        <button onClick={onClose} className="btn-pop shrink-0 bg-paper text-sm">← Back to map</button>
      </header>
      <div className="mx-auto max-w-3xl space-y-4 p-4 pb-16">{children}</div>
    </div>
  );
}

/** Built-in picture used for a puzzle until a real photo is added. */
export function placeholderArt(emoji: string, label: string, a: string, b: string) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='${a}'/><stop offset='1' stop-color='${b}'/></linearGradient></defs><rect width='300' height='300' fill='url(#g)'/><circle cx='60' cy='60' r='90' fill='#fff' opacity='.18'/><circle cx='260' cy='250' r='110' fill='#000' opacity='.12'/><path d='M0 220 Q80 170 150 215 T300 200 V300 H0Z' fill='#fff' opacity='.25'/><text x='150' y='175' font-size='120' text-anchor='middle'>${emoji}</text><text x='150' y='262' font-size='20' font-weight='bold' text-anchor='middle' font-family='sans-serif' fill='#fff'>${label}</text><text x='150' y='284' font-size='12' text-anchor='middle' font-family='sans-serif' fill='#fff'>your photo goes here</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
