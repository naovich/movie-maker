// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { useLibraryStore } from "../../stores/libraryStore";
import ImageTagsEditor from "./ImageTagsEditor";
import ImageUploadTab from "./ImageUploadTab";
import ImageUrlTab from "./ImageUrlTab";

beforeEach(() => {
  useLibraryStore.setState({ items: [], selectedItems: [] });
  Object.defineProperty(URL, "createObjectURL", {
    configurable: true,
    value: vi.fn((value: File) => `blob:${value.name}`),
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("ImageTagsEditor", () => {
  it("ajoute au clavier et retire un tag", async () => {
    const onAdd = vi.fn();
    const onRemove = vi.fn();
    render(
      <ImageTagsEditor
        tags={["cinéma"]}
        input="nouveau"
        onInputChange={vi.fn()}
        onAdd={onAdd}
        onRemove={onRemove}
      />,
    );
    fireEvent.keyDown(screen.getByPlaceholderText("Ajouter un tag..."), { key: "Enter" });
    expect(onAdd).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole("button", { name: "Retirer le tag cinéma" }));
    expect(onRemove).toHaveBeenCalledWith("cinéma");
  });

  it("rend aussi une liste vide", () => {
    render(
      <ImageTagsEditor
        tags={[]}
        input=""
        label="Tags communs"
        onInputChange={vi.fn()}
        onAdd={vi.fn()}
        onRemove={vi.fn()}
      />,
    );
    expect(screen.getByText("Tags communs")).toBeInTheDocument();
  });
});

describe("ImageUploadTab", () => {
  const defaultProps = {
    multiple: false,
    disableAutoAdd: false,
    onSingleComplete: vi.fn(),
    onClose: vi.fn(),
  };

  it("ajoute un fichier unique à la bibliothèque", async () => {
    const onComplete = vi.fn();
    const onClose = vi.fn();
    const { container } = render(
      <ImageUploadTab
        {...defaultProps}
        projectId="project"
        characterId="character"
        locationId="location"
        onSingleComplete={onComplete}
        onClose={onClose}
      />,
    );
    const file = new File(["image"], "portrait.png", { type: "image/png" });
    await userEvent.upload(container.querySelector('input[type="file"]')!, file);
    expect(screen.getByLabelText("Nom (optionnel)")).toHaveValue("portrait");
    await userEvent.clear(screen.getByLabelText("Nom (optionnel)"));
    await userEvent.type(screen.getByLabelText("Nom (optionnel)"), "Portrait final");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter à la bibliothèque" }));

    expect(onComplete).toHaveBeenCalledWith("blob:portrait.png", expect.any(String));
    expect(onClose).toHaveBeenCalledOnce();
    expect(useLibraryStore.getState().items[0]).toMatchObject({
      projectId: "project", characterId: "character", locationId: "location",
    });
  });

  it("gère plusieurs fichiers, les tags et la suppression d’un aperçu", async () => {
    const onMultipleComplete = vi.fn();
    const { container } = render(
      <ImageUploadTab
        {...defaultProps}
        multiple
        onMultipleComplete={onMultipleComplete}
      />,
    );
    const files = [
      new File(["a"], "a.png", { type: "image/png" }),
      new File(["b"], "b.png", { type: "image/png" }),
    ];
    await userEvent.upload(container.querySelector('input[type="file"]')!, files);
    await userEvent.click(screen.getByRole("button", { name: "Ajouter le tag" }));
    await userEvent.click(screen.getByRole("button", { name: "Tout retirer" }));
    expect(screen.getByText("Choisir des images")).toBeInTheDocument();
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    input.value = "";
    await userEvent.upload(input, files);
    await userEvent.type(screen.getByPlaceholderText("Ajouter un tag..."), "référence");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter le tag" }));
    await userEvent.click(screen.getByRole("button", { name: "Retirer le tag référence" }));
    await userEvent.type(screen.getByPlaceholderText("Ajouter un tag..."), "final");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter le tag" }));
    await userEvent.type(screen.getByPlaceholderText("Ajouter un tag..."), "final");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter le tag" }));
    await userEvent.click(screen.getByRole("button", { name: "Retirer l’image 2" }));
    await userEvent.click(
      screen.getByRole("button", { name: "Ajouter 1 images à la bibliothèque" }),
    );

    expect(onMultipleComplete).toHaveBeenCalledWith(["blob:a.png"], [expect.any(String)]);
    expect(useLibraryStore.getState().items[0].tags).toEqual(["final"]);
  });

  it("peut retourner un blob sans ajout automatique", async () => {
    const onComplete = vi.fn();
    const { container } = render(
      <ImageUploadTab
        {...defaultProps}
        disableAutoAdd
        onSingleComplete={onComplete}
      />,
    );
    await userEvent.upload(
      container.querySelector('input[type="file"]')!,
      new File(["x"], "x.png", { type: "image/png" }),
    );
    await userEvent.clear(screen.getByLabelText("Nom (optionnel)"));
    await userEvent.click(screen.getByRole("button", { name: "Ajouter à la bibliothèque" }));
    expect(onComplete).toHaveBeenCalledWith("blob:x.png", undefined);
    expect(useLibraryStore.getState().items).toEqual([]);
  });

  it("gère le multi sans persistance ni callback optionnel", async () => {
    const { container } = render(
      <ImageUploadTab {...defaultProps} multiple disableAutoAdd />,
    );
    await userEvent.upload(
      container.querySelector('input[type="file"]')!,
      new File(["x"], "multi.png", { type: "image/png" }),
    );
    await userEvent.click(
      screen.getByRole("button", { name: "Ajouter 1 images à la bibliothèque" }),
    );
    expect(useLibraryStore.getState().items).toEqual([]);
  });

  it("ouvre le sélecteur et permet d’annuler", async () => {
    const onClose = vi.fn();
    const { container } = render(<ImageUploadTab {...defaultProps} onClose={onClose} />);
    const input = container.querySelector('input[type="file"]') as HTMLInputElement;
    const click = vi.spyOn(input, "click");
    await userEvent.click(screen.getByRole("button", { name: /Choisir une image/ }));
    expect(click).toHaveBeenCalled();
    fireEvent.change(input, { target: { files: null } });
    await userEvent.upload(input, new File(["x"], "cancel.png", { type: "image/png" }));
    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});

describe("ImageUrlTab", () => {
  it("normalise l’URL, ajoute les métadonnées et prévisualise", async () => {
    const onComplete = vi.fn();
    render(
      <ImageUrlTab
        disableAutoAdd={false}
        projectId="project"
        onComplete={onComplete}
        onClose={vi.fn()}
      />,
    );
    const urlInput = screen.getByLabelText("URL de l’image *");
    await userEvent.type(urlInput, "  https://example.com/image.jpg  ");
    await userEvent.type(screen.getByLabelText("Nom (optionnel)"), "Affiche");
    await userEvent.type(screen.getByPlaceholderText("Ajouter un tag..."), "promo");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter le tag" }));
    await userEvent.type(screen.getByPlaceholderText("Ajouter un tag..."), "promo");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter le tag" }));
    await userEvent.click(screen.getByRole("button", { name: "Retirer le tag promo" }));
    const preview = screen.getByAltText("Prévisualisation");
    fireEvent.error(preview);
    expect(preview).toHaveAttribute("alt", "Image invalide");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter à la bibliothèque" }));
    expect(onComplete).toHaveBeenCalledWith(
      "https://example.com/image.jpg",
      expect.any(String),
    );
  });

  it("ne persiste pas en mode remplacement", async () => {
    const onComplete = vi.fn();
    render(
      <ImageUrlTab
        disableAutoAdd
        onComplete={onComplete}
        onClose={vi.fn()}
      />,
    );
    await userEvent.type(screen.getByLabelText("URL de l’image *"), "https://example.com/x.jpg");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter à la bibliothèque" }));
    expect(onComplete).toHaveBeenCalledWith("https://example.com/x.jpg", undefined);
  });

  it("utilise un nom par défaut pour une URL persistée", async () => {
    render(
      <ImageUrlTab
        disableAutoAdd={false}
        onComplete={vi.fn()}
        onClose={vi.fn()}
      />,
    );
    await userEvent.type(screen.getByLabelText("URL de l’image *"), "https://example.com/unnamed.jpg");
    await userEvent.click(screen.getByRole("button", { name: "Ajouter à la bibliothèque" }));
    expect(useLibraryStore.getState().items[0].name).toBe("Image sans nom");
  });
});
