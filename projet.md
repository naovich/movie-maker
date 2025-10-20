# Projet Movie Maker

---

# Objectif

L'objectif est de créer une application web pour :
1. Créer des images par IA (généré un json ou crée une Images avec ce json)
2. Créer des Vidéos par Ia ( généré un json ou crée la vidéo avec le json )
2. créer un StoryBoard qui est d'abord un enchainement d'images pour ensuite créer des vidéos c'est pour ça que Storyboard à l'interface

export interface Storyboard {
  id: string;
  title: string;
  description?: string;
  video: Video[];
}

# Stack technique
htmt, tailwind

# Design front
Design pro
1. Système de fichier créer avec un objet et des actions traiter par zustand
## Création d'image
  - Premier onglet pour créer les images
  - On aura un formulaire qui répond à l'interface Images avec des groupes pour   chaqu'un des props
  - On aura un boutton pour généré les props par hasard et remplir les champs
  - On aura un bouton ou une IA (appelé sur le backend va enhance les props déja choisi)
  - on pourra compier le json, l'exporter ou généré l'image avec le json (Pour la première étape on fera que du front end donc on appelera directement le model que soit pour enhance le json ou créer l'image, la deuxème étape quand on aura le back end on ferra une api)
  - On pourra enregister le json dans la base de donnés (d'abord sans base étape 1 purement front, 2 éme étape dans memory prismma, 3 éme étapes dans postgres)
  ## Création de vidéo
  pareil que pour image mais avec dans le formulaire le supplément des props vidéo
  l'interface visuelle metra en avant le fait de pouvoir fournir 1, 2 ou pas d'images

## Création de storybord
3 éme onglet création de storybord
c'est dans cette onglet que l'on peut créer un projet
export interface Project {
  id: string
  title: string
  description?: string
  universe: Universe
}
 dans cette onglet on aura également plusieurs onglet
  1. premier onglet Project (les formulaires pour créer un projet)
  2. deuxième onglet pour les charactère et lieu, on poura stoqué les images des différents caractère ou lieu, on pourra les importer ou les prendre de la bibliothéque
  3. troisième onglet pour créer les storybok, on aura des panneau latéraux , droite et gauche, au milieu on poura faire des scene sur la meme ligne en ajoutant un Storyboard le visuelle de dépar cç sera des splot pour ajouter des images (qu'on poura prendre dans une bibliothéque organisé, propose une organisation de la bibliothé, ou importer dans la bibliothéque, les images généré dans le deuxième onglet iront aussi dans la bibliothéque, la premiere approche serai de classé les images par scene)
  on aura une succesion de storybook de haut en bas autant qu'on veux, on pourra généré la vidéo, ou importer la vidéo généré que l'on placera entre les 2 images



# Types et Interfaces TypeScript

## environment.ts

```typescript
export type WeatherType =
  | 'unspecified' | 'sunny' | 'cloudy' | 'overcast' | 'rain_light' | 'rain_heavy'
  | 'stormy' | 'snowy' | 'foggy' | 'misty' | 'windy' | 'aurora_borealis' | 'other'

export type SeasonType = 'unspecified' | 'spring' | 'summer' | 'autumn_fall' | 'winter' | 'any_unspecified' | 'other'

export type AtmosphereType = 'unspecified' | 'clear' | 'hazy' | 'mysterious' | 'peaceful' | 'tense' | 'ethereal' | 'gloomy' | 'other'

export type LocationType =
  | 'unspecified' | 'interior' | 'exterior' | 'urban' | 'nature' | 'aquatic' | 'spatial' | 'other'


export type TimeOfDayType =
  | 'unspecified' | 'dawn_sunrise' | 'morning' | 'noon_midday' | 'afternoon'
  | 'golden_hour_evening' | 'dusk_sunset' | 'twilight' | 'night_clear_sky'
  | 'night_starry' | 'night_full_moon' | 'other'

export type LightingSourceType =
  | 'unspecified' | 'natural_sun_moon' | 'artificial_lamps_neon' | 'studio_lights'
  | 'cinematic_lighting' | 'ambient' | 'other'

export type LightingEffect =
  | 'unspecified' | 'soft_light' | 'hard_light' | 'volumetric_rays_god_rays'
  | 'rim_light' | 'backlight' | 'chiaroscuro' | 'high_key' | 'low_key'
  | 'neon_glow' | 'lens_flare' | 'other'

export type LightingPlacement =
  | 'unspecified' | 'frontal' | 'side_left_right' | 'three_quarter'
  | 'top_down_zenithal' | 'bottom_up_nadiral' | 'other'

  type ColorTemperature =
    | 'unspecified' | 'warm_golden_orange' | 'cool_blue_white' | 'neutral_white'
    | 'vibrant_pink_neon' | 'green_eerie_glow' | 'other'

export interface Environment {
 weather?: WeatherType
 season?: SeasonType
 atmosphere?: AtmosphereType
  dominantColors?: string;
  ambianceSound?: string;
 lighting?: Lighting

}

export interface Lighting {
  sourceType?: LightingSourceType
  effect?: LightingEffect
  placement?: LightingPlacement
  colorTemperature?: ColorTemperature
}
```

---

## personne.ts

```typescript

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

type HairType =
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
  photos?: {
    headshot?: string;
    headShootProfile?: string;
    fullBody?: string;
    fullBack?: string;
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

export interface CharacterPsychology {
  personality: string[];
  flaws?: string[];
  motivations?: string[];
}


export interface CharacterRelation {
  targetCharacterId: string
  relationType: string
  description?: string
}
```

---

## project.ts

```typescript

export type LangCode = 'fr' | 'en' | 'es' | 'ar' | 'zh'

export type VisualStyleType =
  | 'unspecified'
  | 'photorealistic' | 'hyperrealistic' | 'realistic'
  | 'illustration' | 'cartoon' | 'anime_manga' | 'anime' | 'sketch'
  | 'render_3d' | 'pixel_art' | 'vector_art' | 'low_poly' | 'animation_3d_render'
  | 'glitch_art' | 'vintage_photo' | 'vintage'
  | 'impressionism' | 'surrealism' | 'cubism' | 'pop_art' | 'art_nouveau'
  | 'cyberpunk_style' | 'steampunk_style' | 'minimalism' | 'baroque'
  | 'renaissance_art' | 'abstract_expressionism'
  | 'fantasy_art' | 'fantasy' | 'sci_fi_art' | 'sci_fi' | 'gothic_noir' | 'noir'
  | 'ukiyo_e' | 'bauhaus' | 'digital_painting' | 'oil_painting' | 'watercolor'
  | 'pencil_drawing' | 'ink_drawing' | 'photography_dslr' | 'film_photography_35mm'
  | 'sculpture_marble' | 'concept_art'
  | 'stylized' | 'gritty' | 'vibrant' | 'cinematic' | 'documentary' | 'surreal'
  | 'other';

export interface Project {
  id: string
  title: string
  description?: string
  universe: Universe
}



export interface Universe {
  id: string
  title: string
  description?: string
  style?: VisualStyleType
}

```

---

## sound.ts

```typescript

export interface Sound {
    id: string;
    type: SoundStyleType;
    description?: string;
}


type SoundStyleType =
  | 'unspecified' | 'ambient' | 'orchestral' | 'electronic' | 'vocal'
  | 'cinematic' | 'natural' | 'minimal' | 'dramatic' | 'melancholic'
  | 'suspenseful' | 'other'
```

---

## camera.ts

```typescript
type LensType =
  | "unspecified"
  | "wide_angle_14_24mm"
  | "standard_35mm"
  | "standard_50mm"
  | "telephoto_70_200mm"
  | "macro"
  | "fisheye"
  | "other";

type ApertureType =
  | "unspecified"
  | "f1_4"
  | "f1_8"
  | "f2_0"
  | "f2_8"
  | "f4_0"
  | "f5_6"
  | "f8_0"
  | "f11"
  | "f16"
  | "f22"
  | "other";

type BokehType =
  | "unspecified"
  | "subtle"
  | "pronounced"
  | "creamy"
  | "swirly"
  | "bubble"
  | "anamorphic"
  | "other";

type CameraAngleType =
  | "unspecified"
  | "eye_level"
  | "high_angle"
  | "low_angle"
  | "dutch_angle_canted"
  | "birds_eye_overhead"
  | "ground_level"
  | "worms_eye_nadiral"
  | "other";

type MovementType =
  | "unspecified"
  | "static"
  | "pan_left_right"
  | "tilt_up_down"
  | "zoom_in_out"
  | "dolly_track"
  | "crane_jib"
  | "rotate_clockwise"
  | "rotate_counter_clockwise"
  | "handheld"
  | "steadicam"
  | "slow_motion"
  | "timelapse"
  | "rotate_360"
  | "other";

type CameraStyleType =
  | "unspecified"
  | "handheld"
  | "static"
  | "tracking"
  | "panning"
  | "tilt"
  | "crane"
  | "aerial"
  | "first_person"
  | "third_person"
  | "slow_motion"
  | "timelapse"
  | "macro"
  | "wide"
  | "other";

type CameraType =
  | "unspecified"
  | "dslr"
  | "smartphone"
  | "film_camera"
  | "drone"
  | "cinema_camera"
  | "arri_alexa"
  | "red_komodo"
  | "sony_venice"
  | "canon_c300"
  | "gopro"
  | "other";

type ColorGradingType =
  | "unspecified"
  | "cinematic_teal_orange"
  | "vintage_film"
  | "bleach_bypass"
  | "monochrome_noir"
  | "sepia"
  | "vibrant_saturated"
  | "muted_desaturated"
  | "other";

export interface Camera {
  lens?: LensType;
  aperture?: ApertureType;
  captureYear?: string;
  bokeh?: BokehType;
  cameraAngle: CameraAngleType;
  cameraType: CameraType;
  cameraStyle: CameraStyleType;
  colorGrading: ColorGradingType;
  movement: MovementType;
}

```

---

## story.ts

```typescript
import { LangCode } from "./project"
import { Scene } from "./scene"

export interface Story {
  id: string
  title: string
  synopsis?: string
  scenes: Scene[]
  language?: LangCode
}

```

---

## video.ts

```typescript
import { Image, MoodExpression } from "./image";
import { Sound } from "./sound";

export interface Video extends Image {
  sound: Sound;
  dialogue: DialogueLine[];
  startImageUrl?: string;
  endImageUrl?: string;
  generation?: SceneGeneration;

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

export interface SceneGeneration {
  startImage?: boolean;
  endImage?: boolean;
  imageOnly?: boolean;
  aiModel?: string;
  frameRate?: number;
  duration?: number;
}

```

---

## image.ts

```typescript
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

```

---

## scene.ts

```typescript
import { Video } from "./video"

export interface Scene {
  id: string
  title: string
  description?: string
  video: Video
}

```

---

## create.ts

```typescript
import { Video } from "./video";
import { Storyboard } from "./storyboard";

interface Image
  extends Omit<Video, "id" | "dialogues" | "sounds" | "generation"> {
  id: string;
}
export interface CreateImage {
  id: string;
  title: string;
  scene: Image;
}

export interface CreateVideo {
  id: string;
  title: string;
  video: Video;
}

export interface CreateStoryboard {
  id: string;
  storyboard: Storyboard;
}

```

---

## storyboard.ts

```typescript
import { Video } from "./video";


export interface Storyboard {
  id: string;
  title: string;
  description?: string;
  video: Video[];
}
```

---
