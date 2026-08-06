import { describe, expect, it } from "vitest";
import {
  createEmptyCharacter,
  createEmptyLocation,
  createEmptyShot,
  createEntityId,
  createImageFormData,
  createVideoFormData,
} from "./factories";

describe("domain factories", () => {
  it("crée des identifiants préfixés", () => {
    expect(createEntityId("shot", () => "fixed")).toBe("shot_fixed");
    expect(createEntityId("shot")).toMatch(/^shot_/);
  });

  it("retourne de nouveaux objets de formulaire indépendants", () => {
    const first = createImageFormData();
    const second = createImageFormData();
    first.characters.push({ id: "character" });
    expect(second.characters).toEqual([]);
    expect(createVideoFormData().sound.type).toBe("unspecified");
  });

  it("crée un shot avec des valeurs métier cohérentes", () => {
    let id = 0;
    const shot = createEmptyShot("project", 2, () => String(++id));
    expect(shot.id).toBe("shot_1");
    expect(shot.sound.id).toBe("sound_2");
    expect(shot.title).toBe("Shot 2");
    expect(shot.projectId).toBe("project");
  });

  it("crée les formulaires personnage et lieu canoniques", () => {
    expect(createEmptyCharacter(() => "outfit").physical.defaultOutfit.id).toBe(
      "outfit_outfit",
    );
    expect(createEmptyLocation()).toMatchObject({ type: "interior", otherPhotoIds: [] });
  });
});
