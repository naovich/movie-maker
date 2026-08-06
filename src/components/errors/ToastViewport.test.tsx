// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import ToastViewport from "./ToastViewport";
import { useToastStore } from "../../stores/toastStore";

afterEach(() => {
  cleanup();
  useToastStore.setState({ toasts: [] });
});

describe("ToastViewport", () => {
  it("annonce, exécute une action et ferme une notification", async () => {
    const action = vi.fn();
    useToastStore.setState({
      toasts: [
        {
          id: "toast-1",
          type: "success",
          message: "Projet enregistré",
          dismissible: true,
          action: { label: "Voir", onClick: action },
        },
      ],
    });
    render(<ToastViewport />);

    expect(screen.getByRole("status")).toHaveTextContent("Projet enregistré");
    await userEvent.click(screen.getByRole("button", { name: "Voir" }));
    expect(action).toHaveBeenCalledOnce();
    await userEvent.click(screen.getByRole("button", { name: "Fermer la notification" }));
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  it("annonce une erreur de façon urgente", () => {
    useToastStore.setState({
      toasts: [{ id: "toast-2", type: "error", message: "Échec", dismissible: false }],
    });
    render(<ToastViewport />);
    expect(screen.getByRole("alert")).toHaveTextContent("Échec");
  });
});
