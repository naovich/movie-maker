
export type GenderType = "male" | "female" | "unspecified";

export type AgeExact =
  | "birth"
  | "one_month"
  | "three_months"
  | "one_year"
  | "two_years"
  | "three_years"
  | "five_years"
  | "seven_years"
  | "ten_years"
  | "twelve_years"
  | "fourteen_years"
  | "sixteen_years"
  | "eighteen_years"
  | "twenty_years"
  | "twenty_five_years"
  | "thirty_years"
  | "thirty_five_years"
  | "forty_years"
  | "fifty_years"
  | "sixty_years"
  | "seventy_years"
  | "eighty_years"
  | "ninety_years"
  | "other";

export type EthnicityType =
  | "unspecified"
  | "caucasian"
  | "swedish"
  | "slavic"
  | "spanish"
  | "latina_latino"
  | "north_african"
  | "east_african"
  | "west_african"
  | "black_american"
  | "mixed_black_caucasian"
  | "asian"
  | "indian"
  | "arab"
  | "other";



export type HairColor =
  | "unspecified"
  | "black"
  | "dark_brown"
  | "brown"
  | "light_brown"
  | "blonde"
  | "ash_blonde"
  | "strawberry_blonde"
  | "auburn"
  | "red_natural"
  | "ginger"
  | "grey"
  | "white"
  | "blue_dark"
  | "blue_light"
  | "pink"
  | "purple"
  | "green"
  | "teal"
  | "orange"
  | "rainbow"
  | "silver"
  | "platinum_blonde"
  | "rose_gold"
  | "other";

export type HairLength =
  | "unspecified"
  | "bald"
  | "shaved"
  | "short"
  | "medium_length"
  | "long"
  | "very_long"
  | "other";

export type HairStyle =
  | "unspecified"
  | "pixie_cut"
  | "bob_cut"
  | "lob"
  | "shag"
  | "mullet"
  | "mohawk"
  | "faux_hawk"
  | "crew_cut"
  | "buzz_cut"
  | "undercut"
  | "fade"
  | "taper_cut"
  | "ponytail"
  | "bun"
  | "top_knot"
  | "pigtails"
  | "cornrows"
  | "afro"
  | "messy"
  | "slicked_back"
  | "other";

export type HairType =
  | "unspecified"
  | "straight"
  | "wavy"
  | "curly"
  | "coiled"
  | "dreadlocks"
  | "braided"
  | "other";

export interface Character {
  id: string;
  name: string;
  gender?: GenderType;
  age?: AgeExact;
  physical: CharacterPhysical;
  ethnicity?: EthnicityType;
  hair?: HairDetails;
  description?: string;
  psychology: CharacterPsychology;
  clothes: ClothingSet[];
  relations?: CharacterRelation[];
  voiceProfile?: VoiceProfile;
  projectId?: string; // ID du projet auquel appartient le personnage (optionnel pour personnages globaux)

  // Références aux images de la bibliothèque (par ID)
  photoIds?: {
    headshot?: string;
    headShootProfile?: string;
    fullBody?: string;
    fullBack?: string;
    others?: string[]; // Tableau d'IDs pour les autres photos
  };

  /**
   * @deprecated Utilisez photoIds à la place. Ce champ sera supprimé dans une version future.
   * Utilisez le hook useMediaUrl() pour résoudre les IDs en URLs.
   */
  photos?: {
    headshot?: string;
    headShootProfile?: string;
    fullBody?: string;
    fullBack?: string;
    others?: string[]; // Tableau pour les autres photos
  };
}

export interface VoiceProfile {
  voiceId?: string
  tone?: string
  emotionRange?: string[]
  accent?: string
}

export interface ClothingSet {
  id: string
  name: string
  elements: string[]
  imageRefs?: string[]
}

export interface HairDetails {
  type?: HairType;
  color?: HairColor;
  length?: HairLength;
  styleCut?: HairStyle;
}

export interface CharacterPhysical {
  gender?: GenderType;
  ageExact?: AgeExact;
  ethnicity?: EthnicityType;
  immutableTraits: string[];
  defaultOutfit: ClothingSet;
  visualRefs?: string[];
}

export interface PsychologyTrait {
  id: string;
  value: string;
}

export interface CharacterPsychology {
  personality: PsychologyTrait[];
  flaws?: PsychologyTrait[];
  motivations?: PsychologyTrait[];
}


export interface CharacterRelation {
  targetCharacterId: string
  relationType: string
  description?: string
}