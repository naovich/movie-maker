import { describe, expect, it } from "vitest";
import { pickRandom } from "./randomChoice";

describe("pickRandom", () => {
  it("sélectionne une valeur avec une source aléatoire injectable", () => {
    expect(pickRandom(["first", "second"], () => 0)).toBe("first");
    expect(pickRandom(["first", "second"], () => 0.99)).toBe("second");
  });

  it("refuse un catalogue vide", () => {
    expect(() => pickRandom([])).toThrow("empty catalog");
  });
});
