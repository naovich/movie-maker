// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import "@testing-library/jest-dom/vitest";
import InfoSection from "./InfoSection";

afterEach(cleanup);

describe("InfoSection", () => {
  it("adapte le libellé au type de média et transmet les changements", async () => {
    const onTitleChange = vi.fn();
    const onDescriptionChange = vi.fn();

    render(
      <InfoSection
        title=""
        description=""
        mediaLabel="la vidéo"
        onTitleChange={onTitleChange}
        onDescriptionChange={onDescriptionChange}
      />,
    );

    const title = screen.getByPlaceholderText("Titre de la vidéo (pour BDD)");
    const description = screen.getByPlaceholderText("Description (pour BDD)");
    await userEvent.type(title, "Plan d'ouverture");
    await userEvent.type(description, "Travelling avant");

    expect(onTitleChange).toHaveBeenCalled();
    expect(onDescriptionChange).toHaveBeenCalled();
  });
});
