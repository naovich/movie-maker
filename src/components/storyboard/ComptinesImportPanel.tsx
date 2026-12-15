import { useState } from "react";
import { previewComptines } from "../../domain/comptinesImport";
import type { ComptinesPreview } from "../../domain/comptinesImport";
import { useSceneStore } from "../../stores/sceneStore";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { Button } from "../ui";

export default function ComptinesImportPanel({ projectId }: Readonly<{ projectId: string }>) {
  const [preview, setPreview] = useState<ComptinesPreview>();
  const [error, setError] = useState("");
  const [processing, setProcessing] = useState(false);

  async function read(file?: File) {
    setError("");
    setPreview(undefined);
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setError("Le storyboard JSON est limité à 2 Mo.");
      return;
    }
    setProcessing(true);
    try {
      setPreview(await previewComptines(JSON.parse(await file.text()), projectId));
    } catch (issue) {
      setError(issue instanceof Error ? issue.message : "Ce JSON ne correspond pas au format Comptines.");
    } finally { setProcessing(false); }
  }

  function apply() {
    if (!preview) return;
    const store = useStoryboardStore.getState();
    const existing = store.storyboards.find((item) => item.id === preview.storyboard.id);
    if (existing) {
      store.setCurrentStoryboard(existing);
      setError("Ce fichier a déjà été importé. Le storyboard existant a été ouvert sans doublon.");
      setPreview(undefined);
      return;
    }
    preview.scenes.forEach((scene) => useSceneStore.getState().addScene(scene));
    preview.shots.forEach((shot) => useShotLibraryStore.getState().addShot(shot));
    store.addStoryboard(preview.storyboard);
    store.setCurrentStoryboard(preview.storyboard);
    setPreview(undefined);
  }
  return (
    <details className="mb-3 rounded border border-border p-3">
      <summary className="cursor-pointer">Importer un storyboard Comptines</summary>
      <label className="my-2 block text-sm">Fichier JSON Comptines
        <input className="ml-2" type="file" accept=".json,application/json" disabled={processing} onChange={(e) => {
          void read(e.currentTarget.files?.[0]);
          e.currentTarget.value = "";
        }} />
      </label>
      {preview && <section className="space-y-2" aria-label="Aperçu de l’import">
        <p>{preview.storyboard.title} · {preview.scenes.length} scènes · {preview.shots.length} plans</p>
        {preview.shots[0]?.storyboardSource?.metadata?.aspectRatio && (
          <p className="text-sm">Format d’origine : {preview.shots[0].storyboardSource.metadata.aspectRatio}</p>
        )}
        <ul className="text-sm">{preview.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>
        <Button size="sm" onClick={apply}>Créer le storyboard</Button>
      </section>}
      {error && <p role="status" className="text-sm">{error}</p>}
    </details>
  );
}
