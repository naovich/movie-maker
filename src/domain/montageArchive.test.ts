import { strFromU8, unzipSync } from "fflate";
import { describe, expect, it, vi } from "vitest";
import { previewComptines } from "./comptinesImport";
import { archiveMontage } from "./montageArchive";
import { buildMontage } from "./montageExport";

describe("archive de montage", () => {
  it("sépare les prompts du montage OTIO et produit le même ZIP à des dates différentes", async () => {
    const draft = await previewComptines({
      title: "Test", beats: [{ label: "Couplet", start_sec: 0, end_sec: 3 }],
      images: [{
        id: "image", beat_label: "Couplet", timestamp_sec: 0, prompt: "Un château éclairé",
        negative_prompts: "Éviter le flou\net le bruit",
        variants: [{ id: "v1", prompt: "Gros plan" }],
      }],
    }, "projet-test");
    const [shot] = draft.shots;
    const bundle = buildMontage({
      title: draft.storyboard.title,
      sequence: draft.storyboard.sequence!,
      plans: [{
        sceneId: draft.scenes[0].id, shotId: shot.id, title: shot.title, mediaId: "image-test",
        notes: "Note indépendante",
        prompt: shot.storyboardSource?.prompt, negativePrompt: shot.storyboardSource?.negativePrompt,
        variants: shot.storyboardSource?.variants,
      }],
      assets: new Map([["image-test", { fileName: "still.png", size: 2 }]]),
    });
    const media = new Map([["image-test", new Uint8Array([5, 6])]]);
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(new Date(2026, 0, 1));
      const first = archiveMontage(bundle, media);
      vi.setSystemTime(new Date(2026, 6, 5));
      expect(archiveMontage(bundle, media)).toEqual(first);

      const files = unzipSync(first);
      expect(Object.keys(files)).toEqual(["sequence.otio", "manifest.json", "media/001.png"]);
      expect(files["media/001.png"]).toEqual(media.get("image-test"));
      const manifest = JSON.parse(strFromU8(files["manifest.json"]));
      expect(manifest.shots[0]).toMatchObject({
        shotId: shot.id, notes: "Note indépendante",
        prompt: "Un château éclairé", negativePrompt: "Éviter le flou\net le bruit",
        variants: [{ id: "v1", prompt: "Gros plan" }],
      });
      const otio = strFromU8(files["sequence.otio"]);
      expect(otio).not.toContain("Un château éclairé");
      expect(otio).not.toContain("Éviter le flou");
      expect(otio).toContain("media/001.png");
      expect(() => archiveMontage(bundle, new Map())).toThrow("introuvable");
    } finally {
      vi.useRealTimers();
    }
  });
});
