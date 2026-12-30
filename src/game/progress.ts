import type { LocationId } from "./world";

export type Save = {
  started: boolean;
  visited: LocationId[];
  done: string[]; // "mender" | "school" | "studio" | "finale"
  sprites: number[];
  eggs: string[];
  puzzles: string[];
  revealed: string[];
  shop: number[];
  examScore: number | null;
  cutsceneSeen: boolean;
  achievements: string[];
  muted: boolean;
};

export const EMPTY_SAVE: Save = {
  started: false, visited: [], done: [], sprites: [], eggs: [], puzzles: [], revealed: [], shop: [],
  examScore: null, cutsceneSeen: false, achievements: [], muted: false,
};

export const MAIN_ACTIVITIES = ["mender", "school", "studio"] as const;
export const ALLEY_SPRITES_NEEDED = 4;

/** A location is locked until the story reaches it. */
export function lockReason(id: LocationId, s: Save): string | null {
  if (id === "school" && !s.done.includes("mender")) return "Locked — help Josuke restore the broken clues at his house first.";
  if (id === "studio" && !s.done.includes("school")) return "Locked — survive Yukako’s examination at Budogaoka High first.";
  if (id === "alley" && s.sprites.length < ALLEY_SPRITES_NEEDED) return `Locked — the alley only appears to those who have found ${ALLEY_SPRITES_NEEDED} Korobi.`;
  if (id === "square" && !MAIN_ACTIVITIES.every((a) => s.done.includes(a))) return "Locked — finish Josuke’s, Yukako’s and Rohan’s investigations to unlock the final chapter.";
  return null;
}
export const isUnlocked = (id: LocationId, s: Save) => lockReason(id, s) === null;

export const ACHIEVEMENTS = [
  { id: "restorer", name: "Crazy Diamond’s Repair", desc: "Restore every broken memory with Josuke.", icon: "💎" },
  { id: "survivor", name: "Yukako’s Approval", desc: "Finish the boyfriend examination.", icon: "💗" },
  { id: "subject", name: "Heaven’s Door: Open Book", desc: "Read Rohan’s investigation to its final verdict.", icon: "📖" },
  { id: "collector", name: "Harvest Collector", desc: "Find every Harvest clue around Morioh.", icon: "🐞" },
  { id: "explorer", name: "Morioh Local", desc: "Visit every location on the Morioh map.", icon: "🗺️" },
] as const;

export function earnedAchievements(s: Save, totals: { sprites: number; locations: number }): string[] {
  const out: string[] = [];
  if (s.done.includes("mender")) out.push("restorer");
  if (s.done.includes("school")) out.push("survivor");
  if (s.done.includes("studio")) out.push("subject");
  if (totals.sprites > 0 && s.sprites.length >= totals.sprites) out.push("collector");
  if (s.visited.length >= totals.locations) out.push("explorer");
  return out;
}

export function progressPercent(s: Save, totals: { sprites: number; locations: number }): number {
  const main = MAIN_ACTIVITIES.filter((a) => s.done.includes(a)).length / MAIN_ACTIVITIES.length;
  const sprites = totals.sprites ? s.sprites.length / totals.sprites : 0;
  const places = s.visited.length / totals.locations;
  const finale = s.done.includes("finale") ? 1 : 0;
  return Math.round((main * 0.45 + sprites * 0.2 + places * 0.2 + finale * 0.15) * 100);
}

export function ratingFor<T extends { min: number }>(score: number, ratings: T[]): T | undefined {
  return [...ratings].sort((a, b) => b.min - a.min).find((r) => score >= r.min);
}
