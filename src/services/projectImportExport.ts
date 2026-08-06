import { collectProjectGraph, remapProjectExport } from "@/domain/projectGraph";
import { useLibraryStore } from "@/stores/libraryStore";
import { useProjectStore } from "@/stores/projectStore";
import { useSceneStore } from "@/stores/sceneStore";
import { useShotLibraryStore } from "@/stores/shotLibraryStore";
import { useStoryboardStore } from "@/stores/storyboardStore";
import { exportProject, importProject, type ProjectExport } from "@/utils/projectExport";
import type { Project } from "../../type/project";

interface StoreCollection {
  projectStore: ReturnType<typeof useProjectStore.getState>;
  storyboardStore: ReturnType<typeof useStoryboardStore.getState>;
  sceneStore: ReturnType<typeof useSceneStore.getState>;
  shotLibraryStore: ReturnType<typeof useShotLibraryStore.getState>;
  libraryStore: ReturnType<typeof useLibraryStore.getState>;
}

function getStores(): StoreCollection {
  return {
    projectStore: useProjectStore.getState(),
    storyboardStore: useStoryboardStore.getState(),
    sceneStore: useSceneStore.getState(),
    shotLibraryStore: useShotLibraryStore.getState(),
    libraryStore: useLibraryStore.getState(),
  };
}

function getGraphState(stores: StoreCollection) {
  return {
    projects: stores.projectStore.projects,
    characters: stores.storyboardStore.characters,
    locations: stores.storyboardStore.locations,
    storyboards: stores.storyboardStore.storyboards,
    scenes: stores.sceneStore.scenes,
    shots: stores.shotLibraryStore.shots,
    libraryItems: stores.libraryStore.items,
  };
}

function importEntity<T extends { id: string }>(
  entity: T,
  existingEntities: T[],
  replaceExisting: boolean,
  add: (value: T) => void,
  update: (id: string, value: T) => void,
) {
  const exists = existingEntities.some((candidate) => candidate.id === entity.id);
  if (exists && replaceExisting) update(entity.id, entity);
  if (!exists) add(entity);
}

function importAllEntities(
  entities: ProjectExport,
  replaceExisting: boolean,
  stores: StoreCollection,
) {
  importEntity<Project>(
    entities.project,
    stores.projectStore.projects,
    replaceExisting,
    stores.projectStore.addProject,
    stores.projectStore.updateProject,
  );

  const importMany = <T extends { id: string }>(
    values: T[],
    existing: T[],
    add: (value: T) => void,
    update: (id: string, value: T) => void,
  ) => {
    values.forEach((value) =>
      importEntity(value, existing, replaceExisting, add, update),
    );
  };

  importMany(
    entities.libraryItems,
    stores.libraryStore.items,
    stores.libraryStore.addItemWithId,
    stores.libraryStore.updateItem,
  );
  importMany(
    entities.characters,
    stores.storyboardStore.characters,
    stores.storyboardStore.addCharacter,
    stores.storyboardStore.updateCharacter,
  );
  importMany(
    entities.locations,
    stores.storyboardStore.locations,
    stores.storyboardStore.addLocation,
    stores.storyboardStore.updateLocation,
  );
  importMany(
    entities.shots,
    stores.shotLibraryStore.shots,
    stores.shotLibraryStore.addShot,
    stores.shotLibraryStore.updateShot,
  );
  importMany(
    entities.scenes,
    stores.sceneStore.scenes,
    stores.sceneStore.addScene,
    stores.sceneStore.updateScene,
  );
  importMany(
    entities.storyboards,
    stores.storyboardStore.storyboards,
    stores.storyboardStore.addStoryboard,
    stores.storyboardStore.updateStoryboard,
  );
}

async function exportGraph(projectId: string): Promise<void> {
  const stores = getStores();
  const graph = collectProjectGraph(projectId, getGraphState(stores));
  await exportProject(
    graph.project,
    graph.characters,
    graph.locations,
    graph.storyboards,
    graph.scenes,
    graph.shots,
    graph.libraryItems,
  );
}

export class ProjectImportExportService {
  static async exportCurrentProject(): Promise<void> {
    const project = useProjectStore.getState().currentProject;
    if (!project) throw new Error("Aucun projet sélectionné");
    await exportGraph(project.id);
  }

  static async exportProjectById(projectId: string): Promise<void> {
    await exportGraph(projectId);
  }

  static async importProjectFromFile(
    file: File,
    options: {
      replaceExisting?: boolean;
      setAsCurrent?: boolean;
      generateNewIds?: boolean;
    } = {},
  ): Promise<Project> {
    const {
      replaceExisting = false,
      setAsCurrent = true,
      generateNewIds = true,
    } = options;
    const parsed = await importProject(file);
    const entities = generateNewIds ? remapProjectExport(parsed) : parsed;
    const stores = getStores();
    const existingProject = stores.projectStore.projects.some(
      (project) => project.id === entities.project.id,
    );

    if (existingProject && !replaceExisting) {
      throw new Error(
        `Un projet avec l'ID ${entities.project.id} existe déjà. ` +
          "Remplacez-le ou générez de nouveaux identifiants.",
      );
    }

    importAllEntities(entities, replaceExisting, stores);
    if (setAsCurrent) stores.projectStore.setCurrentProject(entities.project);
    return entities.project;
  }
}
