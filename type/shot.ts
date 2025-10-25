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
 */
export interface Shot extends Image {
  sound: Sound;
  dialogue: DialogueLine[];
  startImageUrl?: string; // URL ou chemin local de l'image source pour le début (si useStartImage: true)
  endImageUrl?: string;   // URL ou chemin local de l'image source pour la fin (si useEndImage: true)
  characterIds?: string[]; // IDs des personnages sélectionnés depuis la bibliothèque
  locationId?: string;    // ID du lieu depuis la bibliothèque (optionnel, peut utiliser location de Image à la place)
  generation?: ShotGeneration;
  generatedVideoUrl?: string; // URL de la vidéo générée (pour cache/replay sans régénérer)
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
}

export type GenerationStatus = 'pending' | 'processing' | 'completed' | 'failed';

export interface ShotGeneration {
  // Mode de génération
  imageOnly?: boolean;        // Si true, ne pas générer de vidéo, afficher juste l'image statique

  // Configuration des images sources
  useStartImage?: boolean;    // Utiliser startImageUrl comme source (mode 1 ou 2 images)
  useEndImage?: boolean;      // Utiliser endImageUrl comme source (mode 1 ou 2 images)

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
  generatedAt?: Date;         // Timestamp de génération
  status?: GenerationStatus;  // Statut de la génération
  errorMessage?: string;      // Message d'erreur si status === 'failed'
}
