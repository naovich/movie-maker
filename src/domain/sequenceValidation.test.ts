import { describe, expect, it } from "vitest";
import { emptySequence, shotKey } from "./sequence";
import { inspectSequence } from "./sequenceValidation";

const first = { sceneId: "s", shotId: "1", start: 0, end: 45 };
const second = { sceneId: "s", shotId: "2", start: 45, end: 155 };
const third = { sceneId: "s", shotId: "3", start: 155, end: 300 };
const clips = [first, second, third];
const plans = clips.map((shot) => ({ ...shot, title: `Plan ${shot.shotId}`, mediaAvailable: true }));
const sequence = {
  ...emptySequence(),
  master: { fileName: "audio.wav", format: "WAV", durationSeconds: 12 },
  shots: clips,
};

describe("contrôle de la séquence", () => {
  it.each([[45, 155], [100, 220]])("accepte trois plans couvrant les 300 images (%i, %i)", (cut1, cut2) => {
    expect(inspectSequence({ ...sequence, shots: [
      { ...first, end: cut1 }, { ...second, start: cut1, end: cut2 }, { ...third, start: cut2 },
    ] }, plans)).toEqual([]);
  });

  it("distingue trou involontaire et noir déclaré", () => {
    const changed = { ...sequence, shots: [first, { ...second, start: 50 }, third] };
    expect(inspectSequence(changed, plans)).toMatchObject([
      { severity: "error", message: expect.stringContaining("Trou"), planKey: shotKey(second) },
    ]);
    expect(inspectSequence({ ...changed, intentionalGaps: [{ id: "gap", start: 45, end: 50 }] }, plans)).toEqual([]);
  });

  it("remonte le chevauchement, le média manquant et la durée divergente", () => {
    const changed = { ...sequence, shots: [first, { ...second, start: 40 }, { ...third, end: 295 }] };
    const issues = inspectSequence(changed, [{ ...plans[0], mediaAvailable: false }, { ...plans[1], mediaDurationSeconds: 2 }, plans[2]]);
    expect(issues).toMatchObject([
      { severity: "error", message: expect.stringContaining("média absent"), planKey: shotKey(first) },
      { severity: "warning", message: expect.stringContaining("diffère"), planKey: shotKey(second) },
      { severity: "error", message: expect.stringContaining("Chevauchement"), planKey: shotKey(second) },
      { severity: "error", message: expect.stringContaining("295 images"), planKey: shotKey(third) },
    ]);
  });

  it("signale un plan non renseigné et des bornes invalides", () => {
    expect(inspectSequence({
      ...emptySequence(), shots: [{ ...first, start: 45 }],
      intentionalGaps: [{ id: "bad", start: 8, end: 4 }],
    }, [plans[0], plans[1]])).toMatchObject([
      { severity: "error", message: expect.stringContaining("bornes invalides") },
      { severity: "error", message: expect.stringContaining("renseigner") },
      { severity: "error", message: expect.stringContaining("Noir intentionnel") },
    ]);
  });
});
