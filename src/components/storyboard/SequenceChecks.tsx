import type { FormEvent } from "react";
import type { Scene } from "../../../type/scene";
import type { Shot } from "../../../type/shot";
import { planAnchor, shotKey } from "../../domain/sequence";
import type { Sequence } from "../../domain/sequence";
import { inspectSequence } from "../../domain/sequenceValidation";
import { useLibraryStore } from "../../stores/libraryStore";
import { Button } from "../ui";

export default function SequenceChecks({ sequence, scenes, shots, save }: Readonly<{
  sequence: Sequence;
  scenes: Scene[];
  shots: Shot[];
  save: (sequence: Sequence) => void;
}>) {
  const items = useLibraryStore((state) => state.items);
  const assets = new Set(items.filter((item) => item.url).map((item) => item.id));
  const plans = scenes.flatMap((scene) => scene.shotIds.map((shotId) => {
    const shot = shots.find((item) => item.id === shotId);
    const mediaId = shot?.externalRenders?.selectedMediaId ?? shot?.generatedVideoId ?? shot?.startImageId;
    return {
      sceneId: scene.id, shotId, title: shot?.title || shotId,
      mediaAvailable: mediaId !== undefined && assets.has(mediaId),
      mediaDurationSeconds: shot?.generatedVideoId && !shot.externalRenders?.selectedMediaId ? shot.generation?.duration : undefined,
    };
  }));
  const issues = inspectSequence(sequence, plans);
  const gaps = sequence.intentionalGaps ?? [];
  function addGap(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const gap = { id: crypto.randomUUID(), start: Number(values.get("start")), end: Number(values.get("end")) };
    if (!Number.isSafeInteger(gap.start) || !Number.isSafeInteger(gap.end) || gap.start < 0 || gap.start >= gap.end) {
      (form.elements.namedItem("end") as HTMLInputElement).setCustomValidity("La fin doit être après le début.");
      form.reportValidity();
      return;
    }
    save({ ...sequence, intentionalGaps: [...gaps, gap] });
    form.reset();
  }
  return (
    <section className="mt-4 space-y-3 border-t border-border pt-3" aria-label="Contrôle avant transmission">
      <h4 className="font-medium">Contrôle avant transmission</h4>
      <p className="text-sm text-foreground-secondary">Le contrôle vérifie les références de la bibliothèque, pas la lisibilité des fichiers sur un autre ordinateur.</p>
      <form className="flex flex-wrap items-end gap-2 text-xs" onSubmit={addGap}>
        <label className="grid gap-1">Début du noir (image)<input className="w-24 rounded border border-border px-2 py-1" name="start" type="number" min="0" required onChange={(event) => {
          (event.currentTarget.form?.elements.namedItem("end") as HTMLInputElement | null)?.setCustomValidity("");
        }} /></label>
        <label className="grid gap-1">Fin du noir (image)<input className="w-24 rounded border border-border px-2 py-1" name="end" type="number" min="1" required onChange={(event) => event.currentTarget.setCustomValidity("")} /></label>
        <Button type="submit" size="sm" variant="secondary">Ajouter un noir intentionnel</Button>
      </form>
      {gaps.map((gap) => <p key={gap.id} className="flex items-center gap-2 text-sm">Noir : {gap.start} → {gap.end}
        <Button size="sm" variant="ghost" onClick={() => save({ ...sequence, intentionalGaps: gaps.filter((item) => item.id !== gap.id) })}>Retirer</Button>
      </p>)}
      <div aria-live="polite">
        {plans.length === 0 && <p className="text-sm">Ajoutez des plans pour contrôler la séquence.</p>}
        {plans.length > 0 && issues.length === 0 && <p className="text-sm">Aucun problème détecté.</p>}
        <ul className="space-y-1 text-sm">
          {issues.map((issue, index) => {
            const plan = plans.find((item) => shotKey(item) === issue.planKey);
            return <li key={`${index}:${issue.message}`}>
              <strong>{issue.severity === "error" ? "Blocage" : "Avertissement"}</strong> : {issue.message}
              {plan && <a className="ml-2 underline" href={`#${encodeURIComponent(planAnchor(plan.sceneId, plan.shotId))}`}>Corriger le plan</a>}
            </li>;
          })}
        </ul>
      </div>
    </section>
  );
}
