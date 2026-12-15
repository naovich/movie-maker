import { describe, expect, it } from "vitest";
import { remapProjectExport } from "./projectGraph";
import { emptySequence, setShotTiming } from "./sequence";
import { parseProjectExport } from "./projectExportSchema";

const validExport = {
  version: "1.0.0",
  exportDate: "2026-01-01T00:00:00.000Z",
  project: { id: "project", title: "Projet", universe: { id: "universe", title: "U" } },
  characters: [],
  locations: [],
  storyboards: [],
  scenes: [],
  shots: [],
  libraryItems: [],
};

describe("parseProjectExport", () => {
  it("accepte un export structurellement valide", () => {
    expect(parseProjectExport(validExport).project.id).toBe("project");
  });

  it("préserve une séquence dans le JSON et remappe ses références", () => {
    const sequence = setShotTiming({
      ...emptySequence(),
      master: { fileName: "audio.wav", format: "WAV", durationSeconds: 1.2 },
      markers: [{ id: "cue", label: "Refrain", frame: 15 }],
    }, { sceneId: "scene", shotId: "shot", start: 0, end: 18 });
    const parsed = parseProjectExport(JSON.parse(JSON.stringify({
      ...validExport,
      storyboards: [{ id: "sb", title: "Storyboard", sceneIds: ["scene"], sequence }],
      scenes: [{ id: "scene", title: "Scène", shotIds: ["shot"] }],
    })));
    expect(parsed.storyboards[0].sequence).toEqual(sequence);
    let id = 0;
    const remapped = remapProjectExport(parsed, () => `new-${++id}`);
    expect(remapped.storyboards[0].sequence?.shots[0].sceneId).toBe(remapped.scenes[0].id);
    expect(remapped.storyboards[0].sequence?.markers).toEqual(sequence.markers);
  });

  it("accepte les storyboards anciens sans séquence", () => {
    const parsed = parseProjectExport({
      ...validExport, storyboards: [{ id: "sb", title: "Ancien", sceneIds: [] }],
    });
    expect(parsed.storyboards[0].sequence).toBeUndefined();
  });

  it.each([
    {},
    { ...validExport, version: "" },
    { ...validExport, exportDate: "hier" },
    { ...validExport, project: { id: "", title: "", universe: {} } },
    { ...validExport, shots: [{ id: "incomplet" }] },
    { ...validExport, libraryItems: [{ id: "media" }] },
  ])("rejette un export invalide", (input) => {
    expect(() => parseProjectExport(input)).toThrow();
  });
});
