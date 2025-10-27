import { useProjectStore } from '@/stores/projectStore';
import { useStoryboardStore } from '@/stores/storyboardStore';
import { useSceneStore } from '@/stores/sceneStore';
import { useShotLibraryStore } from '@/stores/shotLibraryStore';
import { useLibraryStore } from '@/stores/libraryStore';
import { exportProject, importProject, ProjectExport } from '@/utils/projectExport';
import { Project } from '../../type/project';
import { Character } from '../../type/personne';
import { Location } from '../../type/location';
import { Storyboard } from '../../type/storyboard';
import { Scene } from '../../type/scene';
import { Shot } from '../../type/shot';
import { LibraryItem } from '../../type/library';
import '../utils/debugImport'; // Pour activer le debug dans la console

/**
 * Type pour le générateur d'ID
 */
interface IdGenerator {
  generate: (oldId: string) => string;
  get: (oldId: string) => string | undefined;
  getOrFallback: (oldId: string | undefined) => string | undefined;
}

/**
 * Type pour les entités remappées
 */
interface RemappedEntities {
  project: Project;
  characters: Character[];
  locations: Location[];
  libraryItems: LibraryItem[];
  shots: Shot[];
  scenes: Scene[];
  storyboards: Storyboard[];
}

/**
 * Type pour les stores
 */
interface StoreCollection {
  projectStore: ReturnType<typeof useProjectStore.getState>;
  storyboardStore: ReturnType<typeof useStoryboardStore.getState>;
  sceneStore: ReturnType<typeof useSceneStore.getState>;
  shotLibraryStore: ReturnType<typeof useShotLibraryStore.getState>;
  libraryStore: ReturnType<typeof useLibraryStore.getState>;
}

/**
 * Service pour exporter et importer des projets
 */
export class ProjectImportExportService {
  /**
   * Exporte le projet courant avec toutes ses dépendances
   */
  static async exportCurrentProject(): Promise<void> {
    const projectStore = useProjectStore.getState();
    const storyboardStore = useStoryboardStore.getState();
    const sceneStore = useSceneStore.getState();
    const shotLibraryStore = useShotLibraryStore.getState();
    const libraryStore = useLibraryStore.getState();

    const currentProject = projectStore.currentProject;

    if (!currentProject) {
      throw new Error('Aucun projet sélectionné');
    }

    // Collecter les storyboards du projet
    const projectStoryboards = storyboardStore.storyboards.filter(
      sb => sb.projectId === currentProject.id
    );

    // Collecter tous les sceneIds référencés par les storyboards
    const sceneIds = new Set<string>();
    for (const sb of projectStoryboards) {
      for (const id of sb.sceneIds) {
        sceneIds.add(id);
      }
    }

    // Collecter les scènes
    const projectScenes = sceneStore.scenes.filter(scene =>
      sceneIds.has(scene.id)
    );

    // Collecter tous les shotIds référencés par les scènes
    const shotIds = new Set<string>();
    for (const scene of projectScenes) {
      for (const id of scene.shotIds) {
        shotIds.add(id);
      }
    }

    // Collecter les shots
    const projectShots = shotLibraryStore.shots.filter(shot =>
      shotIds.has(shot.id) || shot.projectId === currentProject.id
    );

    // Collecter les personnages du projet (ou globaux utilisés dans le projet)
    const projectCharacters = storyboardStore.characters.filter(char =>
      char.projectId === currentProject.id || !char.projectId
    );

    // Collecter les lieux du projet (ou globaux utilisés dans le projet)
    const projectLocations = storyboardStore.locations.filter(location =>
      location.projectId === currentProject.id || !location.projectId
    );

    // Collecter les library items du projet
    const projectLibraryItems = libraryStore.items.filter(item =>
      item.projectId === currentProject.id
    );

    // Exporter
    await exportProject(
      currentProject,
      projectCharacters,
      projectLocations,
      projectStoryboards,
      projectScenes,
      projectShots,
      projectLibraryItems
    );
  }

  /**
   * Exporte un projet spécifique par son ID
   */
  static async exportProjectById(projectId: string): Promise<void> {
    const projectStore = useProjectStore.getState();
    const storyboardStore = useStoryboardStore.getState();
    const sceneStore = useSceneStore.getState();
    const shotLibraryStore = useShotLibraryStore.getState();
    const libraryStore = useLibraryStore.getState();

    const project = projectStore.projects.find(p => p.id === projectId);

    if (!project) {
      throw new Error(`Projet avec l'ID ${projectId} introuvable`);
    }

    // Même logique que exportCurrentProject mais avec le projet spécifié
    const projectStoryboards = storyboardStore.storyboards.filter(
      sb => sb.projectId === project.id
    );

    const sceneIds = new Set<string>();
    for (const sb of projectStoryboards) {
      for (const id of sb.sceneIds) {
        sceneIds.add(id);
      }
    }

    const projectScenes = sceneStore.scenes.filter(scene =>
      sceneIds.has(scene.id)
    );

    const shotIds = new Set<string>();
    for (const scene of projectScenes) {
      for (const id of scene.shotIds) {
        shotIds.add(id);
      }
    }

    const projectShots = shotLibraryStore.shots.filter(shot =>
      shotIds.has(shot.id) || shot.projectId === project.id
    );

    const projectCharacters = storyboardStore.characters.filter(char =>
      char.projectId === project.id || !char.projectId
    );

    const projectLocations = storyboardStore.locations.filter(location =>
      location.projectId === project.id || !location.projectId
    );

    const projectLibraryItems = libraryStore.items.filter(item =>
      item.projectId === project.id
    );

    await exportProject(
      project,
      projectCharacters,
      projectLocations,
      projectStoryboards,
      projectScenes,
      projectShots,
      projectLibraryItems
    );
  }

  /**
   * Crée un générateur d'ID avec mappage pour éviter les doublons
   */
  private static createIdGenerator(): IdGenerator {
    const idMap = new Map<string, string>();

    return {
      generate: (oldId: string): string => {
        if (idMap.has(oldId)) {
          return idMap.get(oldId)!;
        }
        const newId = `${oldId}_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
        idMap.set(oldId, newId);
        return newId;
      },
      get: (oldId: string): string | undefined => idMap.get(oldId),
      getOrFallback: (oldId: string | undefined): string | undefined => {
        return oldId ? (idMap.get(oldId) || oldId) : undefined;
      },
    };
  }

  /**
   * Régénère les IDs de toutes les entités importées
   */
  private static regenerateAllIds(
    exportData: ProjectExport,
    idGenerator: IdGenerator
  ): RemappedEntities {
    const oldProjectId = exportData.project.id;
    const newProjectId = idGenerator.generate(oldProjectId);

    return {
      project: { ...exportData.project, id: newProjectId },
      characters: this.remapCharacterIds(exportData.characters, oldProjectId, newProjectId, idGenerator),
      locations: this.remapLocationIds(exportData.locations, oldProjectId, newProjectId, idGenerator),
      libraryItems: this.remapLibraryItemIds(exportData.libraryItems, oldProjectId, newProjectId, idGenerator),
      shots: this.remapShotIds(exportData.shots, oldProjectId, newProjectId, idGenerator),
      scenes: this.remapSceneIds(exportData.scenes, idGenerator),
      storyboards: this.remapStoryboardIds(exportData.storyboards, oldProjectId, newProjectId, idGenerator),
    };
  }

  private static remapCharacterIds(characters: Character[], oldProjectId: string, newProjectId: string, idGen: IdGenerator): Character[] {
    return characters.map(char => ({
      ...char,
      id: idGen.generate(char.id),
      projectId: char.projectId === oldProjectId ? newProjectId : char.projectId,
      photoIds: char.photoIds ? {
        headshot: idGen.getOrFallback(char.photoIds.headshot),
        headShootProfile: idGen.getOrFallback(char.photoIds.headShootProfile),
        fullBody: idGen.getOrFallback(char.photoIds.fullBody),
        fullBack: idGen.getOrFallback(char.photoIds.fullBack),
        others: char.photoIds.others?.map(id => idGen.getOrFallback(id)).filter((id): id is string => id !== undefined),
      } : undefined,
    }));
  }

  private static remapLocationIds(locations: Location[], oldProjectId: string, newProjectId: string, idGen: IdGenerator): Location[] {
    return locations.map(loc => ({
      ...loc,
      id: idGen.generate(loc.id),
      projectId: loc.projectId === oldProjectId ? newProjectId : loc.projectId,
      mainPhotoId: idGen.getOrFallback(loc.mainPhotoId),
      otherPhotoIds: loc.otherPhotoIds?.map(id => idGen.getOrFallback(id)).filter((id): id is string => id !== undefined),
    }));
  }

  private static remapLibraryItemIds(items: LibraryItem[], oldProjectId: string, newProjectId: string, idGen: IdGenerator): LibraryItem[] {
    return items.map(item => ({
      ...item,
      id: idGen.generate(item.id),
      projectId: item.projectId === oldProjectId ? newProjectId : item.projectId,
      characterId: idGen.getOrFallback(item.characterId),
      locationId: idGen.getOrFallback(item.locationId),
    }));
  }

  private static remapShotIds(shots: Shot[], oldProjectId: string, newProjectId: string, idGen: IdGenerator): Shot[] {
    return shots.map(shot => ({
      ...shot,
      id: idGen.generate(shot.id),
      projectId: shot.projectId === oldProjectId ? newProjectId : shot.projectId,
      startImageId: idGen.getOrFallback(shot.startImageId),
      endImageId: idGen.getOrFallback(shot.endImageId),
      generatedVideoId: idGen.getOrFallback(shot.generatedVideoId),
      characterIds: shot.characterIds?.map(id => idGen.getOrFallback(id)).filter((id): id is string => id !== undefined),
      locationId: idGen.getOrFallback(shot.locationId),
    }));
  }

  private static remapSceneIds(scenes: Scene[], idGen: IdGenerator): Scene[] {
    return scenes.map(scene => ({
      ...scene,
      id: idGen.generate(scene.id),
      shotIds: scene.shotIds.map(id => idGen.getOrFallback(id)).filter((id): id is string => id !== undefined),
      generatedVideoId: idGen.getOrFallback(scene.generatedVideoId),
    }));
  }

  private static remapStoryboardIds(storyboards: Storyboard[], oldProjectId: string, newProjectId: string, idGen: IdGenerator): Storyboard[] {
    return storyboards.map(sb => ({
      ...sb,
      id: idGen.generate(sb.id),
      projectId: sb.projectId === oldProjectId ? newProjectId : sb.projectId,
      sceneIds: sb.sceneIds.map(id => idGen.getOrFallback(id)).filter((id): id is string => id !== undefined),
      metadata: sb.metadata ? {
        ...sb.metadata,
        characterIds: sb.metadata.characterIds?.map(id => idGen.getOrFallback(id)).filter((id): id is string => id !== undefined),
        locationIds: sb.metadata.locationIds?.map(id => idGen.getOrFallback(id)).filter((id): id is string => id !== undefined),
      } : undefined,
    }));
  }

  /**
   * Importe ou remplace une entité dans le store approprié
   */
  private static importEntity<T extends { id: string }>(
    entity: T,
    existingEntities: T[],
    replaceExisting: boolean,
    addFn: (entity: T) => void,
    updateFn: (id: string, entity: T) => void
  ) {
    const existing = existingEntities.find(e => e.id === entity.id);

    if (existing && replaceExisting) {
      updateFn(entity.id, entity);
    } else if (!existing) {
      addFn(entity);
    }
  }

  /**
   * Importe toutes les entités dans leurs stores respectifs
   */
  private static importAllEntities(
    entities: RemappedEntities,
    replaceExisting: boolean,
    stores: StoreCollection
  ) {
    const { project, characters, locations, libraryItems, shots, scenes, storyboards } = entities;
    const { projectStore, storyboardStore, sceneStore, shotLibraryStore, libraryStore } = stores;

    // Importer le projet
    const existingProject = projectStore.projects.find((p: Project) => p.id === project.id);

    if (existingProject && replaceExisting) {
      projectStore.updateProject(project.id, project);
    } else {
      projectStore.addProject(project);
    }

    // Importer les library items en premier (pour résoudre les références)
    for (const item of libraryItems) {
      this.importEntity(
        item,
        libraryStore.items,
        replaceExisting,
        (entity) => libraryStore.addItemWithId(entity),
        (id, entity) => libraryStore.updateItem(id, entity)
      );
    }

    // Importer les autres entités
    for (const char of characters) {
      this.importEntity(
        char,
        storyboardStore.characters,
        replaceExisting,
        (entity) => storyboardStore.addCharacter(entity),
        (id, entity) => storyboardStore.updateCharacter(id, entity)
      );
    }

    for (const loc of locations) {
      this.importEntity(
        loc,
        storyboardStore.locations,
        replaceExisting,
        (entity) => storyboardStore.addLocation(entity),
        (id, entity) => storyboardStore.updateLocation(id, entity)
      );
    }

    for (const shot of shots) {
      this.importEntity(
        shot,
        shotLibraryStore.shots,
        replaceExisting,
        (entity) => shotLibraryStore.addShot(entity),
        (id, entity) => shotLibraryStore.updateShot(id, entity)
      );
    }

    for (const scene of scenes) {
      this.importEntity(
        scene,
        sceneStore.scenes,
        replaceExisting,
        (entity) => sceneStore.addScene(entity),
        (id, entity) => sceneStore.updateScene(id, entity)
      );
    }

    for (const sb of storyboards) {
      this.importEntity(
        sb,
        storyboardStore.storyboards,
        replaceExisting,
        (entity) => storyboardStore.addStoryboard(entity),
        (id, entity) => storyboardStore.updateStoryboard(id, entity)
      );
    }
  }

  /**
   * Importe un projet depuis un fichier
   * Options:
   * - replaceExisting: si true, remplace le projet existant avec le même ID
   * - setAsCurrent: si true, définit le projet importé comme projet courant
   * - generateNewIds: si true, génère de nouveaux IDs pour éviter les conflits
   */
  static async importProjectFromFile(
    file: File,
    options: {
      replaceExisting?: boolean;
      setAsCurrent?: boolean;
      generateNewIds?: boolean;
    } = {}
  ): Promise<Project> {
    const {
      replaceExisting = false,
      setAsCurrent = true,
      generateNewIds = true,
    } = options;

    // Importer et parser le fichier
    const exportData = await importProject(file);

    const stores: StoreCollection = {
      projectStore: useProjectStore.getState(),
      storyboardStore: useStoryboardStore.getState(),
      sceneStore: useSceneStore.getState(),
      shotLibraryStore: useShotLibraryStore.getState(),
      libraryStore: useLibraryStore.getState(),
    };

    // Générer de nouveaux IDs si demandé
    const entities: RemappedEntities = generateNewIds
      ? this.regenerateAllIds(exportData, this.createIdGenerator())
      : exportData;

    // Vérifier si le projet existe déjà
    const existingProject = stores.projectStore.projects.find((p: Project) => p.id === entities.project.id);

    if (existingProject && !replaceExisting) {
      throw new Error(
        `Un projet avec l'ID ${entities.project.id} existe déjà. ` +
        `Utilisez l'option 'replaceExisting' pour le remplacer ou 'generateNewIds' pour créer un nouveau projet.`
      );
    }

    // Importer dans les stores
    this.importAllEntities(entities, replaceExisting, stores);

    // Définir comme projet courant si demandé
    if (setAsCurrent) {
      stores.projectStore.setCurrentProject(entities.project);
    }

    return entities.project;
  }
}
