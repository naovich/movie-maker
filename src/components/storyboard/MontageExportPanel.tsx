import { useState } from "react";
import type { Scene } from "../../../type/scene";
import type { Shot } from "../../../type/shot";
import { buildMontage, masterKey } from "../../domain/montageExport";
import { readLocalVideoDuration } from "../../domain/localVideoDuration";
import { archiveMontage } from "../../domain/montageArchive";
import type { MontageAsset, MontagePlan } from "../../domain/montageExport";
import type { Sequence } from "../../domain/sequence";
import { useLibraryStore } from "../../stores/libraryStore";
import { Button } from "../ui";

function download(bytes: Uint8Array) {
  const blob = new Blob([new Uint8Array(bytes)], { type: "application/zip" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "montage-otio.zip";
  document.body.append(link);
  link.click();
  const url = link.href;
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function MontageExportPanel({ sequence, title, scenes, shots }: Readonly<{
  sequence: Sequence; title: string; scenes: Scene[]; shots: Shot[];
}>) {
  const library = useLibraryStore((state) => state.items);
  const [picked, setPicked] = useState(new Map<string, File>());
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const plans: MontagePlan[] = scenes.flatMap((scene) => scene.shotIds.map((id) => {
    const shot = shots.find((item) => item.id === id);
    return {
      sceneId: scene.id, shotId: id, title: shot?.title || id,
      mediaId: shot?.externalRenders?.selectedMediaId ?? shot?.generatedVideoId ?? shot?.startImageId,
      notes: shot?.description,
      prompt: shot?.storyboardSource?.prompt,
      negativePrompt: shot?.storyboardSource?.negativePrompt,
      variants: shot?.storyboardSource?.variants,
      renderVersionIds: shot?.externalRenders?.mediaIds,
      mediaDurationSeconds: shot?.generatedVideoId && !shot.externalRenders?.selectedMediaId ? shot.generation?.duration : undefined,
    };
  }));
  const sources = new Map<string, string>();
  if (sequence.master) sources.set(masterKey, `Piste maître : ${sequence.master.fileName}`);
  for (const plan of plans) {
    if (!plan.mediaId || sources.has(plan.mediaId)) continue;
    const found = library.find((media) => media.id === plan.mediaId);
    sources.set(plan.mediaId, found?.name || `Média : ${plan.title}`);
  }

  async function exportZip() {
    setBusy(true);
    setMessage("");
    try {
      const assets = new Map<string, MontageAsset>([...picked].map(([key, file]) => [key, { fileName: file.name, size: file.size }]));
      // Probe each chosen video once, including externally selected renders.
      for (const shot of shots) {
        const id = shot.externalRenders?.selectedMediaId ?? shot.generatedVideoId;
        if (!id || !sources.has(id)) continue;
        const asset = assets.get(id);
        const file = picked.get(id);
        if (!asset || !file || asset.videoDurationSeconds !== undefined) continue;
        try {
          asset.videoDurationSeconds = await readLocalVideoDuration(file);
        } catch {
          throw new Error(`${shot.title || shot.id} : durée vidéo illisible. Sélectionnez un rendu lisible par ce navigateur.`);
        }
      }
      const bundle = buildMontage({ title, sequence, plans, assets });
      const media = bundle.manifest.media;
      const total = media.reduce((sum, item) => sum + (assets.get(item.id)?.size ?? 0), 0);
      if (total > 256 * 1024 * 1024) throw new Error("Cet export autonome est limité à 256 Mo.");
      const bytesByMediaId = new Map<string, Uint8Array>();
      for (const item of media) {
        const file = picked.get(item.id);
        if (!file) throw new Error("Un média sélectionné est introuvable.");
        bytesByMediaId.set(item.id, new Uint8Array(await file.arrayBuffer()));
      }
      download(archiveMontage(bundle, bytesByMediaId));
      setMessage(["Dossier téléchargé. Décompressez-le avant d’ouvrir sequence.otio dans FilmCraft (ou EffectCraft pour un plan seul).", ...bundle.warnings].join(" "));
    } catch (issue) {
      setMessage(issue instanceof Error ? issue.message : "Export impossible.");
    } finally {
      setBusy(false);
    }
  }

  if (!sequence.shots.length) return null;
  return (
    <details className="mt-4 border-t border-border pt-3">
      <summary className="cursor-pointer font-medium">Exporter le dossier OTIO</summary>
      <p className="my-2 text-sm">Sélectionnez les fichiers locaux à inclure dans le dossier. Aucun média n’est envoyé ni généré.</p>
      {[...sources].map(([id, label]) => (
        <label key={id} className="my-2 grid gap-1 text-sm">
          {label}
          <input type="file" onChange={(event) => {
            const file = event.currentTarget.files?.[0];
            setPicked((previous) => {
              const next = new Map(previous);
              if (file) next.set(id, file);
              else next.delete(id);
              return next;
            });
          }} />
        </label>
      ))}
      <Button type="button" onClick={() => void exportZip()} disabled={busy}>Télécharger OTIO et médias</Button>
      <p role="status" className="mt-2 text-sm">{message}</p>
    </details>
  );
}
