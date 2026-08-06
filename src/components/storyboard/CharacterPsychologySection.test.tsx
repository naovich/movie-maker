// @vitest-environment jsdom
import { useState } from "react";
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import type { CharacterPsychology } from "../../../type/personne";
import CharacterPsychologySection from "./CharacterPsychologySection";

afterEach(cleanup);

function Harness() {
  const [value, setValue] = useState<CharacterPsychology>({ personality: [] });
  return <CharacterPsychologySection value={value} onChange={setValue} />;
}

describe("CharacterPsychologySection", () => {
  it("ajoute et retire les trois catégories de traits", async () => {
    render(<Harness />);
    const inputs = screen.getAllByRole("textbox");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter : Traits de personnalité" }));
    await userEvent.type(inputs[0], "Courageux{Enter}");
    await userEvent.type(inputs[1], "Impulsif");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter : Défauts" }));
    await userEvent.type(inputs[2], "Protéger{Enter}");

    expect(screen.getByText("Courageux")).toBeInTheDocument();
    expect(screen.getByText("Impulsif")).toBeInTheDocument();
    expect(screen.getByText("Protéger")).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Retirer Courageux" }));
    expect(screen.queryByText("Courageux")).not.toBeInTheDocument();
  });
});
