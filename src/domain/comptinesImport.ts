import { z } from "zod";
import type { AspectRatioType } from "../../type/image";
import type { Scene } from "../../type/scene";
import type { Shot } from "../../type/shot";
import type { Storyboard } from "../../type/storyboard";
import { createEmptyShot } from "./factories";
import { emptySequence, sequenceSchema } from "./sequence";

const label = z.string().trim().min(1);
const time = z.number().nonnegative();
const variant = z.object({ id: label, angle_note: z.string().optional(), prompt: label });
const beatSchema = z.object({ label, start_sec: time, end_sec: time, summary: z.string().optional() });
const imageSchema = z.object({
  id: label, beat_label: label, timestamp_sec: time,
  scene: z.string().optional(), prompt: label, negative_prompts: z.string().optional(),
  variants: z.array(variant).max(100).default([]),
});
// Keep the original normalization for stable IDs, including imports made before metadata was saved.
const identitySchema = z.object({
  title: label,
  notes: z.string().optional(),
  beats: z.array(beatSchema).min(1).max(500),
  images: z.array(imageSchema).min(1).max(2000),
});
const details = z.record(z.string(), z.unknown());
const sourceVariant = variant.extend({ camera: details.optional() }).loose();
const sourceBeat = beatSchema.extend({ importance: z.string().optional() }).loose();
const sourceImage = imageSchema.extend({
  style_overrides: z.string().optional(), camera: details.optional(), environment: details.optional(),
  characters: z.array(details).optional(),
  variants: z.array(sourceVariant).max(100).default([]),
}).loose();
const sourceSchema = identitySchema.extend({
  style: z.string().optional(), aspect_ratio: label.optional(),
  beats: z.array(sourceBeat).min(1).max(500),
  images: z.array(sourceImage).min(1).max(2000),
}).loose();
const nativeRatios: ReadonlySet<string> = new Set(["1:1", "4:3", "16:9", "21:9", "9:16", "2.35:1", "3:2"]);

function unknownKeys(value: object, accepted: object, scope: string, unknown: Set<string>) {
  for (const key of Object.keys(value)) {
    if (!Object.prototype.hasOwnProperty.call(accepted, key)) unknown.add(`${scope}.${key}`);
  }
}


export interface ComptinesPreview {
  storyboard: Storyboard;
  scenes: Scene[];
  shots: Shot[];
  warnings: string[];
}

function unique(values: string[], labelName: string) {
  if (new Set(values).size !== values.length) throw new Error(`${labelName} dupliqué : import impossible.`);
}

function validateBeats(beats: z.infer<typeof sourceSchema>["beats"]) {
  unique(beats.map((b) => b.label), "Libellé de scène");
  const ordered = [...beats].sort((a, b) => a.start_sec - b.start_sec);
  ordered.forEach((beat, index) => {
    if (beat.end_sec <= beat.start_sec || (index > 0 && beat.start_sec < ordered[index - 1].end_sec)) {
      throw new Error(`Bornes ou chevauchement invalides : ${beat.label}.`);
    }
  });
  return ordered;
}

export async function previewComptines(data: unknown, projectId: string): Promise<ComptinesPreview> {
  const source = sourceSchema.parse(data);
  const beats = validateBeats(source.beats);
  unique(source.images.map((image) => image.id), "Identifiant d’image");
  const keyBytes = new TextEncoder().encode(JSON.stringify([projectId, identitySchema.parse(source)]));
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", keyBytes));
  const namespace = `comptines-${Array.from(hash, (n) => n.toString(16).padStart(2, "0")).join("")}`;
  const sceneMap = new Map(beats.map((beat, i) => [beat.label, `${namespace}:scene:${i}`]));
  const sequence = emptySequence();
  const shots: Shot[] = [];
  const warnings = ["Le minutage est indicatif, sans piste maître. Vérifiez le calage sur l’audio avant transmission."];
  const unknown = new Set<string>();
  unknownKeys(source, sourceSchema.shape, "storyboard", unknown);
  for (const beat of source.beats) unknownKeys(beat, sourceBeat.shape, "scène", unknown);
  for (const image of source.images) {
    unknownKeys(image, sourceImage.shape, "image", unknown);
    for (const alternative of image.variants) unknownKeys(alternative, sourceVariant.shape, "variante", unknown);
    if (!sceneMap.has(image.beat_label)) throw new Error(`Scène inconnue pour ${image.id}.`);
    unique(image.variants.map((variant) => variant.id), "Identifiant de variante");
  }

  if (unknown.size) {
    const fields = [...unknown].sort().slice(0, 10).join(", ");
    warnings.push(`Champs non importés : ${fields}${unknown.size > 10 ? ", …" : ""}.`);
  }

  const scenes = beats.map((beat, i) => {
    const sceneId = sceneMap.get(beat.label)!;
    const images = source.images.filter((image) => image.beat_label === beat.label).sort((a, b) => a.timestamp_sec - b.timestamp_sec);
    if (!images.length) warnings.push(`Aucune image pour « ${beat.label} ».`);
    if (images.length && images[0].timestamp_sec > beat.start_sec) warnings.push(`Le début de « ${beat.label} » n’est pas couvert.`);
    const shotIds = images.map((image, index) => {
      const next = index + 1 < images.length ? images[index + 1].timestamp_sec : beat.end_sec;
      const start = Math.round(image.timestamp_sec * 25);
      const end = Math.round(next * 25);
      if (image.timestamp_sec < beat.start_sec || image.timestamp_sec >= beat.end_sec || start >= end) {
        throw new Error(`Minutage ambigu ou hors scène pour ${image.id}.`);
      }
      const id = `${namespace}:shot:${i}:${index}`;
      const base = createEmptyShot(projectId, shots.length + 1, () => id);
      shots.push({
        ...base, id, title: image.scene || image.id, description: image.prompt,
        aspectRatio: source.aspect_ratio && nativeRatios.has(source.aspect_ratio)
          ? source.aspect_ratio as AspectRatioType : base.aspectRatio,
        storyboardSource: {
          prompt: image.prompt,
          negativePrompt: image.negative_prompts,
          variants: image.variants.map(({ id, angle_note, prompt, camera }) => ({ id, angle_note, prompt, camera })),
          metadata: {
            imageId: image.id, aspectRatio: source.aspect_ratio, style: source.style,
            styleOverrides: image.style_overrides, beatImportance: beat.importance, camera: image.camera,
            environment: image.environment, characters: image.characters,
          },
        },
      });
      sequence.shots.push({ sceneId, shotId: id, start, end });
      return id;
    });
    sequence.markers.push({ id: `${sceneId}:marker`, label: beat.label, frame: Math.round(beat.start_sec * 25) });
    return { id: sceneId, title: beat.label, description: beat.summary, shotIds };
  });
  return {
    storyboard: { id: namespace, projectId, title: source.title, description: source.notes, sceneIds: scenes.map(({ id }) => id), sequence: sequenceSchema.parse(sequence) },
    warnings, scenes, shots,
  };
}
