import { describe, expect, it } from "vitest";
import { buildMontage, masterKey } from "./montageExport";
import { emptySequence } from "./sequence";
import type { MontageInput } from "./montageExport";

function fixture(midpoint: number): MontageInput {
  return {
    title: "Test", sequence: {
      ...emptySequence(),
      master: { fileName: "audio.wav", format: "WAV", durationSeconds: 12 },
      markers: [{ id: "m", label: "Repère", frame: midpoint }],
      shots: [
        { sceneId: "s", shotId: "a", start: 0, end: midpoint },
        { sceneId: "s", shotId: "b", start: midpoint, end: 300 },
      ],
    },
    plans: [
      { sceneId: "s", shotId: "a", title: "Plan A", mediaId: "shared", notes: "Indication de montage" },
      { sceneId: "s", shotId: "b", title: "Plan B", mediaId: "shared", mediaDurationSeconds: 30 },
    ],
    assets: new Map([
      [masterKey, { fileName: "audio.wav", size: 32 }],
      ["shared", { fileName: "Image.PNG", size: 64 }],
    ]),
  };
}

describe("export FilmCraft", () => {
  it.each([45, 100])("préserve cadence, durée, repère à %d et média partagé", (midpoint) => {
    const { otio, manifest } = buildMontage(fixture(midpoint));
    expect(otio.tracks.children.map(({ kind }) => kind)).toEqual(["Video", "Audio"]);
    expect(otio.tracks.markers[0].marked_range.start_time).toMatchObject({ rate: 25, value: midpoint });
    expect(manifest.durationFrames).toBe(300);
    expect(manifest.media.map((item) => item.path)).toEqual(["media/001.png", "media/002.wav"]);
    expect(manifest.shots.map(({ mediaId }) => mediaId)).toEqual(["shared", "shared"]);
    expect(manifest.shots[0].notes).toBe("Indication de montage");
  });

  it("affiche un noir explicite et ne crée pas de piste audio sans maître", () => {
    const f = fixture(45);
    f.sequence.master = undefined;
    f.sequence.intentionalGaps = [{ id: "noir", start: 45, end: 50 }];
    f.sequence.shots[1].start = 50;
    f.sequence.shots.push({ sceneId: "retirée", shotId: "c", start: 0, end: 1 });
    const output = buildMontage(f);
    expect(output.otio.tracks.children).toHaveLength(1);
    expect(output.otio.tracks.children[0].children).toMatchObject([
      { OTIO_SCHEMA: "Clip.1" }, { OTIO_SCHEMA: "Gap.1" }, { OTIO_SCHEMA: "Clip.1" },
    ]);
  });

  it("bloque les exports incomplets et les repères hors séquence", () => {
    const f = fixture(45);
    expect(() => buildMontage({ ...f, plans: [] })).toThrow("Aucun plan");
    expect(() => buildMontage({ ...f, assets: new Map() })).toThrow("média absent");
    expect(() => buildMontage({ ...f, assets: new Map([["shared", { fileName: "Plan.png", size: 8 }]]) })).toThrow("audio maître");
    expect(() => buildMontage({ ...f, assets: new Map([...f.assets, ["shared", { fileName: "sans extension", size: 8 }]]) })).toThrow("extension");
    f.sequence.markers[0].frame = 301;
    expect(() => buildMontage(f)).toThrow("après la fin");
  });
});
