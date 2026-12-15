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

  it("préserve format, caméra, décor, participants et identifiant source sans ajouter de plan", async () => {
    const source = {
      ...sample, style: "Papier découpé", aspect_ratio: "9:16",
      beats: [{ ...sample.beats[0], importance: "forte" }, sample.beats[1]],
      images: [
        {
          ...sample.images[0],
          style_overrides: "Couleurs froides",
          camera: { shot: "wide", angle: "high", lens: "24mm" },
          environment: { time_of_day: "dawn", lighting: "soft" },
          characters: [{ name: "Guide", action: "waves" }],
          variants: [{ id: "a", prompt: "Autre angle", angle_note: "Contrechamp", camera: { angle: "low" }, extra: "ignoré" }],
        },
        sample.images[1],
        sample.images[2],
      ],
    };
    const preview = await previewComptines(source, "project-1");
    expect(preview.shots).toHaveLength(3);
    expect(preview.shots[0].aspectRatio).toBe("9:16");
    expect(preview.shots[0].storyboardSource?.metadata).toEqual({
      imageId: "c1", aspectRatio: "9:16", style: "Papier découpé",
      styleOverrides: "Couleurs froides", beatImportance: "forte",
      camera: { shot: "wide", angle: "high", lens: "24mm" },
      environment: { time_of_day: "dawn", lighting: "soft" },
      characters: [{ name: "Guide", action: "waves" }],
    });
    expect(preview.shots[0].storyboardSource?.variants[0].camera).toEqual({ angle: "low" });
    expect(preview.warnings).toContain("Champs non importés : variante.extra.");
    // Exact same storyboard remains deduplicated against imports done before this metadata support.
    expect(preview.storyboard.id).toBe((await previewComptines(sample, "project-1")).storyboard.id);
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
