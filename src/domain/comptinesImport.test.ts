import { describe, expect, it } from "vitest";
import { previewComptines } from "./comptinesImport";

const sample = {
  title: "Test", notes: "Note de montage",
  beats: [
    { label: "Couplet", start_sec: 0, end_sec: 6, summary: "Début" },
    { label: "Refrain", start_sec: 6, end_sec: 8, summary: "Fin" },
  ],
  images: [
    { id: "c1", timestamp_sec: 0, beat_label: "Couplet", prompt: "Plan large", scene: "Ouverture", variants: [{ id: "a", prompt: "Autre angle", angle_note: "Contrechamp" }] },
    { id: "c2", timestamp_sec: 4, beat_label: "Couplet", prompt: "Suite" },
    { id: "r1", timestamp_sec: 6, beat_label: "Refrain", prompt: "Fin", negative_prompts: "Texte" },
  ],
};

describe("adaptateur Comptines", () => {
  it("importe deux scènes avec trois plans, pas quatre, et préserve les prompts", async () => {
    const preview = await previewComptines(sample, "project-1");
    expect(preview.storyboard.description).toBe("Note de montage");
    expect(preview.scenes).toHaveLength(2);
    expect(preview.shots).toHaveLength(3);
    expect(preview.shots[0].storyboardSource?.variants[0].prompt).toBe("Autre angle");
    expect(preview.shots[2].storyboardSource?.negativePrompt).toBe("Texte");
    expect(preview.storyboard.sequence?.shots.map(({ start, end }) => [start, end])).toEqual([[0, 100], [100, 150], [150, 200]]);
    const duplicate = await previewComptines(JSON.parse(JSON.stringify(sample)), "project-1");
    expect(duplicate.storyboard.id).toBe(preview.storyboard.id);
    expect((await previewComptines(sample, "project-2")).storyboard.id).not.toBe(preview.storyboard.id);
  });

  it("signale un début sans image et une scène sans image dans l’aperçu", async () => {
    const preview = await previewComptines({
      ...sample, images: [{ ...sample.images[1], timestamp_sec: 1 }],
    }, "test");
    expect(preview.warnings).toEqual(expect.arrayContaining([
      expect.stringContaining("début de"), expect.stringContaining("Aucune image"),
    ]));
  });

  it("refuse les doublons, les recouvrements et les plans orphelins", async () => {
    await expect(previewComptines({ ...sample, images: [sample.images[0], sample.images[0]] }, "test")).rejects.toThrow("d’image dupliqué");
    await expect(previewComptines({ ...sample, beats: [sample.beats[0], sample.beats[0]] }, "test")).rejects.toThrow("scène dupliqué");
    await expect(previewComptines({ ...sample, beats: [sample.beats[0], { ...sample.beats[1], start_sec: 3 }] }, "test")).rejects.toThrow("chevauchement");
    await expect(previewComptines({ ...sample, images: [{ ...sample.images[0], beat_label: "absente" }] }, "test")).rejects.toThrow("Scène inconnue");
    await expect(previewComptines({ ...sample, images: [{ ...sample.images[0], timestamp_sec: 6 }] }, "test")).rejects.toThrow("Minutage");
    await expect(previewComptines({
      ...sample,
      images: [sample.images[0], { ...sample.images[1], timestamp_sec: 0 }],
    }, "test")).rejects.toThrow("Minutage");
  });
});
