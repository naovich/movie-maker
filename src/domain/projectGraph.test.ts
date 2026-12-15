import { describe, expect, it } from "vitest";
import type { ProjectExport } from "../utils/projectExport";
import {
  collectProjectGraph,
  deleteProjectGraph,
  findMediaReferences,
  remapProjectExport,
  type ProjectGraphState,
} from "./projectGraph";

const date = new Date("2026-01-01T00:00:00.000Z");

function createState(): ProjectGraphState {
  const character = {
    id: "char-1",
    name: "Alice",
    projectId: "project-1",
    physical: {
      immutableTraits: [],
      visualRefs: ["media-visual"],
      defaultOutfit: {
        id: "outfit-default",
        name: "Défaut",
        elements: [],
        imageRefs: ["media-outfit"],
      },
    },
    psychology: { personality: [] },
    clothes: [
      { id: "outfit-1", name: "Tenue", elements: [], imageRefs: ["media-clothes"] },
    ],
    photoIds: {
      headshot: "media-head",
      headShootProfile: "media-profile",
      fullBody: "media-body",
      fullBack: "media-back",
      others: ["media-other"],
    },
    relations: [{ targetCharacterId: "char-global", relationType: "friend" }],
  };
  const globalCharacter = {
    ...character,
    id: "char-global",
    name: "Global",
    projectId: undefined,
    photoIds: undefined,
    relations: undefined,
  };
  const location = {
    id: "location-1",
    name: "Studio",
    type: "interior" as const,
    projectId: "project-1",
    mainPhotoId: "media-location",
    otherPhotoIds: ["media-location-other"],
  };
  const shot = {
    id: "shot-1",
    title: "Shot",
    projectId: "project-1",
    location: "interior" as const,
    environment: {},
    time: "morning" as const,
    figuresCount: "one" as const,
    characters: [],
    camera: {
      cameraAngle: "eye_level" as const,
      cameraType: "dslr" as const,
      cameraStyle: "static" as const,
      colorGrading: "unspecified" as const,
      movement: "static" as const,
    },
    sound: { id: "sound-1", type: "ambient" as const },
    dialogue: [
      {
        id: "dialogue-1",
        speakerId: "char-1",
        startTime: 0,
        duration: 1,
        text: "Bonjour",
      },
    ],
    characterIds: ["char-global"],
    locationId: "location-1",
    startImageId: "media-start",
    endImageId: "media-end",
    generatedVideoId: "media-video",
  };
  const libraryIds = [
    "media-head",
    "media-profile",
    "media-body",
    "media-back",
    "media-other",
    "media-visual",
    "media-outfit",
    "media-clothes",
    "media-location",
    "media-location-other",
    "media-start",
    "media-end",
    "media-video",
    "media-scene-video",
  ];

  return {
    projects: [
      { id: "project-1", title: "Projet", universe: { id: "universe-1", title: "U" } },
      { id: "project-2", title: "Autre", universe: { id: "universe-2", title: "U2" } },
    ],
    characters: [
      character,
      globalCharacter,
      { ...globalCharacter, id: "char-unrelated", name: "Sans lien" },
    ],
    locations: [
      location,
      {
        ...location,
        id: "location-unrelated",
        name: "Sans lien",
        projectId: undefined,
        mainPhotoId: undefined,
        otherPhotoIds: undefined,
      },
    ],
    storyboards: [
      {
        id: "storyboard-1",
        title: "Storyboard",
        projectId: "project-1",
        sceneIds: ["scene-1"],
        metadata: { characterIds: ["char-1"], locationIds: ["location-1"] },
      },
    ],
    scenes: [
      {
        id: "scene-1",
        title: "Scene",
        shotIds: ["shot-1"],
        generatedVideoId: "media-scene-video",
      },
    ],
    shots: [shot],
    libraryItems: [
      ...libraryIds.map((id) => ({
        id,
        type: id.includes("video") ? ("video" as const) : ("image" as const),
        url: `https://example.test/${id}`,
        tags: [],
        createdAt: date.toISOString(),
        source: "imported" as const,
      })),
      {
        id: "media-project",
        type: "image",
        url: "https://example.test/project",
        tags: [],
        createdAt: date.toISOString(),
        source: "imported",
        projectId: "project-1",
        sceneId: "scene-1",
        characterId: "char-1",
        locationId: "location-1",
      },
      {
        id: "media-unrelated",
        type: "image",
        url: "https://example.test/unrelated",
        tags: [],
        createdAt: date.toISOString(),
        source: "imported",
      },
    ],
  };
}

function asExport(state: ProjectGraphState): ProjectExport {
  return {
    version: "1.0.0",
    exportDate: date.toISOString(),
    ...collectProjectGraph("project-1", state),
  };
}

describe("rendus externes", () => {
  it("conserve et remappe toutes les prises, y compris les médias globaux", () => {
    const state = createState();
    state.shots[0].externalRenders = {
      mediaIds: ["media-unrelated", "media-video"], selectedMediaId: "media-unrelated",
    };
    expect(findMediaReferences("media-unrelated", state)).toContain("shot:shot-1");
    const backup = asExport(state);
    expect(backup.libraryItems.some((item) => item.id === "media-unrelated")).toBe(true);
    let next = 0;
    const copy = remapProjectExport(backup, () => `copie-${++next}`);
    const selected = copy.shots[0].externalRenders?.selectedMediaId;
    expect(selected).not.toEqual("media-unrelated");
    expect(copy.shots[0].externalRenders?.mediaIds).toContain(selected);
    expect(copy.libraryItems.find((item) => item.id === selected)?.url).toBe("https://example.test/unrelated");
  });
});

describe("collectProjectGraph", () => {
  it("collecte le graphe et les médias globaux réellement référencés", () => {
    const graph = collectProjectGraph("project-1", createState());
    expect(graph.characters.map(({ id }) => id)).toEqual(["char-1", "char-global"]);
    expect(graph.libraryItems.some(({ id }) => id === "media-unrelated")).toBe(false);
    expect(graph.libraryItems.some(({ id }) => id === "media-head")).toBe(true);
    expect(graph.libraryItems.some(({ id }) => id === "media-project")).toBe(true);
  });

  it("rejette un projet inconnu", () => {
    expect(() => collectProjectGraph("missing", createState())).toThrow("introuvable");
  });

  it("accepte des métadonnées et références optionnelles absentes", () => {
    const state = createState();
    state.storyboards.push({
      id: "storyboard-empty",
      title: "Vide",
      projectId: "project-1",
      sceneIds: [],
    });
    state.shots.push({
      ...state.shots[0],
      id: "shot-empty",
      characterIds: undefined,
      locationId: undefined,
      projectId: "project-1",
    });
    const graph = collectProjectGraph("project-1", state);
    expect(graph.shots.some(({ id }) => id === "shot-empty")).toBe(true);
  });
});

describe("remapProjectExport", () => {
  it("génère tous les IDs avant de reconstruire les références", () => {
    let sequence = 0;
    const original = asExport(createState());
    const remapped = remapProjectExport(original, () => `new-${++sequence}`);
    const character = remapped.characters.find(({ name }) => name === "Alice")!;
    const location = remapped.locations[0];
    const shot = remapped.shots[0];
    const scene = remapped.scenes[0];
    const storyboard = remapped.storyboards[0];
    const mediaIds = new Set(remapped.libraryItems.map(({ id }) => id));

    expect(remapped.project.id).not.toBe(original.project.id);
    expect(remapped.project.universe.id).not.toBe(original.project.universe.id);
    expect(mediaIds.has(character.photoIds?.headshot ?? "")).toBe(true);
    expect(mediaIds.has(character.physical.visualRefs?.[0] ?? "")).toBe(true);
    expect(mediaIds.has(character.clothes[0].imageRefs?.[0] ?? "")).toBe(true);
    expect(mediaIds.has(location.mainPhotoId ?? "")).toBe(true);
    expect(shot.characterIds).toContain(
      remapped.characters.find(({ name }) => name === "Global")?.id,
    );
    expect(shot.sound.id).not.toBe("sound-1");
    expect(shot.dialogue[0].speakerId).toBe(character.id);
    expect(scene.shotIds).toEqual([shot.id]);
    expect(storyboard.sceneIds).toEqual([scene.id]);
    expect(remapped.libraryItems.find(({ id }) => id === mediaIds.values().next().value)).toBeDefined();
    expect(remapped.libraryItems.find(({ url }) => url.endsWith("/project"))?.sceneId).toBe(scene.id);
  });

  it("conserve les références externes absentes de l'export", () => {
    const original = asExport(createState());
    original.characters[0].relations = [
      { targetCharacterId: "external-character", relationType: "friend" },
    ];
    original.locations[0].projectId = undefined;
    original.shots[0].projectId = undefined;
    original.storyboards[0].projectId = undefined;
    original.storyboards[0].metadata = undefined;
    const remapped = remapProjectExport(original, () => crypto.randomUUID());
    expect(remapped.characters[0].relations?.[0].targetCharacterId).toBe(
      "external-character",
    );
    expect(remapped.locations[0].projectId).toBeUndefined();
    expect(remapped.shots[0].projectId).toBeUndefined();
    expect(remapped.storyboards[0].metadata).toBeUndefined();
  });

  it("gère un graphe minimal sans références optionnelles", () => {
    const original = asExport(createState());
    original.characters = [];
    original.locations = [];
    original.libraryItems = [];
    original.shots = [];
    original.scenes = [];
    original.storyboards = [];
    const remapped = remapProjectExport(original);
    expect(remapped.project.id).not.toBe(original.project.id);
    expect(remapped.characters).toEqual([]);
  });
});

describe("deleteProjectGraph", () => {
  it("supprime les entités possédées par le projet", () => {
    const result = deleteProjectGraph("project-1", createState());
    expect(result.next.projects.map(({ id }) => id)).toEqual(["project-2"]);
    expect(result.next.storyboards).toEqual([]);
    expect(result.next.scenes).toEqual([]);
    expect(result.next.shots).toEqual([]);
    expect(result.next.characters.map(({ id }) => id)).toEqual([
      "char-global",
      "char-unrelated",
    ]);
    expect(result.deleted.libraryItems.map(({ id }) => id)).toEqual(["media-project"]);
  });

  it("préserve une scène et un shot encore utilisés par un autre projet", () => {
    const state = createState();
    state.storyboards.push({
      id: "storyboard-2",
      title: "Partagé",
      projectId: "project-2",
      sceneIds: ["scene-1"],
    });
    const result = deleteProjectGraph("project-1", state);
    expect(result.next.scenes).toHaveLength(1);
    expect(result.next.shots).toHaveLength(1);
    expect(result.deleted.scenes).toHaveLength(0);
  });
});

describe("findMediaReferences", () => {
  it("retourne les références dans chaque type d'entité", () => {
    const state = createState();
    expect(findMediaReferences("media-head", state)).toEqual(["personnage:char-1"]);
    expect(findMediaReferences("media-location", state)).toEqual(["lieu:location-1"]);
    expect(findMediaReferences("media-start", state)).toEqual(["shot:shot-1"]);
    expect(findMediaReferences("media-scene-video", state)).toEqual(["scène:scene-1"]);
    expect(findMediaReferences("missing", state)).toEqual([]);
  });
});
