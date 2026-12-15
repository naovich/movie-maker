// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { useStoryboardStore } from "../../stores/storyboardStore";
import SequencePanel from "./SequencePanel";

afterEach(() => {
  cleanup();
  useStoryboardStore.setState({ storyboards: [], currentStoryboard: null });
  localStorage.clear();
});

it("enregistre et restaure un repère modifié et un plan de moins de trois secondes", async () => {
  const storyboard = { id: "sb", title: "Storyboard", sceneIds: ["scene"] };
  const scenes = [{ id: "scene", title: "Scène", description: "", shotIds: ["shot"] }];
  useStoryboardStore.setState({ storyboards: [storyboard], currentStoryboard: storyboard });
  function Harness() {
    const current = useStoryboardStore((state) => state.currentStoryboard);
    return current && <SequencePanel storyboard={current} scenes={scenes} />;
  }
  const view = render(<Harness />);
  fireEvent.click(screen.getByText("Chronométrage"));
  fireEvent.change(screen.getByLabelText("Nom du repère"), { target: { value: "Couplet" } });
  fireEvent.change(screen.getByLabelText("Position (image)"), { target: { value: "7" } });
  fireEvent.click(screen.getByRole("button", { name: "Ajouter un repère" }));
  expect((screen.getByLabelText("Cadence (i/s)") as HTMLSelectElement).disabled).toBe(true);
  expect(useStoryboardStore.getState().currentStoryboard?.sequence?.rate).toBe("25");
  fireEvent.change(screen.getAllByLabelText("Nom du repère")[0], { target: { value: "Refrain" } });
  fireEvent.click(screen.getByRole("button", { name: "Enregistrer le repère" }));
  fireEvent.change(screen.getByLabelText("Fin exclue (image)"), { target: { value: "25" } });
  fireEvent.click(screen.getByRole("button", { name: "Enregistrer le plan" }));
  expect(screen.getByText("1.00 s")).toBeTruthy();
  view.unmount();
  const saved = localStorage.getItem("storyboard-storage");
  expect(saved).toBeTruthy();
  useStoryboardStore.setState({ storyboards: [], currentStoryboard: null });
  localStorage.setItem("storyboard-storage", saved ?? "");
  await act(() => useStoryboardStore.persist.rehydrate());
  render(<Harness />);
  fireEvent.click(screen.getByText("Chronométrage"));
  expect((screen.getByLabelText("Fin exclue (image)") as HTMLInputElement).value).toBe("25");
  expect((screen.getAllByLabelText("Nom du repère")[0] as HTMLInputElement).value).toBe("Refrain");
});
