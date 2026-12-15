import { Image, MoodExpression } from "./image";
import { Sound } from "./sound";

/**
 * Shot = Rendu unitaire (image ou vidéo)
 *
 * Un shot représente un élément atomique de contenu :
 * - Soit une image statique
 * - Soit une courte vidéo générée
 *
 * Les shots sont stockés dans la bibliothèque et peuvent être
 * réutilisés dans plusieurs scènes.
 *
 * IMPORTANT: Les images et vidéos sont référencées par ID (pas URL directe)
 * pour permettre la mise à jour centralisée des assets.
 */
export interface Shot extends Image {
  sound: Sound;
  dialogue: DialogueLine[];
  projectId?: string; // ID du projet auquel appartient le shot (optionnel pour shots globaux)

  // Références aux images de la bibliothèque (par ID)
  startImageId?: string;  // ID de l'image source pour le début (référence LibraryItem)
  endImageId?: string;    // ID de l'image source pour la fin (référence LibraryItem)
  generatedVideoId?: string; // ID de la vidéo générée dans la bibliothèque

  characterIds?: string[]; // IDs des personnages sélectionnés depuis la bibliothèque
  locationId?: string;    // ID du lieu depuis la bibliothèque (optionnel, peut utiliser location de Image à la place)
  generation?: ShotGeneration;
  externalRenders?: { mediaIds: string[]; selectedMediaId?: string };
  storyboardSource?: {
    prompt: string;
    negativePrompt?: string;
    variants: { id: string; angle_note?: string; prompt: string; camera?: Record<string, unknown> }[];
    metadata?: {
      imageId: string;
      aspectRatio?: string;
      style?: string;
      styleOverrides?: string;
      beatImportance?: string;
      camera?: Record<string, unknown>;
      environment?: Record<string, unknown>;
      characters?: Record<string, unknown>[];
    };
  };
}

export interface DialogueLine {
  id: string;
  speakerId: string;
  startTime: number;
  duration: number;
  text: string;
  emotion?: MoodExpression;
  lookAt?: string;
  gesture?: string;
  soundBackground?: string;
  silenceAfter?: number;
  isOpen?: boolean; // État d'expansion du dialogue dans l'UI (par défaut true)
}

export type GenerationStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface ShotGeneration {
  // Mode de génération
  imageOnly?: boolean;        // Si true, ne pas générer de vidéo, afficher juste l'image statique

  // Configuration des images sources
  useStartImage?: boolean;    // Utiliser startImageId comme source
  useEndImage?: boolean;      // Utiliser endImageId comme source

  // Paramètres AI
  aiModel?: string;           // Nom du modèle AI choisi (ex: "runway-gen3", "pika-1.0", "stable-video-diffusion")
  modelProvider?: string;     // Provider du modèle (ex: "runway", "pika", "stability")

  // Paramètres vidéo
  frameRate?: number;         // FPS (ex: 24, 30, 60)
  duration?: number;          // Durée en secondes
  resolution?: {              // Résolution de sortie
    width: number;
    height: number;
  };

  // Métadonnées de génération
  generatedAt?: string;       // Timestamp ISO de génération
  status?: GenerationStatus;  // Statut de la génération
  errorMessage?: string;      // Message d'erreur si status === 'failed'
}
