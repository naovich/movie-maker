/**
 * Scene = Ligne de timeline horizontale
 *
 * Une scène contient une séquence de shots enchaînés horizontalement.
 * C'est l'équivalent d'une "ligne" ou "track" dans un logiciel de montage vidéo.
 *
 * Règles:
 * - Une scène contient au minimum 1 shot
 * - Les shots sont ordonnés (shotIds est un tableau)
 * - Les shots peuvent être réutilisés dans plusieurs scènes
 * - Supprimer un shot d'une scène ne le supprime pas de la bibliothèque
 */
export interface Scene {
  id: string
  title: string
  description?: string

  /** Liste ordonnée des shots dans cette scène */
  shotIds: string[]

  /** Durée totale en secondes (calculée depuis les shots) */
  duration?: number

  /** URL de la vidéo finale de la scène (générée ou importée) */
  generatedVideoUrl?: string

  /** Métadonnées */
  createdAt?: Date
  updatedAt?: Date
  tags?: string[]
}
