import { Video } from "./video";

export interface Storyboard {
  id: string;
  title: string;
  description?: string;
  video: Video[];

  // Métadonnées
  projectId?: string;         // Lien vers le projet parent
  createdAt?: Date;
  updatedAt?: Date;
  thumbnailUrl?: string;      // Image de preview du storyboard
  tags?: string[];            // Tags pour organisation bibliothèque

  // Métadonnées d'organisation (pour filtres et recherche)
  metadata?: {
    characterIds?: string[];   // IDs des personnages utilisés dans ce storyboard
    locationIds?: string[];    // IDs des lieux utilisés
    sceneIds?: string[];       // IDs des scènes
  };
}