import { Project } from '../../type/project';
import { Character } from '../../type/personne';
import { Location } from '../../type/location';
import { Storyboard } from '../../type/storyboard';
import { Scene } from '../../type/scene';
import { Shot } from '../../type/shot';
import { LibraryItem } from '../../type/library';

/**
 * Structure complète d'export d'un projet
 * Contient toutes les données nécessaires pour restaurer exactement l'état du projet
 */
export interface ProjectExport {
  // Métadonnées de l'export
  version: string;
  exportDate: string;
  appVersion?: string;

  // Données principales
  project: Project;

  // Entités liées au projet
  characters: Character[];
  locations: Location[];
  storyboards: Storyboard[];
  scenes: Scene[];
  shots: Shot[];
  libraryItems: LibraryItem[];

  // Médias encodés en base64 (URLs -> base64)
  // Map: URL originale -> données base64
  mediaFiles: Record<string, string>;
}

/**
 * Télécharge un fichier blob avec le nom spécifié
 */
function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Convertit une URL d'image/vidéo en base64
 */
async function urlToBase64(url: string): Promise<string> {
  try {
    // Si l'URL est déjà en base64, la retourner directement
    if (url.startsWith('data:')) {
      return url;
    }

    const response = await fetch(url);
    const blob = await response.blob();

    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  } catch (error) {
    console.error(`Erreur lors de la conversion de l'URL ${url}:`, error);
    return url; // Retourner l'URL originale en cas d'erreur
  }
}

/**
 * Collecte toutes les URLs de médias à partir des données du projet
 */
function collectMediaUrls(exportData: Omit<ProjectExport, 'mediaFiles' | 'version' | 'exportDate'>): Set<string> {
  const urls = new Set<string>();

  // Fonction helper pour ajouter une URL si elle existe et n'est pas déjà en base64
  const addUrl = (url?: string) => {
    if (url && !url.startsWith('data:')) {
      urls.add(url);
    }
  };

  // URLs des library items
  exportData.libraryItems.forEach(item => {
    addUrl(item.url);
    addUrl(item.thumbnailUrl);
  });

  // URLs des personnages (photos)
  exportData.characters.forEach(char => {
    if (char.photos) {
      addUrl(char.photos.headshot);
      addUrl(char.photos.headShootProfile);
      addUrl(char.photos.fullBody);
      addUrl(char.photos.fullBack);
      char.photos.others?.forEach(url => addUrl(url));
    }
    // ClothingSet imageRefs
    char.clothes.forEach(clothing => {
      clothing.imageRefs?.forEach(url => addUrl(url));
    });
    // Visual refs
    char.physical.visualRefs?.forEach(url => addUrl(url));
  });

  // URLs des lieux
  exportData.locations.forEach(location => {
    addUrl(location.imageUrl);
    if (location.photos) {
      addUrl(location.photos.main);
      location.photos.others?.forEach(url => addUrl(url));
    }
  });

  // URLs des shots (deprecated fields)
  exportData.shots.forEach(shot => {
    addUrl(shot.startImageUrl);
    addUrl(shot.endImageUrl);
    addUrl(shot.generatedVideoUrl);
  });

  // URLs des storyboards (thumbnails)
  exportData.storyboards.forEach(storyboard => {
    addUrl(storyboard.thumbnailUrl);
  });

  return urls;
}

/**
 * Exporte un projet complet avec toutes ses dépendances
 */
export async function exportProject(
  project: Project,
  characters: Character[],
  locations: Location[],
  storyboards: Storyboard[],
  scenes: Scene[],
  shots: Shot[],
  libraryItems: LibraryItem[],
  options: {
    includeMedia?: boolean; // Si false, ne pas encoder les médias en base64
  } = {}
): Promise<void> {
  const { includeMedia = true } = options;

  // Créer la structure d'export
  const exportData: Omit<ProjectExport, 'mediaFiles'> = {
    version: '1.0.0',
    exportDate: new Date().toISOString(),
    project,
    characters,
    locations,
    storyboards,
    scenes,
    shots,
    libraryItems,
  };

  let mediaFiles: Record<string, string> = {};

  // Encoder les médias en base64 si demandé
  if (includeMedia) {
    const mediaUrls = collectMediaUrls(exportData);
    console.log(`Export: ${mediaUrls.size} médias à encoder...`);

    // Convertir toutes les URLs en base64
    const encodingPromises = Array.from(mediaUrls).map(async (url) => {
      const base64 = await urlToBase64(url);
      mediaFiles[url] = base64;
    });

    await Promise.all(encodingPromises);
    console.log('Export: Encodage des médias terminé');
  }

  const fullExportData: ProjectExport = {
    ...exportData,
    mediaFiles,
  };

  // Créer le blob JSON
  const jsonString = JSON.stringify(fullExportData, null, 2);
  const blob = new Blob([jsonString], { type: 'application/json' });

  // Générer le nom de fichier
  const sanitizedTitle = project.title.replace(/[^a-z0-9]/gi, '_').toLowerCase();
  const timestamp = new Date().toISOString().split('T')[0];
  const filename = `project_${sanitizedTitle}_${timestamp}.json`;

  // Télécharger le fichier
  downloadBlob(blob, filename);

  console.log(`Export réussi: ${filename}`);
}

/**
 * Importe un projet depuis un fichier JSON
 * Retourne les données parsées pour être restaurées dans les stores
 */
export async function importProject(file: File): Promise<ProjectExport> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (event) => {
      try {
        const jsonString = event.target?.result as string;
        const data: ProjectExport = JSON.parse(jsonString);

        // Validation basique
        if (!data.version || !data.project) {
          throw new Error('Format de fichier invalide: données manquantes');
        }

        console.log(`Import: projet "${data.project.title}" chargé`);
        console.log(`Import: ${data.characters.length} personnages, ${data.locations.length} lieux, ${data.storyboards.length} storyboards`);
        console.log(`Import: ${data.scenes.length} scènes, ${data.shots.length} shots, ${data.libraryItems.length} items de bibliothèque`);
        console.log(`Import: ${Object.keys(data.mediaFiles || {}).length} médias inclus`);

        resolve(data);
      } catch (error) {
        reject(new Error(`Erreur lors du parsing du fichier: ${error}`));
      }
    };

    reader.onerror = () => {
      reject(new Error('Erreur lors de la lecture du fichier'));
    };

    reader.readAsText(file);
  });
}

/**
 * Restaure les URLs des médias depuis les données base64
 */
export function restoreMediaUrls<T extends Record<string, any>>(
  data: T,
  mediaFiles: Record<string, string>
): T {
  // Fonction récursive pour remplacer les URLs par les données base64
  function replaceUrls(obj: any): any {
    if (typeof obj === 'string') {
      // Si c'est une URL présente dans mediaFiles, la remplacer
      return mediaFiles[obj] || obj;
    }

    if (Array.isArray(obj)) {
      return obj.map(item => replaceUrls(item));
    }

    if (obj !== null && typeof obj === 'object') {
      const newObj: any = {};
      for (const key in obj) {
        newObj[key] = replaceUrls(obj[key]);
      }
      return newObj;
    }

    return obj;
  }

  return replaceUrls(data);
}
