// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { createEmptyShot } from "../../domain/factories";
import { useLibraryStore } from "../../stores/libraryStore";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import ShotRenderPicker from "./ShotRenderPicker";

afterEach(() => {
  cleanup();
  useLibraryStore.setState({ items: [] });
  useShotLibraryStore.setState({ shots: [] });
  localStorage.clear();
});

it("rattache le MP4 au plan, le sélectionne et conserve le média d’origine", () => {
  const shot = { ...createEmptyShot("p", 1, () => "s"), generatedVideoId: "ancien" };
  useShotLibraryStore.setState({ shots: [shot] });
  useLibraryStore.setState({ items: [
    {
      id: "effet", name: "Rendu EffectCraft", type: "video", url: "https://example.test/effet.mp4",
      createdAt: "2026-01-01", tags: [], source: "imported", projectId: "p",
    },
  ] });
  function Harness() {
    const current = useShotLibraryStore((state) => state.shots[0]);
    return <ShotRenderPicker shot={current} />;
  }
  render(<Harness />);
  fireEvent.click(screen.getByText("Rendus et variantes · Shot 1"));
  fireEvent.change(screen.getByLabelText("Ajouter une version depuis la bibliothèque vidéo"), { target: { value: "effet" } });
  fireEvent.click(screen.getByRole("button", { name: "Rattacher au plan" }));
  fireEvent.change(screen.getByLabelText("Rendu sélectionné pour le montage"), { target: { value: "effet" } });
  expect(useShotLibraryStore.getState().shots[0]).toMatchObject({
    generatedVideoId: "ancien", externalRenders: { selectedMediaId: "effet", mediaIds: ["effet"] },
  });
  fireEvent.click(screen.getByRole("button", { name: "Détacher" }));
  expect(useShotLibraryStore.getState().shots[0].externalRenders?.mediaIds).toEqual([]);
  expect(useLibraryStore.getState().items[0].id).toBe("effet");
});

it("compare deux prises sans les remplacer et signale un fichier illisible", () => {
  const shot = {
    ...createEmptyShot("p", 1, () => "s"),
    externalRenders: { mediaIds: ["a", "b", "absent"], selectedMediaId: "a" },
  };
  useLibraryStore.setState({ items: ["a", "b"].map((id) => ({
    id, name: `Prise ${id}`, type: "video", url: `https://example.test/${id}.mp4`,
    createdAt: "2026-01-01", tags: [], source: "imported", projectId: "p",
  })) });
  render(<ShotRenderPicker shot={shot} />);
  expect(screen.queryByLabelText("Aperçu de Prise a")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Voir l’aperçu de Prise a" }));
  fireEvent.click(screen.getByRole("button", { name: "Voir l’aperçu de Prise b" }));
  expect(screen.getByLabelText("Aperçu de Prise a").getAttribute("src")).toContain("a.mp4");
  const second = screen.getByLabelText("Aperçu de Prise b");
  expect(second.getAttribute("src")).toContain("b.mp4");
  fireEvent.error(second);
  expect(screen.getByRole("status").textContent).toContain("Fichier introuvable ou illisible : Prise b");
  expect(screen.getByText("Média manquant · absent", { selector: "span" })).toBeTruthy();
  expect((screen.getByLabelText("Rendu sélectionné pour le montage") as HTMLSelectElement).value).toBe("a");
});
