// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { Input } from "./Input";
import { Textarea } from "./Textarea";
import Modal from "./Modal";
import ModalContainer from "./ModalContainer";

afterEach(cleanup);

describe("accessible form fields", () => {
  it("associe le label et l’aide à un input", () => {
    render(<Input label="Titre" hint="Obligatoire" />);
    const input = screen.getByLabelText("Titre");
    expect(input.getAttribute("aria-describedby")).toBeTruthy();
    expect(screen.getByText("Obligatoire").id).toBe(input.getAttribute("aria-describedby"));
  });

  it("annonce une erreur et respecte un identifiant explicite", () => {
    render(<Input id="project-title" label="Titre" error="Titre requis" />);
    expect(screen.getByLabelText("Titre")).toHaveProperty("id", "project-title");
    expect(screen.getByRole("alert").textContent).toBe("Titre requis");
    expect(screen.getByLabelText("Titre").getAttribute("aria-invalid")).toBe("true");
  });

  it("associe aussi les libellés, aides et erreurs aux zones de texte", () => {
    const { rerender } = render(<Textarea label="Synopsis" hint="Quelques lignes" />);
    const textarea = screen.getByLabelText("Synopsis");
    expect(textarea.getAttribute("aria-describedby")).toBeTruthy();

    rerender(
      <Textarea
        id="synopsis"
        label="Synopsis"
        error="Synopsis requis"
        aria-describedby="external-description"
      />,
    );
    expect(screen.getByRole("alert").textContent).toBe("Synopsis requis");
    expect(screen.getByLabelText("Synopsis").getAttribute("aria-describedby")).toBe(
      "external-description",
    );
  });

  it("accepte des champs nus sans attributs d’assistance", () => {
    render(
      <>
        <Input aria-label="Input nu" className="custom" />
        <Textarea aria-label="Textarea nue" className="custom" />
      </>,
    );
    expect(screen.getByLabelText("Input nu").getAttribute("aria-describedby")).toBeNull();
    expect(screen.getByLabelText("Textarea nue").getAttribute("aria-invalid")).toBeNull();
  });
});

describe("Modal", () => {
  it("ne rend rien lorsqu’elle est fermée", () => {
    const { container } = render(<Modal isOpen={false} onClose={vi.fn()} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("expose une confirmation nommée et ses actions", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onConfirm = vi.fn();
    render(
      <Modal
        isOpen
        onClose={onClose}
        onConfirm={onConfirm}
        title="Supprimer"
        description="Action définitive"
      />,
    );

    expect(screen.getByRole("alertdialog", { name: "Supprimer" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Confirmer" }));
    await user.click(screen.getByRole("button", { name: "Annuler" }));
    expect(onConfirm).toHaveBeenCalledOnce();
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("se ferme avec Échap et garde le focus dans la boîte", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose} title="Navigation clavier">
        <div>
          <button>Premier</button>
          <button>Milieu</button>
          <button>Dernier</button>
        </div>
      </Modal>,
    );

    const first = screen.getByRole("button", { name: "Premier" });
    const middle = screen.getByRole("button", { name: "Milieu" });
    const last = screen.getByRole("button", { name: "Dernier" });
    expect(first).toHaveFocus();
    last.focus();
    await user.tab();
    expect(first).toHaveFocus();
    await user.tab({ shift: true });
    expect(last).toHaveFocus();
    middle.focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(middle).toHaveFocus();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("rend un dialogue custom sans contrôle focalisable", () => {
    render(
      <Modal isOpen onClose={vi.fn()}>
        <p>Contenu seul</p>
      </Modal>,
    );
    const dialog = screen.getByRole("dialog", { name: "Fenêtre de dialogue" });
    expect(dialog).toHaveFocus();
    fireEvent.keyDown(document, { key: "Enter" });
    fireEvent.keyDown(document, { key: "Tab" });
    expect(dialog).toHaveFocus();
  });

  it("fournit un nom par défaut à une confirmation sans texte", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { container } = render(<Modal isOpen onClose={onClose} />);
    expect(screen.getByRole("alertdialog", { name: "Confirmation" })).toBeTruthy();
    await user.click(screen.getByRole("button", { name: "Fermer" }));
    fireEvent.click(container.querySelector(".backdrop-blur-sm")!);
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

describe("ModalContainer", () => {
  it("rend un dialogue labellisé et ferme via le fond", () => {
    const onClose = vi.fn();
    const { container } = render(
      <ModalContainer isOpen onClose={onClose} label="Choix du média" size="large">
        <button>Sélectionner</button>
      </ModalContainer>,
    );
    expect(screen.getByRole("dialog", { name: "Choix du média" }).className).toContain(
      "max-w-4xl",
    );
    fireEvent.click(container.querySelector(".backdrop-blur-sm")!);
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("ne rend rien lorsqu’il est fermé", () => {
    const { container } = render(
      <ModalContainer isOpen={false} onClose={vi.fn()}>
        contenu
      </ModalContainer>,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
