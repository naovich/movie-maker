import { useState } from "react";
import type { Shot } from "../../../type/shot";
import { useLibraryStore } from "../../stores/libraryStore";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { Button } from "../ui";

export default function ShotRenderPicker({ shot }: Readonly<{ shot: Shot }>) {
  const updateShot = useShotLibraryStore((state) => state.updateShot);
  const items = useLibraryStore((state) => state.items);
  const [picked, setPicked] = useState("");
  const versions = shot.externalRenders ?? { mediaIds: [] };
  const attached = versions.mediaIds.map((id) => ({ id, item: items.find((media) => media.id === id) }));
  const videos = items.filter((item) => item.type === "video" && (!item.projectId || item.projectId === shot.projectId));
  const options = videos.filter((item) => !versions.mediaIds.includes(item.id));
  const save = (next: NonNullable<Shot["externalRenders"]>) => updateShot(shot.id, { externalRenders: next });
  return (
    <details className="rounded border border-border p-2 text-sm">
      <summary className="cursor-pointer">Rendus et variantes · {shot.title}</summary>
      {shot.storyboardSource && <div className="my-2 space-y-1">
        <p className="whitespace-pre-wrap">{shot.storyboardSource.prompt}</p>
        {shot.storyboardSource.negativePrompt && <p>À éviter : {shot.storyboardSource.negativePrompt}</p>}
        {shot.storyboardSource.variants.map((variant) => (
          <details key={variant.id}><summary>{variant.angle_note || variant.id}</summary><p className="whitespace-pre-wrap">{variant.prompt}</p></details>
        ))}
      </div>}
      <label className="my-2 grid gap-1">
        Rendu sélectionné pour le montage
        <select value={versions.selectedMediaId ?? ""} onChange={(e) => save({ ...versions, selectedMediaId: e.target.value || undefined })}>
          <option value="">Média d’origine du plan</option>
          {attached.map(({ id, item }) => <option key={id} value={id}>{item?.name || (item ? id : `Média manquant · ${id}`)}</option>)}
        </select>
      </label>
      {attached.length > 0 && <ul>
        {attached.map(({ id, item }) => <li key={id} className="flex items-center justify-between gap-2">
          {item?.name || (item ? id : "Média manquant")}
          <Button size="sm" variant="ghost" type="button" onClick={() => save({
            mediaIds: versions.mediaIds.filter((value) => value !== id),
            selectedMediaId: versions.selectedMediaId === id ? undefined : versions.selectedMediaId,
          })}>Détacher</Button>
        </li>)}
      </ul>}
      <label className="my-2 grid gap-1">
        Ajouter une version depuis la bibliothèque vidéo
        <select value={picked} onChange={(e) => setPicked(e.target.value)}>
          <option value="">Choisir un fichier déjà importé</option>
          {options.map((item) => <option key={item.id} value={item.id}>{item.name || item.id}</option>)}
        </select>
      </label>
      <Button size="sm" variant="secondary" type="button" disabled={!options.some((item) => item.id === picked)} onClick={() => {
        if (!options.some((item) => item.id === picked)) return;
        save({ ...versions, mediaIds: [...versions.mediaIds, picked] });
        setPicked("");
      }}>Rattacher au plan</Button>
    </details>
  );
}
