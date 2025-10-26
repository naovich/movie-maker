import { Camera } from "./camera";
import { LocationType, Environment } from "./environment";

export type ArtisticStyleType =
  | "unspecified"
  | "photorealistic"
  | "cinematic"
  | "illustration"
  | "anime"
  | "cartoon"
  | "3d_render"
  | "oil_painting"
  | "watercolor"
  | "sketch"
  | "comic_book"
  | "pixel_art"
  | "low_poly"
  | "isometric"
  | "other";

export type AspectRatioType =
  | "unspecified"
  | "1:1" // Carré
  | "4:3" // Standard
  | "16:9" // Widescreen
  | "21:9" // Cinéma ultra-wide
  | "9:16" // Portrait (vertical)
  | "2.35:1" // Cinémascope
  | "3:2" // Photo classique
  | "other";

export type MoodType =
  | "unspecified"
  | "happy"
  | "melancholic"
  | "serene"
  | "dark"
  | "tense"
  | "romantic"
  | "mysterious"
  | "dramatic"
  | "energetic"
  | "epic"
  | "peaceful"
  | "scary"
  | "hopeful"
  | "nostalgic"
  | "other";

export type ActionType =
  | "unspecified"
  | "standing"
  | "sitting"
  | "walking"
  | "running"
  | "talking"
  | "looking_at_camera"
  | "interacting_with_object"
  | "jumping"
  | "dancing"
  | "fighting"
  | "waving"
  | "thinking"
  | "eating"
  | "drinking"
  | "other";

export type MoodExpression =
  | "unspecified"
  | "happy"
  | "sad"
  | "angry"
  | "surprised"
  | "neutral"
  | "thoughtful"
  | "smiling"
  | "laughing"
  | "crying"
  | "scared"
  | "confused"
  | "excited"
  | "serious"
  | "other";



export type LookingAt =
  | "unspecified"
  | "looking_at_camera"
  | "looking_away"
  | "looking_at_other_character"
  | "other";

export type PeopleCountType =
  | "unspecified"
  | "none"
  | "one"
  | "two"
  | "three"
  | "four"
  | "five"
  | "six_ten"
  | "crowd";

export type TimeOfDayType =
  | "unspecified"
  | "dawn_sunrise"
  | "morning"
  | "noon_midday"
  | "afternoon"
  | "golden_hour_evening"
  | "dusk_sunset"
  | "twilight"
  | "night_clear_sky"
  | "night_starry"
  | "night_full_moon"
  | "other";




export interface Image {
  id: string;
  title: string;
  description?: string;

  // Style artistique & format
  artisticStyle?: ArtisticStyleType;
  aspectRatio?: AspectRatioType;

  // Scène
  location: LocationType;
  environment: Environment;
  time: TimeOfDayType;
  mode?: MoodType;
  figuresCount: PeopleCountType;

  // Personnages
  characters: CharacterInScene[];

  // Caméra
  camera: Camera;

  // Éléments supplémentaires
  additionalElements?: string;
}


export interface CharacterInScene {
  // Identifiant unique pour cette instance du personnage dans la scène
  id: string;

  // Référence (optionnelle si on crée un perso sur place)
  characterId?: string;

  // Caractéristiques physiques (pour créer un perso directement)
  gender?: import("./personne").GenderType;
  age?: import("./personne").AgeExact;
  ethnicity?: import("./personne").EthnicityType;
  hair?: {
    type?: import("./personne").HairType;
    color?: import("./personne").HairColor;
    length?: import("./personne").HairLength;
    styleCut?: import("./personne").HairStyle;
  };
  description?: string;
  clothes?: string; // Texte simple pour décrire les vêtements

  // État dans la scène
  emotion?: MoodExpression;
  action?: ActionType;
  lookingAt?: LookingAt;
}

