import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { content } from "./content";
import { EMPTY_SAVE, earnedAchievements, type Save } from "./progress";
import { LOCATIONS } from "./world";
import { setMuted, sfx } from "./sound";

const KEY = "kazenami-save-v1";
export const TOTALS = { sprites: content.sprites.length, locations: LOCATIONS.length };

type Ctx = { save: Save; ready: boolean; update: (fn: (s: Save) => Save) => void; reset: () => void; newAchievement: string | null; clearAchievement: () => void };
const GameCtx = createContext<Ctx | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [save, setSave] = useState<Save>(EMPTY_SAVE);
  const [ready, setReady] = useState(false);
  const [newAchievement, setNew] = useState<string | null>(null);
  const loaded = useRef(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setSave({ ...EMPTY_SAVE, ...(JSON.parse(raw) as Partial<Save>) });
    } catch { /* fresh start */ }
    loaded.current = true;
    setReady(true);
  }, []);

  useEffect(() => {
    if (!loaded.current || !ready) return;
    setMuted(save.muted);
    try { window.localStorage.setItem(KEY, JSON.stringify(save)); } catch { /* storage full or blocked */ }
    const earned = earnedAchievements(save, TOTALS);
    const fresh = earned.filter((a) => !save.achievements.includes(a));
    if (fresh.length) {
      setSave((s) => ({ ...s, achievements: [...s.achievements, ...fresh] }));
      setNew(fresh[0] ?? null);
      sfx.fanfare();
    }
  }, [save, ready]);

  const update = useCallback((fn: (s: Save) => Save) => setSave(fn), []);
  const reset = useCallback(() => setSave({ ...EMPTY_SAVE }), []);
  const clearAchievement = useCallback(() => setNew(null), []);
  const value = useMemo(() => ({ save, ready, update, reset, newAchievement, clearAchievement }), [save, ready, update, reset, newAchievement, clearAchievement]);
  return <GameCtx.Provider value={value}>{children}</GameCtx.Provider>;
}

export function useGame(): Ctx {
  const c = useContext(GameCtx);
  if (!c) throw new Error("useGame must be used inside GameProvider");
  return c;
}

/** Add a value to a list once. */
export const addOnce = <T,>(list: T[], v: T): T[] => (list.includes(v) ? list : [...list, v]);
