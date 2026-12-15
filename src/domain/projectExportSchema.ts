import { sequenceSchema } from "./sequence";
import { z } from "zod";
import type { ProjectExport } from "../utils/projectExport";

const id = z.string().trim().min(1);
const entity = z.object({ id }).loose();
const project = z
  .object({
    id,
    title: z.string(),
    universe: z.object({ id, title: z.string() }).loose(),
  })
  .loose();
const character = entity.extend({
  name: z.string(),
  physical: z.object({
    immutableTraits: z.array(z.string()),
    defaultOutfit: entity.extend({ name: z.string(), elements: z.array(z.string()) }),
  }).loose(),
  psychology: z.object({ personality: z.array(entity.extend({ value: z.string() })) }).loose(),
  clothes: z.array(entity.extend({ name: z.string(), elements: z.array(z.string()) })),
});
const location = entity.extend({
  name: z.string(),
  type: z.enum(["interior", "exterior", "urban", "nature"]),
});
const libraryItem = entity.extend({
  type: z.enum(["image", "video", "character", "location"]),
  url: z.string(),
  tags: z.array(z.string()),
  createdAt: z.union([z.date(), z.iso.datetime()]),
  source: z.enum(["generated", "imported"]),
});
const shot = entity.extend({
  externalRenders: z.object({ mediaIds: z.array(id), selectedMediaId: id.optional() }).refine(
    ({ mediaIds, selectedMediaId }) => !selectedMediaId || mediaIds.includes(selectedMediaId),
  ).optional(),
  title: z.string(),
  location: z.string(),
  environment: z.record(z.string(), z.unknown()),
  time: z.string(),
  figuresCount: z.string(),
  characters: z.array(z.unknown()),
  camera: z.record(z.string(), z.unknown()),
  sound: entity.extend({ type: z.string() }),
  dialogue: z.array(
    entity.extend({
      speakerId: z.string(),
      startTime: z.number(),
      duration: z.number(),
      text: z.string(),
    }),
  ),
});
const scene = entity.extend({ title: z.string(), shotIds: z.array(id) });
const storyboard = entity.extend({ title: z.string(), sceneIds: z.array(id), sequence: sequenceSchema.optional() });

export const projectExportSchema = z
  .object({
    version: z.string().trim().min(1),
    exportDate: z.iso.datetime(),
    appVersion: z.string().optional(),
    project,
    characters: z.array(character),
    locations: z.array(location),
    storyboards: z.array(storyboard),
    scenes: z.array(scene),
    shots: z.array(shot),
    libraryItems: z.array(libraryItem),
  })
  .loose();

export function parseProjectExport(input: unknown): ProjectExport {
  return projectExportSchema.parse(input) as unknown as ProjectExport;
}
