import { useState } from "react";
import type { FormEvent } from "react";
import type { Scene } from "../../../type/scene";
import type { Storyboard } from "../../../type/storyboard";
import { emptySequence, frameRates, frameToSeconds, planAnchor, sequenceSchema, setShotTiming, shotKey } from "../../domain/sequence";
import type { Sequence, TimedShot } from "../../domain/sequence";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { Button, Card } from "../ui";
import SequenceChecks from "./SequenceChecks";
import ShotRenderPicker from "./ShotRenderPicker";
import MontageExportPanel from "./MontageExportPanel";

const field = "rounded border border-border bg-background px-2 py-1 text-sm";

function ShotTimingForm({ sequence, shot, title, save }: Readonly<{
  sequence: Sequence;
  shot: TimedShot;
  title: string;
  save: (sequence: Sequence) => void;
}>) {
  const [error, setError] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const start = Number(data.get("start"));
    const end = Number(data.get("end"));
    const result = sequenceSchema.safeParse(setShotTiming(sequence, { ...shot, start, end }));
    setError(!result.success);
    if (result.success) save(result.data);
  }
  return (
    <form id={planAnchor(shot.sceneId, shot.shotId)} onSubmit={submit} className="flex flex-wrap items-end gap-2">
      <span className="min-w-36 text-sm">{title}</span>
      <label className="grid gap-1 text-xs">Début (image)
        <input className={field + " w-24"} type="number" name="start" min="0" step="1" defaultValue={shot.start} required />
      </label>
      <label className="grid gap-1 text-xs">Fin exclue (image)
        <input className={field + " w-24"} type="number" name="end" min="1" step="1" defaultValue={shot.end} required />
      </label>
      <Button type="submit" size="sm" variant="secondary">Enregistrer le plan</Button>
      <span className="text-xs">{frameToSeconds(shot.end - shot.start, sequence.rate).toFixed(2)} s</span>
      {error && <span role="alert" className="text-sm">La fin doit être après le début.</span>}
    </form>
  );
}

export default function SequencePanel({ storyboard, scenes }: Readonly<{ storyboard: Storyboard; scenes: Scene[] }>) {
  const updateStoryboard = useStoryboardStore((state) => state.updateStoryboard);
  const shots = useShotLibraryStore((state) => state.shots);
  const [error, setError] = useState("");
  const sequence = storyboard.sequence ?? emptySequence();
  const rateLocked = sequence.shots.length > 0 || sequence.markers.length > 0 || Boolean(sequence.intentionalGaps?.length);
  const timings = new Map(sequence.shots.map((shot) => [shotKey(shot), shot]));
  function save(next: Sequence) {
    updateStoryboard(storyboard.id, { sequence: next, updatedAt: new Date().toISOString() });
  }
  function saveSettings(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fileName = String(data.get("fileName")).trim();
    const format = String(data.get("format")).trim();
    const durationSeconds = data.get("duration");
    const result = sequenceSchema.safeParse({
      ...sequence,
      rate: rateLocked ? sequence.rate : data.get("rate"),
      master: fileName || format || durationSeconds ? { fileName, format, durationSeconds: Number(durationSeconds) } : undefined,
    });
    setError(result.success ? "" : "Indiquez le fichier, le format et une durée positive, ou laissez les trois champs vides.");
    if (result.success) save(result.data);
  }
  function saveMarker(event: FormEvent<HTMLFormElement>, id?: string) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const marker = {
      id: id ?? crypto.randomUUID(),
      label: String(data.get("label")).trim(),
      frame: Number(data.get("frame")),
    };
    if (!marker.label || !Number.isSafeInteger(marker.frame) || marker.frame < 0) return;
    save({ ...sequence, markers: id ? sequence.markers.map((item) => item.id === id ? marker : item) : [...sequence.markers, marker] });
    if (!id) form.reset();
  }
  return (
    <Card className="space-y-4 p-4">
      <details>
        <summary className="cursor-pointer font-semibold">Chronométrage</summary>
        <p className="my-2 text-sm text-foreground-secondary">Repères et plans sont enregistrés dans le storyboard. Les bornes sont en images ; la fin est exclue.</p>
        <form onSubmit={saveSettings} className="flex flex-wrap items-end gap-2">
          <label className="grid gap-1 text-xs">Cadence (i/s)
            <select className={field} name="rate" defaultValue={sequence.rate} disabled={rateLocked}>
              {Object.keys(frameRates).map((rate) => <option key={rate}>{rate}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-xs">Fichier audio maître (facultatif)
            <input className={field} name="fileName" defaultValue={sequence.master?.fileName} placeholder="master.wav" />
          </label>
          <label className="grid gap-1 text-xs">Format audio
            <input className={field + " w-24"} name="format" defaultValue={sequence.master?.format} placeholder="WAV" />
          </label>
          <label className="grid gap-1 text-xs">Durée audio (s)
            <input className={field + " w-24"} name="duration" type="number" min="0.001" step="any" defaultValue={sequence.master?.durationSeconds} />
          </label>
          <Button type="submit" size="sm" variant="secondary">Enregistrer les réglages</Button>
        </form>
        {rateLocked && <p className="text-sm text-foreground-secondary">Cadence verrouillée pour conserver la synchronisation des repères et des coupes.</p>}
        {error && <p role="alert" className="text-sm">{error}</p>}
        <h4 className="mb-2 mt-4 font-medium">Repères</h4>
        {[...sequence.markers, undefined].map((marker) => (
          <form key={marker?.id ?? "new-marker"} onSubmit={(event) => saveMarker(event, marker?.id)} className="mb-2 flex flex-wrap items-end gap-2">
            <label className="grid gap-1 text-xs">Nom du repère
              <input className={field} name="label" required defaultValue={marker?.label} />
            </label>
            <label className="grid gap-1 text-xs">Position (image)
              <input className={field + " w-24"} name="frame" type="number" min="0" step="1" defaultValue={marker?.frame ?? 0} required />
            </label>
            <Button type="submit" size="sm" variant="secondary">{marker ? "Enregistrer le repère" : "Ajouter un repère"}</Button>
            {marker && <Button type="button" size="sm" variant="ghost" onClick={() => save({ ...sequence, markers: sequence.markers.filter((item) => item.id !== marker.id) })}>Supprimer</Button>}
          </form>
        ))}
        <h4 className="mb-2 mt-4 font-medium">Plans</h4>
        {scenes.map((scene) => (
          <fieldset key={scene.id} className="mb-2 space-y-2 rounded border border-border p-2">
            <legend className="px-1 text-sm">{scene.title}</legend>
            {scene.shotIds.map((shotId) => {
              const key = shotKey({ sceneId: scene.id, shotId });
              const timed = timings.get(key);
              const shot = timed ?? { sceneId: scene.id, shotId, start: 0, end: 1 };
              const sourceShot = shots.find((item) => item.id === shotId);
              return <div key={key} className="space-y-2">
                <ShotTimingForm sequence={sequence} shot={shot} title={sourceShot?.title || shotId} save={save} />
                {sourceShot && <ShotRenderPicker shot={sourceShot} />}
              </div>;
            })}
          </fieldset>
        ))}
        <SequenceChecks sequence={sequence} scenes={scenes} shots={shots} save={save} />
        <MontageExportPanel sequence={sequence} title={storyboard.title} scenes={scenes} shots={shots} />
      </details>
    </Card>
  );
}
