// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom/vitest";
import AppErrorBoundary from "./AppErrorBoundary";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function BrokenComponent(): never {
  throw new Error("broken");
}

describe("AppErrorBoundary", () => {
  it("rend normalement ses enfants", () => {
    render(
      <AppErrorBoundary onReload={vi.fn()}>
        <p>Application prête</p>
      </AppErrorBoundary>,
    );
    expect(screen.getByText("Application prête")).toBeInTheDocument();
  });

  it("isole une erreur et propose un rechargement", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const onReload = vi.fn();
    render(
      <AppErrorBoundary onReload={onReload}>
        <BrokenComponent />
      </AppErrorBoundary>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("erreur inattendue");
    await userEvent.click(screen.getByRole("button", { name: "Recharger" }));
    expect(onReload).toHaveBeenCalledOnce();
    expect(console.error).toHaveBeenCalled();
  });
});
