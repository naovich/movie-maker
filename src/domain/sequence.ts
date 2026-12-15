import { z } from "zod";

export const frameRates = {
  "23.976": { numerator: 24000, denominator: 1001 },
  "24": { numerator: 24, denominator: 1 },
  "25": { numerator: 25, denominator: 1 },
  "29.97": { numerator: 30000, denominator: 1001 },
  "30": { numerator: 30, denominator: 1 },
  "50": { numerator: 50, denominator: 1 },
  "59.94": { numerator: 60000, denominator: 1001 },
  "60": { numerator: 60, denominator: 1 },
} as const;

const frame = z.number().int().nonnegative();
const id = z.string().min(1);
export const sequenceSchema = z.object({
  version: z.literal(1),
  rate: z.enum(["23.976", "24", "25", "29.97", "30", "50", "59.94", "60"]),
  master: z.object({
    fileName: id,
    format: id,
    durationSeconds: z.number().positive(),
  }).optional(),
  intentionalGaps: z.array(z.object({ id, start: frame, end: frame })).optional(),
  markers: z.array(z.object({ id, label: z.string(), frame })),
  shots: z.array(z.object({ sceneId: id, shotId: id, start: frame, end: frame })),
}).superRefine((sequence, context) => {
  const keys = new Set<string>();
  sequence.shots.forEach((shot, index) => {
    const key = shotKey(shot);
    if (shot.end <= shot.start || keys.has(key)) {
      context.addIssue({ code: "custom", path: ["shots", index], message: "Bornes ou emplacement de plan invalides." });
    }
    keys.add(key);
  });
  const markerIds = new Set<string>();
  sequence.markers.forEach((marker, index) => {
    if (markerIds.has(marker.id)) {
      context.addIssue({ code: "custom", path: ["markers", index], message: "Identifiant de repère dupliqué." });
    }
    markerIds.add(marker.id);
  });
});

export type Sequence = z.infer<typeof sequenceSchema>;
export type TimedShot = Sequence["shots"][number];

export function shotKey(shot: Pick<TimedShot, "sceneId" | "shotId">): string {
  return JSON.stringify([shot.sceneId, shot.shotId]);
}

export function planAnchor(sceneId: string, shotId: string): string {
  return `plan-${encodeURIComponent(shotKey({ sceneId, shotId }))}`;
}

export function setShotTiming(sequence: Sequence, shot: TimedShot): Sequence {
  const key = shotKey(shot);
  return { ...sequence, shots: [...sequence.shots.filter((item) => shotKey(item) !== key), shot] };
}

export function frameToSeconds(frameNumber: number, rate: Sequence["rate"]): number {
  const { numerator, denominator } = frameRates[rate];
  return frameNumber * denominator / numerator;
}

export function emptySequence(): Sequence {
  return { version: 1, rate: "25", markers: [], shots: [] };
}
