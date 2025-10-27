import { useProjectStore } from '@/stores/projectStore';
import { useStoryboardStore } from '@/stores/storyboardStore';
import { useSceneStore } from '@/stores/sceneStore';
import { useShotLibraryStore } from '@/stores/shotLibraryStore';
import { useLibraryStore } from '@/stores/libraryStore';
import { exportProject, importProject, ProjectExport } from '@/utils/projectExport';
import { Project } from '../../type/project';
import '../utils/debugImport'; // Pour activer le debug dans la console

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
    projectStoryboards.forEach(sb => {
      sb.sceneIds.forEach(id => sceneIds.add(id));
    });

    // Collecter les scènes
    const projectScenes = sceneStore.scenes.filter(scene =>
      sceneIds.has(scene.id)
    );

    // Collecter tous les shotIds référencés par les scènes
    const shotIds = new Set<string>();
    projectScenes.forEach(scene => {
      scene.shotIds.forEach(id => shotIds.add(id));
    });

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
    projectStoryboards.forEach(sb => {
      sb.sceneIds.forEach(id => sceneIds.add(id));
    });

    const projectScenes = sceneStore.scenes.filter(scene =>
      sceneIds.has(scene.id)
    );

    const shotIds = new Set<string>();
    projectScenes.forEach(scene => {
      scene.shotIds.forEach(id => shotIds.add(id));
    });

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

    const projectStore = useProjectStore.getState();
    const storyboardStore = useStoryboardStore.getState();
    const sceneStore = useSceneStore.getState();
    const shotLibraryStore = useShotLibraryStore.getState();
    const libraryStore = useLibraryStore.getState();

    let project = exportData.project;
    let characters = exportData.characters;
    let locations = exportData.locations;
    let storyboards = exportData.storyboards;
    let scenes = exportData.scenes;
    let shots = exportData.shots;
    let libraryItems = exportData.libraryItems;

    // Générer de nouveaux IDs si demandé
    if (generateNewIds) {
      const idMap = new Map<string, string>();

      // Helper pour générer et mapper un nouvel ID
      const generateNewId = (oldId: string): string => {
        if (idMap.has(oldId)) {
          return idMap.get(oldId)!;
        }
        const newId = `${oldId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        idMap.set(oldId, newId);
        return newId;
      };

      // Mapper tous les IDs principaux
      const oldProjectId = project.id;
      const newProjectId = generateNewId(oldProjectId);

      // Remplacer les IDs dans toutes les entités
      project = { ...project, id: newProjectId };

      // Passe 1: Générer les nouveaux IDs pour Characters et Locations
      // (sans mapper les photoIds pour l'instant)
      characters = characters.map(char => ({
        ...char,
        id: generateNewId(char.id),
        projectId: char.projectId === oldProjectId ? newProjectId : char.projectId,
      }));

      locations = locations.map(loc => ({
        ...loc,
        id: generateNewId(loc.id),
        projectId: loc.projectId === oldProjectId ? newProjectId : loc.projectId,
      }));

      // Passe 2: Mapper les LibraryItems (maintenant que Characters et Locations sont dans idMap)
      libraryItems = libraryItems.map(item => ({
        ...item,
        id: generateNewId(item.id),
        projectId: item.projectId === oldProjectId ? newProjectId : item.projectId,
        characterId: item.characterId ? idMap.get(item.characterId) || item.characterId : undefined,
        locationId: item.locationId ? idMap.get(item.locationId) || item.locationId : undefined,
      }));

      // Passe 3: Mettre à jour les photoIds des Characters et Locations
      // (maintenant que les LibraryItems sont dans idMap)
      characters = characters.map(char => ({
        ...char,
        photoIds: char.photoIds ? {
          headshot: char.photoIds.headshot ? idMap.get(char.photoIds.headshot) || char.photoIds.headshot : undefined,
          headShootProfile: char.photoIds.headShootProfile ? idMap.get(char.photoIds.headShootProfile) || char.photoIds.headShootProfile : undefined,
          fullBody: char.photoIds.fullBody ? idMap.get(char.photoIds.fullBody) || char.photoIds.fullBody : undefined,
          fullBack: char.photoIds.fullBack ? idMap.get(char.photoIds.fullBack) || char.photoIds.fullBack : undefined,
          others: char.photoIds.others?.map(id => idMap.get(id) || id),
        } : undefined,
      }));

      locations = locations.map(loc => ({
        ...loc,
        mainPhotoId: loc.mainPhotoId ? idMap.get(loc.mainPhotoId) || loc.mainPhotoId : undefined,
        otherPhotoIds: loc.otherPhotoIds?.map(id => idMap.get(id) || id),
      }));

      shots = shots.map(shot => ({
        ...shot,
        id: generateNewId(shot.id),
        projectId: shot.projectId === oldProjectId ? newProjectId : shot.projectId,
        startImageId: shot.startImageId ? idMap.get(shot.startImageId) || shot.startImageId : undefined,
        endImageId: shot.endImageId ? idMap.get(shot.endImageId) || shot.endImageId : undefined,
        generatedVideoId: shot.generatedVideoId ? idMap.get(shot.generatedVideoId) || shot.generatedVideoId : undefined,
        characterIds: shot.characterIds?.map(id => idMap.get(id) || id),
        locationId: shot.locationId ? idMap.get(shot.locationId) || shot.locationId : undefined,
      }));

      scenes = scenes.map(scene => ({
        ...scene,
        id: generateNewId(scene.id),
        shotIds: scene.shotIds.map(id => idMap.get(id) || id),
        generatedVideoId: scene.generatedVideoId ? idMap.get(scene.generatedVideoId) || scene.generatedVideoId : undefined,
      }));

      storyboards = storyboards.map(sb => ({
        ...sb,
        id: generateNewId(sb.id),
        projectId: sb.projectId === oldProjectId ? newProjectId : sb.projectId,
        sceneIds: sb.sceneIds.map(id => idMap.get(id) || id),
        metadata: sb.metadata ? {
          ...sb.metadata,
          characterIds: sb.metadata.characterIds?.map(id => idMap.get(id) || id),
          locationIds: sb.metadata.locationIds?.map(id => idMap.get(id) || id),
        } : undefined,
      }));
    }

    // Vérifier si le projet existe déjà
    const existingProject = projectStore.projects.find(p => p.id === project.id);

    if (existingProject && !replaceExisting) {
      throw new Error(
        `Un projet avec l'ID ${project.id} existe déjà. ` +
        `Utilisez l'option 'replaceExisting' pour le remplacer ou 'generateNewIds' pour créer un nouveau projet.`
      );
    }

    // Importer dans les stores
    if (existingProject && replaceExisting) {
      // Remplacer le projet existant
      projectStore.updateProject(project.id, project);
    } else {
      // Ajouter comme nouveau projet
      projectStore.addProject(project);
    }

    // IMPORTANT: Ajouter les LibraryItems EN PREMIER
    // pour que les références par ID dans les autres entités puissent être résolues
    console.log(`Import: Ajout de ${libraryItems.length} LibraryItems...`);
    libraryItems.forEach(item => {
      const existing = libraryStore.items.find(i => i.id === item.id);
      if (existing && replaceExisting) {
        libraryStore.updateItem(item.id, item);
        console.log(`  ✓ Updated LibraryItem: ${item.id} (${item.url.substring(0, 50)}...)`);
      } else if (!existing) {
        // Utiliser addItemWithId au lieu de addItem pour préserver l'ID
        libraryStore.addItemWithId(item);
        console.log(`  ✓ Added LibraryItem: ${item.id} (${item.url.substring(0, 50)}...)`);
      } else {
        console.log(`  ⊘ Skipped LibraryItem: ${item.id} (already exists)`);
      }
    });
    console.log(`Import: LibraryItems terminés. Total dans le store: ${libraryStore.items.length}`);

    // Ajouter les entités liées
    characters.forEach(char => {
      const existing = storyboardStore.characters.find(c => c.id === char.id);
      if (existing && replaceExisting) {
        storyboardStore.updateCharacter(char.id, char);
      } else if (!existing) {
        storyboardStore.addCharacter(char);
      }
    });

    locations.forEach(loc => {
      const existing = storyboardStore.locations.find(l => l.id === loc.id);
      if (existing && replaceExisting) {
        storyboardStore.updateLocation(loc.id, loc);
      } else if (!existing) {
        storyboardStore.addLocation(loc);
      }
    });

    console.log(`Import: Ajout de ${shots.length} Shots...`);
    shots.forEach(shot => {
      const existing = shotLibraryStore.shots.find(s => s.id === shot.id);
      if (existing && replaceExisting) {
        shotLibraryStore.updateShot(shot.id, shot);
      } else if (!existing) {
        shotLibraryStore.addShot(shot);
        console.log(`  ✓ Added Shot: ${shot.id}, startImageId: ${shot.startImageId || 'none'}`);
      }
    });

    scenes.forEach(scene => {
      const existing = sceneStore.scenes.find(s => s.id === scene.id);
      if (existing && replaceExisting) {
        sceneStore.updateScene(scene.id, scene);
      } else if (!existing) {
        sceneStore.addScene(scene);
      }
    });

    storyboards.forEach(sb => {
      const existing = storyboardStore.storyboards.find(s => s.id === sb.id);
      if (existing && replaceExisting) {
        storyboardStore.updateStoryboard(sb.id, sb);
      } else if (!existing) {
        storyboardStore.addStoryboard(sb);
      }
    });

    // Définir comme projet courant si demandé
    if (setAsCurrent) {
      projectStore.setCurrentProject(project);
    }

    console.log(`Import réussi: projet "${project.title}" (ID: ${project.id})`);
    return project;
  }
}
