import { describe, expect, it } from "vitest";
import { EMPTY_SAVE, earnedAchievements, isUnlocked, ratingFor } from "@/game/progress";

describe("game progression", () => {
  it("keeps the final chapter locked until the three main activities are done", () => {
    expect(isUnlocked("square", EMPTY_SAVE)).toBe(false);
    expect(isUnlocked("square", { ...EMPTY_SAVE, done: ["mender", "school"] })).toBe(false);
    expect(isUnlocked("square", { ...EMPTY_SAVE, done: ["mender", "school", "studio"] })).toBe(true);
  });
  it("opens the story locations in order", () => {
    expect(isUnlocked("mender", EMPTY_SAVE)).toBe(true);
    expect(isUnlocked("school", EMPTY_SAVE)).toBe(false);
    expect(isUnlocked("school", { ...EMPTY_SAVE, done: ["mender"] })).toBe(true);
  });
  it("awards the collector achievement only when every sprite is found", () => {
    const totals = { sprites: 3, locations: 8 };
    expect(earnedAchievements({ ...EMPTY_SAVE, sprites: [0, 1] }, totals)).not.toContain("collector");
    expect(earnedAchievements({ ...EMPTY_SAVE, sprites: [0, 1, 2] }, totals)).toContain("collector");
  });
  it("picks the highest rating the score reaches", () => {
    const r = [{ min: 5, t: "S" }, { min: 3, t: "B" }, { min: 0, t: "D" }];
    expect(ratingFor(4, r)?.t).toBe("B");
    expect(ratingFor(5, r)?.t).toBe("S");
  });
});
