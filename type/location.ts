/**
 * Interface pour les lieux/environnements dans un storyboard
 *
 * Règles:
 * - Un lieu doit avoir un nom et un type
 * - Les photos sont optionnelles mais recommandées pour la visualisation
 * - La photo principale (main) est utilisée pour les cartes
 * - Les tags permettent le filtrage et la recherche
 */
export interface Location {
  /** Identifiant unique du lieu */
  id: string

  /** Nom du lieu */
  name: string

  /** Description détaillée du lieu (optionnel) */
  description?: string

  /** Type de lieu - définit la catégorie générale */
  type: "interior" | "exterior" | "urban" | "nature" | "other"

  /** ID du projet auquel appartient le lieu (optionnel pour lieux globaux) */
  projectId?: string

  // Références aux images de la bibliothèque (par ID)
  /** ID de l'image principale depuis la bibliothèque */
  mainPhotoId?: string
  /** IDs des images supplémentaires */
  otherPhotoIds?: string[]

  /** Tags pour la recherche et le filtrage */
  tags?: string[]
}

/**
 * Types de lieux disponibles
 * Utilisé pour la catégorisation et le filtrage
 */
export type LocationType = Location["type"]
