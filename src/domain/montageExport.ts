import { frameRates, sequenceSchema, shotKey } from "./sequence";
import type { Sequence, TimedShot } from "./sequence";
import { inspectSequence } from "./sequenceValidation";

export const masterKey = "master-audio";

export interface MontagePlan extends Pick<TimedShot, "sceneId" | "shotId"> {
  title: string;
  mediaId?: string;
  notes?: string;
  prompt?: string;
  negativePrompt?: string;
  variants?: { id: string; angle_note?: string; prompt: string }[];
  renderVersionIds?: string[];
  mediaDurationSeconds?: number;
}

export interface MontageAsset {
  fileName: string;
  size: number;
  videoDurationSeconds?: number;
}

export interface MontageInput {
  title: string;
  sequence: Sequence;
  plans: MontagePlan[];
  assets: ReadonlyMap<string, MontageAsset>;
}

const version = { version: 1 };

const safeExtension = (name: string) => {
  const match = /\.([a-z0-9]{1,8})$/i.exec(name);
  if (!match) throw new Error("Un média ne comporte pas d’extension reconnue.");
  return match[1].toLowerCase();
};

export function buildMontage({ title, sequence, plans, assets }: MontageInput) {
  sequenceSchema.parse(sequence);
  if (!plans.length) throw new Error("Aucun plan à exporter.");
  const validation = inspectSequence(sequence, plans.map((p) => ({
    ...p, mediaAvailable: Boolean(p.mediaId && assets.get(p.mediaId)?.size),
  })));
  const blocked = validation.find((issue) => issue.severity === "error");
  if (blocked) throw new Error(blocked.message);
  if (sequence.master && !assets.get(masterKey)?.size) {
    throw new Error("Joignez le fichier audio maître.");
  }
  const fps = frameRates[sequence.rate].numerator / frameRates[sequence.rate].denominator;
  const samples = new Map(plans.map((p) => [shotKey(p), p]));
  const bindings = new Map<string, { id: string; sourceName: string; path: string }>();
  const rational = (n: number) => ({ OTIO_SCHEMA: "RationalTime.1", rate: fps, value: n });
  const range = (n: number, start = 0) => ({
    OTIO_SCHEMA: "TimeRange.1", start_time: rational(start), duration: rational(n),
  });

  function bind(key: string) {
    const prior = bindings.get(key);
    if (prior) return prior;
    const source = assets.get(key);
    if (!source?.size) throw new Error("Fichier local absent.");
    const entry = {
      id: key,
      sourceName: source.fileName,
      path: `media/${String(bindings.size + 1).padStart(3, "0")}.${safeExtension(source.fileName)}`,
    };
    bindings.set(key, entry);
    return entry;
  }

  function clip(name: string, key: string, duration: number, metadata: Record<string, string>, available = duration) {
    return {
      OTIO_SCHEMA: "Clip.1", name, source_range: range(duration), metadata,
      media_reference: {
        OTIO_SCHEMA: "ExternalReference.1", name,
        target_url: bind(key).path, available_range: range(available), metadata: {},
      },
      effects: [], markers: [],
    };
  }

  const warnings: string[] = [];
  const edits = sequence.shots.filter((shot) => samples.has(shotKey(shot))).map((shot) => {
    const plan = samples.get(shotKey(shot))!;
    const duration = shot.end - shot.start;
    const measured = assets.get(plan.mediaId!)?.videoDurationSeconds;
    const available = measured === undefined ? duration : Math.floor(measured * fps + 1e-6);
    if (!Number.isSafeInteger(available) || available < duration) {
      throw new Error(`${plan.title} : rendu trop court ou illisible (${available} images disponibles, ${duration} prévues).`);
    }
    if (available - duration > 1) warnings.push(`${plan.title} : le rendu est plus long (${available} images) et sera coupé à ${duration} images.`);
    return {
      start: shot.start, end: shot.end,
      item: clip(plan.title, plan.mediaId!, duration, { sceneId: shot.sceneId, shotId: shot.shotId }, available),
      shot: {
        ...shot, title: plan.title, mediaId: plan.mediaId, notes: plan.notes,
        prompt: plan.prompt, negativePrompt: plan.negativePrompt,
        variants: plan.variants, renderVersionIds: plan.renderVersionIds,
      },
    };
  });
  const gaps = (sequence.intentionalGaps ?? []).map((gap) => ({
    start: gap.start, end: gap.end,
    item: { OTIO_SCHEMA: "Gap.1", name: "Noir intentionnel", source_range: range(gap.end - gap.start), metadata: {}, effects: [], markers: [] },
  }));
  const schedule = [...edits, ...gaps].sort((a, b) => a.start - b.start);
  const durationFrames = schedule[schedule.length - 1]?.end ?? 0;
  if (sequence.markers.some((mark) => mark.frame > durationFrames)) {
    throw new Error("Un repère est placé après la fin de la séquence.");
  }
  const markers = sequence.markers.map((mark) => ({
    OTIO_SCHEMA: "Marker.2", name: mark.label, color: "RED", marked_range: range(0, mark.frame), metadata: { id: mark.id },
  }));
  const track = (name: string, kind: string, children: unknown[]) => ({
    OTIO_SCHEMA: "Track.1", name, kind, children, metadata: {}, effects: [], markers: [],
  });
  const children = [track("Image", "Video", schedule.map(({ item }) => item))];
  if (sequence.master) children.push(track("Piste maître", "Audio", [clip("Piste maître", masterKey, durationFrames, {})]));
  const otio = {
    OTIO_SCHEMA: "Timeline.1", name: title, global_start_time: rational(0), metadata: {},
    tracks: { OTIO_SCHEMA: "Stack.1", name: "Séquence", children, markers, metadata: {}, effects: [] },
  };
  return {
    otio, warnings,
    manifest: {
      ...version, title, cadence: frameRates[sequence.rate], durationFrames,
      markers: sequence.markers, audioMaster: sequence.master, shots: edits.map(({ shot }) => shot),
      intentionalGaps: sequence.intentionalGaps ?? [], media: [...bindings.values()],
    },
  };
}
