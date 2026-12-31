import { useEffect, useRef, useState } from "react";
import { content } from "@/game/content";
import { ACHIEVEMENTS, lockReason } from "@/game/progress";
import { GameProvider, TOTALS, addOnce, useGame } from "@/game/store";
import { LOCATIONS, SPRITE_SPOTS, type Location, type LocationId } from "@/game/world";
import { sfx } from "@/game/sound";
import { Hud } from "./Hud";
import { MapView, type MapHandle } from "./MapView";
import { AmbientLayer, CharacterLayer, CollectibleLayer, HotspotLayer, PolaroidLayer, SceneryLayer } from "./MapLayers";
import { PhotoSlot, SceneShell, Speech } from "./ui";
import { RestoreGame } from "./scenes/RestoreGame";
import { ExamGame } from "./scenes/ExamGame";
import { Manuscript } from "./scenes/Manuscript";
import { Alley, Coast, Park, ShopList, SuperFly } from "./scenes/SideScenes";
import { FinalChapter } from "./scenes/FinalChapter";

function TitleCard({ episode, title, onDone }: { episode: string; title: string; onDone: () => void }) {
  useEffect(() => { const t = window.setTimeout(onDone, 1900); return () => window.clearTimeout(t); }, [onDone]);
  return (
    <button onClick={onDone} aria-label="Skip title card" className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-ink text-center">
      <div className="speedlines absolute -inset-20 opacity-60" />
      <div className="kz-rise relative bg-pop-yellow px-4 py-1 font-display text-2xl tracking-widest text-ink">{episode}</div>
      <div className="kz-slam relative mt-3 px-4 font-display text-5xl leading-none text-pop-pink [text-shadow:4px_4px_0_var(--paper)] sm:text-7xl">{title}</div>
    </button>
  );
}

function Scene({ id }: { id: LocationId }) {
  switch (id) {
    case "mender": return <RestoreGame />;
    case "school": return <ExamGame />;
    case "studio": return <Manuscript />;
    case "store": return <ShopList />;
    case "alley": return <Alley />;
    case "park": return <Park />;
    case "coast": return <Coast />;
    case "square": return <FinalChapter />;
    case "tower": return <SuperFly />;
  }
}

function GameInner() {
  const { save, ready, update, newAchievement, clearAchievement } = useGame();
  const map = useRef<MapHandle>(null);
  const [scene, setScene] = useState<Location | null>(null);
  const [card, setCard] = useState<{ episode: string; title: string } | null>(null);
  const [flash, setFlash] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);
  const [surprise, setSurprise] = useState<number | null>(null);
  const [cut, setCut] = useState<number | null>(null);
  const busy = useRef(false);

  useEffect(() => { if (!bubble) return; const t = window.setTimeout(() => setBubble(null), 5200); return () => window.clearTimeout(t); }, [bubble]);
  useEffect(() => { if (!newAchievement) return; const t = window.setTimeout(clearAchievement, 4200); return () => window.clearTimeout(t); }, [newAchievement, clearAchievement]);

  const enter = async (l: Location) => {
    if (busy.current) return;
    const why = lockReason(l.id, save);
    if (why) { sfx.lock(); setBubble(`🔒 ${l.name}: ${why}`); return; }
    busy.current = true; sfx.whoosh();
    await map.current?.flyTo(l.x, l.y, 1.9, 750);
    sfx.impact(); setFlash((f) => f + 1);
    update((s) => ({ ...s, visited: addOnce(s.visited, l.id) }));
    setCard({ episode: l.episode, title: l.title }); setScene(l); busy.current = false;
  };
  const leave = () => { setScene(null); sfx.whoosh(); map.current?.home(); };
  const collect = (i: number) => {
    sfx.collect(); const [x, y] = SPRITE_SPOTS[i] ?? [500, 500];
    void map.current?.flyTo(x, y, 1.6, 450);
    update((s) => ({ ...s, sprites: addOnce(s.sprites, i) })); setSurprise(i);
  };
  const closeSurprise = () => {
    setSurprise(null);
    // Return to the town overview automatically after the Korobi reveal.
    void map.current?.home();
    if (save.sprites.length >= TOTALS.sprites && !save.cutsceneSeen) { setCut(0); sfx.impact(); }
  };

  const sp = surprise === null ? undefined : content.sprites[surprise];
  const panel = cut === null ? undefined : content.cutscene[cut];
  const ach = ACHIEVEMENTS.find((a) => a.id === newAchievement);

  return (
    <main className="fixed inset-0 overflow-hidden bg-ink">
      <MapView ref={map}>
        <SceneryLayer />
        <AmbientLayer />
        <PolaroidLayer />
        <CharacterLayer onTalk={(line) => { sfx.click(); setBubble(`💬 “${line}”`); }} />
        <CollectibleLayer save={save} onCollect={collect} />
        <HotspotLayer save={save} onEnter={(l) => void enter(l)} onEgg={(id) => { sfx.collect(); update((s) => ({ ...s, eggs: addOnce(s.eggs, id) })); setBubble(`✨ ${content.eggs[id as keyof typeof content.eggs]}`); }} />
      </MapView>

      {/* Interface layer */}
      <div className="pointer-events-none absolute inset-0 z-20">
        <Hud onZoom={(f) => map.current?.zoomBy(f)} onHome={() => map.current?.home()} />
        {bubble && <div role="status" className="panel kz-pop pointer-events-auto absolute inset-x-3 bottom-4 mx-auto max-w-lg rounded-2xl p-3 text-center font-bold" onClick={() => setBubble(null)}>{bubble}</div>}
        {ach && <div role="status" className="panel kz-slam absolute left-1/2 top-24 w-[min(22rem,90vw)] -translate-x-1/2 bg-pop-yellow p-3 text-center"><div className="text-xs font-bold uppercase tracking-widest">Achievement unlocked</div><div className="font-display text-2xl">{ach.icon} {ach.name}</div></div>}
      </div>
      {flash > 0 && <div key={flash} className="kz-flash pointer-events-none fixed inset-0 z-30 bg-paper" />}

      {scene && <SceneShell episode={scene.episode} title={`${scene.icon} ${scene.name}`} onClose={leave} calm={scene.id === "square"}><Scene id={scene.id} /></SceneShell>}

      {sp && surprise !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 p-4" onClick={closeSurprise}>
          <div role="dialog" aria-label="Korobi surprise" className="panel kz-pop w-full max-w-sm space-y-2 p-4 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="font-display text-3xl text-pop-pink">Korobi caught!</div>
            <div className="inline-block -rotate-2 border-2 border-ink bg-pop-yellow px-2 font-display">{sp.type}</div>
            {(sp.photo || sp.type === "Photograph") && <PhotoSlot src={sp.photo} caption="" className="aspect-video w-full" />}
            <p className="font-hand text-3xl leading-tight">{sp.text}</p>
            <p className="text-xs font-bold">{save.sprites.length} of {TOTALS.sprites} found</p>
            <button className="btn-pop bg-pop-teal" onClick={closeSurprise}>Keep exploring</button>
          </div>
        </div>
      )}

      {cut !== null && (
        <div className="fixed inset-0 z-[55] flex items-center justify-center bg-ink p-4">
          <div className="w-full max-w-xl space-y-3" role="dialog" aria-label="Cutscene">
            {panel ? (<>
              <div key={cut} className="kz-slam border-[3px] border-paper bg-pop-purple p-3 font-display text-2xl text-paper">{panel.caption}</div>
              <Speech key={`s${cut}`} who={panel.speaker as "keeper" | "stranger"}>{panel.line}</Speech>
              <div className="text-right"><button className="btn-pop bg-pop-yellow" onClick={() => { sfx.impact(); setCut(cut + 1); }}>Next panel →</button></div>
            </>) : (
              <div className="panel kz-pop space-y-2 p-5 text-center">
                <h2 className="font-display text-4xl text-pop-pink">{content.spriteReward.title}</h2>
                <p className="font-hand text-3xl">{content.spriteReward.text}</p>
                <button className="btn-pop bg-pop-teal" onClick={() => { setCut(null); update((s) => ({ ...s, cutsceneSeen: true })); }}>Claim reward</button>
              </div>
            )}
          </div>
        </div>
      )}

      {card && <TitleCard episode={card.episode} title={card.title} onDone={() => setCard(null)} />}

      {ready && !save.started && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/80 p-4">
          <div className="panel kz-pop max-w-md space-y-3 p-5 text-center">
            <div className="inline-block bg-pop-yellow px-3 font-display text-xl tracking-widest">{content.intro.episode}</div>
            <h1 className="font-display text-5xl leading-none text-pop-pink [text-shadow:3px_3px_0_var(--ink)]">{content.gameTitle}:<br />{content.intro.title}</h1>
            <p className="font-bold">{content.intro.text}</p>
            <p className="text-sm">Drag to explore · scroll or pinch to zoom · tap glowing places · find the hidden Korobi 🌱</p>
            <button className="btn-pop bg-pop-pink text-2xl" onClick={() => { update((s) => ({ ...s, started: true })); sfx.fanfare(); setBubble(`💬 ${content.cast.mender.name}: “${content.player}! Over here — the house with the blue roof. Something's broken!”`); const m = LOCATIONS[0]; if (m) void map.current?.flyTo(m.x, m.y, 0.9, 1400); }}>Start the adventure</button>
          </div>
        </div>
      )}
    </main>
  );
}

export function Game() {
  return <GameProvider><GameInner /></GameProvider>;
}
