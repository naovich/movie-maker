import { Camera } from "./camera";
import { LocationType, Environment } from "./environment";
import { ClothingSet } from "./personne";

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
  location: LocationType;
  environment: Environment;
  time: TimeOfDayType;
  characters: CharacterInScene[];
  figuresCount: PeopleCountType;
  camera: Camera;
  mode?: MoodType;
 
}


export interface CharacterInScene {
  characterId: string;
  outfitId?: string;
  clothes?: ClothingSet[];
  emotion?: MoodExpression;
  action?: ActionType;
  lookingAt?: LookingAt;
}

