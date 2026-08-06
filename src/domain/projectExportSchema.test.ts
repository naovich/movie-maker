import { describe, expect, it } from "vitest";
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
