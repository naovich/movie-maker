import { describe, expect, it } from "vitest";
import { emptySequence, frameToSeconds, sequenceSchema, setShotTiming } from "./sequence";

const shot = { sceneId: "scene", shotId: "shot", start: 5, end: 6 };

describe("séquence versionnée", () => {
  it("supporte une seule image et une cadence fractionnaire exacte", () => {
    const sequence = setShotTiming({ ...emptySequence(), rate: "23.976" }, shot);
    expect(sequenceSchema.parse(sequence)).toEqual(sequence);
    expect(frameToSeconds(24000, sequence.rate)).toBe(1001);
  });

  it("remplace les bornes d’une occurrence sans modifier le même plan dans une autre scène", () => {
    const other = { ...shot, sceneId: "autre-scene" };
    const initial = setShotTiming(setShotTiming(emptySequence(), shot), other);
    const changed = { ...shot, end: 10 };
    expect(setShotTiming(initial, changed).shots).toEqual([other, changed]);
  });

  it("rejette bornes vides, occurrences en double et repères dupliqués", () => {
    expect(sequenceSchema.safeParse({ ...emptySequence(), shots: [{ ...shot, end: 5 }] }).success).toBe(false);
    expect(sequenceSchema.safeParse({ ...emptySequence(), shots: [shot, shot] }).success).toBe(false);
    const marker = { id: "cue", label: "Refrain", frame: 3 };
    expect(sequenceSchema.safeParse({ ...emptySequence(), markers: [marker, marker] }).success).toBe(false);
  });
});
