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
 *
 * IMPORTANT: La vidéo générée est référencée par ID (pas URL directe)
 * pour permettre la mise à jour centralisée des assets.
 */
export interface Scene {
  id: string
  title: string
  description?: string

  /** Liste ordonnée des shots dans cette scène */
  shotIds: string[]

  /** Durée totale en secondes (calculée depuis les shots) */
  duration?: number

  /** ID de la vidéo finale de la scène dans la bibliothèque */
  generatedVideoId?: string

  /** URL de la vidéo finale (DEPRECATED - utiliser generatedVideoId) */
  /** @deprecated Use generatedVideoId instead */
  generatedVideoUrl?: string

  /** Métadonnées */
  createdAt?: Date
  updatedAt?: Date
  tags?: string[]
}
