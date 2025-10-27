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
 * Exporte un projet complet avec toutes ses dépendances
 */
export async function exportProject(
  project: Project,
  characters: Character[],
  locations: Location[],
  storyboards: Storyboard[],
  scenes: Scene[],
  shots: Shot[],
  libraryItems: LibraryItem[]
): Promise<void> {

  // Créer la structure d'export
  const fullExportData: ProjectExport = {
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

