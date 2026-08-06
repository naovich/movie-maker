import { describe, expect, it } from "vitest";
import { cleanMediaData } from "./cleanMediaData";

describe("cleanMediaData", () => {
  it("retire les valeurs non renseignées et les conteneurs vides", () => {
    expect(
      cleanMediaData({
        title: "Plan",
        style: "unspecified",
        note: "",
        optional: undefined,
        camera: { angle: "unspecified" },
        dialogue: [],
      }),
    ).toEqual({ title: "Plan" });
  });

  it("nettoie récursivement les objets et tableaux", () => {
    expect(
      cleanMediaData({
        characters: [
          { name: "Ada", mood: "unspecified" },
          { name: "", mood: "unspecified" },
          "",
          "kept primitive",
        ],
        count: 0,
        enabled: false,
        nullable: null,
      }),
    ).toEqual({
      characters: [{ name: "Ada" }, "kept primitive"],
      count: 0,
      enabled: false,
      nullable: null,
    });
  });

  it("conserve une primitive passée à la racine", () => {
    expect(cleanMediaData("value")).toBe("value");
  });
});
