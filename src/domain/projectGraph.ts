import type { LibraryItem } from "../../type/library";
import type { Location } from "../../type/location";
import type { Character } from "../../type/personne";
import type { Project } from "../../type/project";
import type { Scene } from "../../type/scene";
import type { Shot } from "../../type/shot";
import type { Storyboard } from "../../type/storyboard";
import type { ProjectExport } from "../utils/projectExport";

export interface ProjectGraphState {
  projects: Project[];
  characters: Character[];
  locations: Location[];
  storyboards: Storyboard[];
  scenes: Scene[];
  shots: Shot[];
  libraryItems: LibraryItem[];
}

export interface ProjectGraphEntities extends Omit<ProjectGraphState, "projects"> {
  project: Project;
}

export interface ProjectDeletionResult {
  next: ProjectGraphState;
  deleted: Omit<ProjectGraphState, "projects"> & { projects: Project[] };
}

type IdFactory = () => string;

const unique = <T>(values: Iterable<T>): T[] => [...new Set(values)];

function referencedCharacterIds(storyboards: Storyboard[], shots: Shot[]): Set<string> {
  return new Set([
    ...storyboards.flatMap((storyboard) => storyboard.metadata?.characterIds ?? []),
    ...shots.flatMap((shot) => shot.characterIds ?? []),
  ]);
}

function referencedLocationIds(storyboards: Storyboard[], shots: Shot[]): Set<string> {
  return new Set([
    ...storyboards.flatMap((storyboard) => storyboard.metadata?.locationIds ?? []),
    ...shots.flatMap((shot) => (shot.locationId ? [shot.locationId] : [])),
  ]);
}

function referencedLibraryIds(
  characters: Character[],
  locations: Location[],
  scenes: Scene[],
  shots: Shot[],
): Set<string> {
  const ids = new Set<string>();
  const add = (id?: string) => {
    if (id) ids.add(id);
  };

  for (const character of characters) {
    add(character.photoIds?.headshot);
    add(character.photoIds?.headShootProfile);
    add(character.photoIds?.fullBody);
    add(character.photoIds?.fullBack);
    character.photoIds?.others?.forEach(add);
    character.physical.visualRefs?.forEach(add);
    character.clothes.flatMap((outfit) => outfit.imageRefs ?? []).forEach(add);
  }

  for (const location of locations) {
    add(location.mainPhotoId);
    location.otherPhotoIds?.forEach(add);
  }

  for (const shot of shots) {
    add(shot.startImageId);
    add(shot.endImageId);
    add(shot.generatedVideoId);
    shot.externalRenders?.mediaIds.forEach(add);
  }

  scenes.forEach((scene) => add(scene.generatedVideoId));
  return ids;
}

export function collectProjectGraph(
  projectId: string,
  state: ProjectGraphState,
): ProjectGraphEntities {
  const project = state.projects.find((candidate) => candidate.id === projectId);
  if (!project) throw new Error(`Projet avec l'ID ${projectId} introuvable`);

  const storyboards = state.storyboards.filter((storyboard) => storyboard.projectId === projectId);
  const sceneIds = new Set(storyboards.flatMap((storyboard) => storyboard.sceneIds));
  const scenes = state.scenes.filter((scene) => sceneIds.has(scene.id));
  const shotIds = new Set(scenes.flatMap((scene) => scene.shotIds));
  const shots = state.shots.filter(
    (shot) => shot.projectId === projectId || shotIds.has(shot.id),
  );

  const characterIds = referencedCharacterIds(storyboards, shots);
  const characters = state.characters.filter(
    (character) => character.projectId === projectId || characterIds.has(character.id),
  );
  const locationIds = referencedLocationIds(storyboards, shots);
  const locations = state.locations.filter(
    (location) => location.projectId === projectId || locationIds.has(location.id),
  );
  const libraryIds = referencedLibraryIds(characters, locations, scenes, shots);
  const libraryItems = state.libraryItems.filter(
    (item) => item.projectId === projectId || libraryIds.has(item.id),
  );

  return { project, characters, locations, storyboards, scenes, shots, libraryItems };
}

function createIdMap(data: ProjectExport, idFactory: IdFactory): Map<string, string> {
  const ids = unique([
    data.project.id,
    data.project.universe.id,
    ...data.characters.map((entity) => entity.id),
    ...data.locations.map((entity) => entity.id),
    ...data.libraryItems.map((entity) => entity.id),
    ...data.shots.map((entity) => entity.id),
    ...data.shots.map((entity) => entity.sound.id),
    ...data.shots.flatMap((entity) => entity.dialogue.map((dialogue) => dialogue.id)),
    ...data.scenes.map((entity) => entity.id),
    ...data.storyboards.map((entity) => entity.id),
  ]);
  return new Map(ids.map((id) => [id, idFactory()]));
}

export function remapProjectExport(
  data: ProjectExport,
  idFactory: IdFactory = () => crypto.randomUUID(),
): ProjectExport {
  const ids = createIdMap(data, idFactory);
  const mapRequired = (id: string): string => ids.get(id) ?? id;
  const mapOptional = (id?: string): string | undefined =>
    id ? mapRequired(id) : undefined;
  const projectId = mapRequired(data.project.id);

  const characters = data.characters.map((character) => ({
    ...character,
    id: mapRequired(character.id),
    projectId: character.projectId === data.project.id ? projectId : character.projectId,
    relations: character.relations?.map((relation) => ({
      ...relation,
      targetCharacterId: mapRequired(relation.targetCharacterId),
    })),
    physical: {
      ...character.physical,
      visualRefs: character.physical.visualRefs?.map(mapRequired),
      defaultOutfit: {
        ...character.physical.defaultOutfit,
        id: mapRequired(character.physical.defaultOutfit.id),
        imageRefs: character.physical.defaultOutfit.imageRefs?.map(mapRequired),
      },
    },
    clothes: character.clothes.map((outfit) => ({
      ...outfit,
      id: mapRequired(outfit.id),
      imageRefs: outfit.imageRefs?.map(mapRequired),
    })),
    photoIds: character.photoIds
      ? {
          headshot: mapOptional(character.photoIds.headshot),
          headShootProfile: mapOptional(character.photoIds.headShootProfile),
          fullBody: mapOptional(character.photoIds.fullBody),
          fullBack: mapOptional(character.photoIds.fullBack),
          others: character.photoIds.others?.map(mapRequired),
        }
      : undefined,
  }));

  const locations = data.locations.map((location) => ({
    ...location,
    id: mapRequired(location.id),
    projectId: location.projectId === data.project.id ? projectId : location.projectId,
    mainPhotoId: mapOptional(location.mainPhotoId),
    otherPhotoIds: location.otherPhotoIds?.map(mapRequired),
  }));

  const libraryItems = data.libraryItems.map((item) => ({
    ...item,
    id: mapRequired(item.id),
    projectId: item.projectId === data.project.id ? projectId : item.projectId,
    sceneId: mapOptional(item.sceneId),
    characterId: mapOptional(item.characterId),
    locationId: mapOptional(item.locationId),
  }));

  const shots = data.shots.map((shot) => ({
    ...shot,
    id: mapRequired(shot.id),
    projectId: shot.projectId === data.project.id ? projectId : shot.projectId,
    startImageId: mapOptional(shot.startImageId),
    endImageId: mapOptional(shot.endImageId),
    generatedVideoId: mapOptional(shot.generatedVideoId),
    externalRenders: shot.externalRenders && {
      mediaIds: shot.externalRenders.mediaIds.map(mapRequired),
      selectedMediaId: mapOptional(shot.externalRenders.selectedMediaId),
    },
    characterIds: shot.characterIds?.map(mapRequired),
    locationId: mapOptional(shot.locationId),
    sound: { ...shot.sound, id: mapRequired(shot.sound.id) },
    dialogue: shot.dialogue.map((dialogue) => ({
      ...dialogue,
      id: mapRequired(dialogue.id),
      speakerId: mapRequired(dialogue.speakerId),
    })),
  }));

  const scenes = data.scenes.map((scene) => ({
    ...scene,
    id: mapRequired(scene.id),
    shotIds: scene.shotIds.map(mapRequired),
    generatedVideoId: mapOptional(scene.generatedVideoId),
  }));

  const storyboards = data.storyboards.map((storyboard) => ({
    ...storyboard,
    id: mapRequired(storyboard.id),
    projectId: storyboard.projectId === data.project.id ? projectId : storyboard.projectId,
    sceneIds: storyboard.sceneIds.map(mapRequired),
    sequence: storyboard.sequence && {
      ...storyboard.sequence,
      shots: storyboard.sequence.shots.map((shot) => ({
        ...shot,
        sceneId: mapRequired(shot.sceneId),
        shotId: mapRequired(shot.shotId),
      })),
    },
    metadata: storyboard.metadata
      ? {
          characterIds: storyboard.metadata.characterIds?.map(mapRequired),
          locationIds: storyboard.metadata.locationIds?.map(mapRequired),
        }
      : undefined,
  }));

  return {
    ...data,
    project: {
      ...data.project,
      id: projectId,
      universe: { ...data.project.universe, id: mapRequired(data.project.universe.id) },
    },
    characters,
    locations,
    libraryItems,
    shots,
    scenes,
    storyboards,
  };
}

export function deleteProjectGraph(
  projectId: string,
  state: ProjectGraphState,
): ProjectDeletionResult {
  const graph = collectProjectGraph(projectId, state);
  const deletedStoryboardIds = new Set(graph.storyboards.map((item) => item.id));
  const remainingStoryboards = state.storyboards.filter(
    (item) => !deletedStoryboardIds.has(item.id),
  );
  const retainedSceneIds = new Set(remainingStoryboards.flatMap((item) => item.sceneIds));
  const deletedScenes = graph.scenes.filter((scene) => !retainedSceneIds.has(scene.id));
  const deletedSceneIds = new Set(deletedScenes.map((item) => item.id));
  const remainingScenes = state.scenes.filter((item) => !deletedSceneIds.has(item.id));
  const retainedShotIds = new Set(remainingScenes.flatMap((item) => item.shotIds));
  const deletedShots = graph.shots.filter(
    (shot) => shot.projectId === projectId && !retainedShotIds.has(shot.id),
  );
  const deletedShotIds = new Set(deletedShots.map((item) => item.id));
  const deletedCharacters = state.characters.filter((item) => item.projectId === projectId);
  const deletedLocations = state.locations.filter((item) => item.projectId === projectId);
  const deletedLibraryItems = state.libraryItems.filter((item) => item.projectId === projectId);

  return {
    next: {
      projects: state.projects.filter((item) => item.id !== projectId),
      storyboards: remainingStoryboards,
      scenes: remainingScenes,
      shots: state.shots.filter((item) => !deletedShotIds.has(item.id)),
      characters: state.characters.filter((item) => item.projectId !== projectId),
      locations: state.locations.filter((item) => item.projectId !== projectId),
      libraryItems: state.libraryItems.filter((item) => item.projectId !== projectId),
    },
    deleted: {
      projects: [graph.project],
      storyboards: graph.storyboards,
      scenes: deletedScenes,
      shots: deletedShots,
      characters: deletedCharacters,
      locations: deletedLocations,
      libraryItems: deletedLibraryItems,
    },
  };
}

export function findMediaReferences(mediaId: string, state: ProjectGraphState): string[] {
  const references: string[] = [];
  for (const character of state.characters) {
    if (
      character.photoIds?.headshot === mediaId ||
      character.photoIds?.headShootProfile === mediaId ||
      character.photoIds?.fullBody === mediaId ||
      character.photoIds?.fullBack === mediaId ||
      character.photoIds?.others?.includes(mediaId) ||
      character.physical.visualRefs?.includes(mediaId) ||
      character.clothes.some((outfit) => outfit.imageRefs?.includes(mediaId))
    ) {
      references.push(`personnage:${character.id}`);
    }
  }
  for (const location of state.locations) {
    if (location.mainPhotoId === mediaId || location.otherPhotoIds?.includes(mediaId)) {
      references.push(`lieu:${location.id}`);
    }
  }
  for (const shot of state.shots) {
    if (
      shot.startImageId === mediaId ||
      shot.endImageId === mediaId ||
      shot.generatedVideoId === mediaId || shot.externalRenders?.mediaIds.includes(mediaId)
    ) {
      references.push(`shot:${shot.id}`);
    }
  }
  for (const scene of state.scenes) {
    if (scene.generatedVideoId === mediaId) references.push(`scène:${scene.id}`);
  }
  return references;
}
