// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";
import { createEmptyCharacter, createEmptyLocation, createEmptyShot } from "../domain/factories";
import { useLibraryStore } from "../stores/libraryStore";
import { useProjectStore } from "../stores/projectStore";
import { useSceneStore } from "../stores/sceneStore";
import { useShotLibraryStore } from "../stores/shotLibraryStore";
import { useStoryboardStore } from "../stores/storyboardStore";
import { ProjectLifecycleService } from "./projectLifecycle";

const project = {
  id: "project-1",
  title: "Projet",
  universe: { id: "universe-1", title: "Univers" },
};
const otherProject = {
  id: "project-2",
  title: "Autre",
  universe: { id: "universe-2", title: "Autre univers" },
};
const storyboard = {
  id: "storyboard-1",
  title: "Storyboard",
  projectId: project.id,
  sceneIds: ["scene-1"],
};
const scene = {
  id: "scene-1",
  title: "Scène",
  projectId: project.id,
  shotIds: ["shot-1"],
};
const shot = { ...createEmptyShot(project.id, 1, () => "fixed"), id: "shot-1" };
const character = { id: "character-1", ...createEmptyCharacter(() => "fixed"), projectId: project.id };
const location = { id: "location-1", ...createEmptyLocation(), projectId: project.id };
const media = {
  id: "media-1",
  type: "image" as const,
  url: "https://example.com/image.jpg",
  tags: [],
  projectId: project.id,
  createdAt: "2026-01-01T00:00:00.000Z",
  source: "imported" as const,
};
const otherMedia = { ...media, id: "media-2", projectId: otherProject.id };

beforeEach(() => {
  localStorage.clear();
  useProjectStore.setState({ projects: [project, otherProject], currentProject: project });
  useStoryboardStore.setState({
    storyboards: [storyboard],
    currentStoryboard: storyboard,
    characters: [character],
    locations: [location],
  });
  useSceneStore.setState({ scenes: [scene], currentScene: scene });
  useShotLibraryStore.setState({ shots: [shot], currentShot: shot, selectedShotId: shot.id });
  useLibraryStore.setState({
    items: [media, otherMedia],
    selectedItems: [media.id, otherMedia.id],
  });
});

describe("ProjectLifecycleService", () => {
  it("supprime atomiquement tout le graphe d’un projet", () => {
    ProjectLifecycleService.deleteProject(project.id);

    expect(useProjectStore.getState()).toMatchObject({
      projects: [otherProject],
      currentProject: null,
    });
    expect(useStoryboardStore.getState()).toMatchObject({
      storyboards: [], characters: [], locations: [], currentStoryboard: null,
    });
    expect(useSceneStore.getState()).toMatchObject({ scenes: [], currentScene: null });
    expect(useShotLibraryStore.getState()).toMatchObject({
      shots: [], currentShot: null, selectedShotId: null,
    });
    expect(useLibraryStore.getState()).toMatchObject({
      items: [otherMedia], selectedItems: [otherMedia.id],
    });
  });

  it("préserve les sélections qui ne font pas partie du projet supprimé", () => {
    useProjectStore.setState({ currentProject: otherProject });
    useStoryboardStore.setState({ currentStoryboard: null });
    useSceneStore.setState({ currentScene: null });
    useShotLibraryStore.setState({ currentShot: null, selectedShotId: null });

    ProjectLifecycleService.deleteProject(project.id);
    expect(useProjectStore.getState().currentProject).toEqual(otherProject);
  });

  it("refuse un média référencé et supprime un média libre", () => {
    useLibraryStore.setState({ items: [media], selectedItems: [media.id] });
    useStoryboardStore.setState({ characters: [{ ...character, photoIds: { headshot: media.id } }] });
    expect(() => ProjectLifecycleService.deleteMedia(media.id)).toThrow("encore utilisé");

    useStoryboardStore.setState({ characters: [] });
    ProjectLifecycleService.deleteMedia(media.id);
    expect(useLibraryStore.getState().items).toEqual([]);
  });
});
