// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import { useConfirmDialog } from "./useConfirmDialog";

afterEach(cleanup);

function Harness({
  action,
  custom = false,
}: Readonly<{ action: () => void; custom?: boolean }>) {
  const { requestConfirmation, confirmationDialog } = useConfirmDialog();
  return (
    <>
      <button
        onClick={() =>
          requestConfirmation(
            {
              title: "Supprimer",
              description: "Cette action est définitive",
              ...(custom ? { confirmText: "Continuer", variant: "primary" as const } : {}),
            },
            action,
          )
        }
      >
        Demander
      </button>
      {confirmationDialog}
    </>
  );
}

describe("useConfirmDialog", () => {
  it("exécute l’action seulement après confirmation", async () => {
    const action = vi.fn();
    render(<Harness action={action} />);
    await userEvent.click(screen.getByRole("button", { name: "Demander" }));
    expect(action).not.toHaveBeenCalled();
    await userEvent.click(screen.getByRole("button", { name: "Confirmer" }));
    expect(action).toHaveBeenCalledOnce();
    expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
  });

  it("annule sans exécuter l’action", async () => {
    const action = vi.fn();
    render(<Harness action={action} />);
    await userEvent.click(screen.getByRole("button", { name: "Demander" }));
    await userEvent.click(screen.getByRole("button", { name: "Annuler" }));
    expect(action).not.toHaveBeenCalled();
  });

  it("transmet les options d’affichage personnalisées", async () => {
    render(<Harness action={vi.fn()} custom />);
    await userEvent.click(screen.getByRole("button", { name: "Demander" }));
    expect(screen.getByRole("button", { name: "Continuer" })).toBeInTheDocument();
  });
});
