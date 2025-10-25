import { Video } from "./video";

/**
 * Interface pour un storyboard
 *
 * Règles:
 * - Un storyboard contient une séquence de scènes (sceneIds)
 * - Les scènes sont stockées dans la bibliothèque de scènes (sceneStore)
 * - Supprimer une scène du storyboard ne la supprime pas de la bibliothèque
 * - video[] est maintenu pour rétrocompatibilité mais deprecated
 */
export interface Storyboard {
  id: string;
  title: string;
  description?: string;

  /**
   * @deprecated Utilisez sceneIds à la place
   * Maintenu pour rétrocompatibilité avec les anciens storyboards
   */
  video?: Video[];

  /**
   * Séquence de scènes (références par ID)
   * Les scènes sont stockées dans sceneStore
   */
  sceneIds?: string[];

  // Métadonnées
  projectId?: string; // Lien vers le projet parent
  createdAt?: Date;
  updatedAt?: Date;
  thumbnailUrl?: string; // Image de preview du storyboard
  tags?: string[]; // Tags pour organisation bibliothèque

  // Métadonnées d'organisation (pour filtres et recherche)
  metadata?: {
    characterIds?: string[]; // IDs des personnages utilisés dans ce storyboard
    locationIds?: string[]; // IDs des lieux utilisés
    sceneIds?: string[]; // IDs des scènes (redondant avec sceneIds racine, à supprimer)
  };
}
