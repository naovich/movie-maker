import type { Sequence } from "../src/domain/sequence";

/**
 * Storyboard = Collection de scènes empilées verticalement
 *
 * Un storyboard représente le conteneur principal qui organise
 * plusieurs scènes (lignes de timeline) de manière verticale.
 *
 * Règles:
 * - Un storyboard contient une ou plusieurs scènes
 * - Les scènes sont ordonnées verticalement (sceneIds est un tableau)
 * - Les scènes sont stockées dans le sceneStore
 * - Supprimer une scène du storyboard ne la supprime pas du store
 */
export interface Storyboard {
  id: string;
  title: string;
  description?: string;

  /**
   * Liste ordonnée des scènes (lignes de timeline)
   * Les scènes sont stockées dans sceneStore
   */
  sceneIds: string[];
  sequence?: Sequence;

  // Métadonnées
  projectId?: string; // Lien vers le projet parent
  createdAt?: string;
  updatedAt?: string;
  thumbnailUrl?: string; // Image de preview du storyboard
  tags?: string[]; // Tags pour organisation bibliothèque

  // Métadonnées d'organisation (pour filtres et recherche)
  metadata?: {
    characterIds?: string[]; // IDs des personnages utilisés dans ce storyboard
    locationIds?: string[]; // IDs des lieux utilisés
  };
}
