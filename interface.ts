

type LangCode = 'fr' | 'en' | 'es' | 'ar' | 'zh'
const LangCodes: LangCode[] = ['fr', 'en', 'es', 'ar', 'zh']

// --- ENUMS ET TYPES DE RÉFÉRENCE ---

type MoodType =
  | 'unspecified' | 'happy' | 'melancholic' | 'serene' | 'dark' | 'tense'
  | 'romantic' | 'mysterious' | 'dramatic' | 'energetic' | 'epic' | 'peaceful'
  | 'scary' | 'hopeful' | 'nostalgic' | 'other'

type VisualStyleType =
  | 'unspecified' | 'realistic' | 'stylized' | 'minimalist' | 'gritty' | 'vibrant'
  | 'fantasy' | 'noir' | 'sci_fi' | 'vintage' | 'cartoon' | 'anime'
  | 'cinematic' | 'documentary' | 'surreal' | 'other'

type CameraStyleType =
  | 'unspecified' | 'handheld' | 'static' | 'tracking' | 'panning' | 'tilt'
  | 'crane' | 'aerial' | 'first_person' | 'third_person'
  | 'slow_motion' | 'timelapse' | 'macro' | 'wide' | 'other'

type AudioStyleType =
  | 'unspecified' | 'ambient' | 'orchestral' | 'electronic' | 'vocal'
  | 'cinematic' | 'natural' | 'minimal' | 'dramatic' | 'melancholic'
  | 'suspenseful' | 'other'

type GenderType = 'male' | 'female' | 'non_binary' | 'unspecified'

// Détails d'âge étendus (conforme à ton JSON initial)
type AgeExact =
  | 'birth' | 'one_month' | 'three_months' | 'one_year' | 'two_years' | 'three_years'
  | 'five_years' | 'seven_years' | 'ten_years' | 'twelve_years' | 'fourteen_years'
  | 'sixteen_years' | 'eighteen_years' | 'twenty_years' | 'twenty_five_years'
  | 'thirty_years' | 'thirty_five_years' | 'forty_years' | 'fifty_years'
  | 'sixty_years' | 'seventy_years' | 'eighty_years' | 'ninety_years' | 'other'

type EthnicityType =
  | 'unspecified' | 'caucasian' | 'swedish' | 'slavic' | 'spanish' | 'latina_latino'
  | 'north_african' | 'east_african' | 'west_african' | 'black_american'
  | 'mixed_black_caucasian' | 'asian' | 'indian' | 'arab' | 'other'

type ActionType =
  | 'unspecified' | 'standing' | 'sitting' | 'walking' | 'running' | 'talking'
  | 'looking_at_camera' | 'interacting_with_object' | 'jumping' | 'dancing'
  | 'fighting' | 'waving' | 'thinking' | 'eating' | 'drinking' | 'other'

type MoodExpression =
  | 'unspecified' | 'happy' | 'sad' | 'angry' | 'surprised' | 'neutral'
  | 'thoughtful' | 'smiling' | 'laughing' | 'crying' | 'scared' | 'confused'
  | 'excited' | 'serious' | 'other'

type GazeType = 'unspecified' | 'looking_at_camera' | 'looking_away' | 'other'

type HairType = 'unspecified' | 'straight' | 'wavy' | 'curly' | 'coiled' | 'dreadlocks' | 'braided' | 'other'

type HairColor =
  | 'unspecified' | 'black' | 'dark_brown' | 'brown' | 'light_brown' | 'blonde'
  | 'ash_blonde' | 'strawberry_blonde' | 'auburn' | 'red_natural' | 'ginger'
  | 'grey' | 'white' | 'blue_dark' | 'blue_light' | 'pink' | 'purple' | 'green'
  | 'teal' | 'orange' | 'rainbow' | 'silver' | 'platinum_blonde' | 'rose_gold' | 'other'

type HairLength = 'unspecified' | 'bald' | 'shaved' | 'short' | 'medium_length' | 'long' | 'very_long' | 'other'

type HairStyle =
  | 'unspecified' | 'pixie_cut' | 'bob_cut' | 'lob' | 'shag' | 'mullet' | 'mohawk'
  | 'faux_hawk' | 'crew_cut' | 'buzz_cut' | 'undercut' | 'fade' | 'taper_cut'
  | 'ponytail' | 'bun' | 'top_knot' | 'pigtails' | 'cornrows' | 'afro' | 'messy'
  | 'slicked_back' | 'other'

type WeatherType =
  | 'unspecified' | 'sunny' | 'cloudy' | 'overcast' | 'rain_light' | 'rain_heavy'
  | 'stormy' | 'snowy' | 'foggy' | 'misty' | 'windy' | 'aurora_borealis' | 'other'

type SeasonType = 'unspecified' | 'spring' | 'summer' | 'autumn_fall' | 'winter' | 'any_unspecified' | 'other'

type AtmosphereType = 'unspecified' | 'clear' | 'hazy' | 'mysterious' | 'peaceful' | 'tense' | 'ethereal' | 'gloomy' | 'other'

type TimeOfDayType =
  | 'unspecified' | 'dawn_sunrise' | 'morning' | 'noon_midday' | 'afternoon'
  | 'golden_hour_evening' | 'dusk_sunset' | 'twilight' | 'night_clear_sky'
  | 'night_starry' | 'night_full_moon' | 'other'

type LightingSourceType =
  | 'unspecified' | 'natural_sun_moon' | 'artificial_lamps_neon' | 'studio_lights'
  | 'cinematic_lighting' | 'ambient' | 'other'

type LightingEffect =
  | 'unspecified' | 'soft_light' | 'hard_light' | 'volumetric_rays_god_rays'
  | 'rim_light' | 'backlight' | 'chiaroscuro' | 'high_key' | 'low_key'
  | 'neon_glow' | 'lens_flare' | 'other'

type LightingPlacement =
  | 'unspecified' | 'frontal' | 'side_left_right' | 'three_quarter'
  | 'top_down_zenithal' | 'bottom_up_nadiral' | 'other'

type ColorTemperature =
  | 'unspecified' | 'warm_golden_orange' | 'cool_blue_white' | 'neutral_white'
  | 'vibrant_pink_neon' | 'green_eerie_glow' | 'other'

type CameraType =
  | 'unspecified' | 'dslr' | 'smartphone' | 'film_camera' | 'drone'
  | 'cinema_camera' | 'arri_alexa' | 'red_komodo' | 'sony_venice' | 'canon_c300' | 'gopro' | 'other'

type LensType =
  | 'unspecified' | 'wide_angle_14_24mm' | 'standard_35mm' | 'standard_50mm'
  | 'telephoto_70_200mm' | 'macro' | 'fisheye' | 'other'

type ApertureType =
  | 'unspecified' | 'f1_4' | 'f1_8' | 'f2_0' | 'f2_8' | 'f4_0' | 'f5_6'
  | 'f8_0' | 'f11' | 'f16' | 'f22' | 'other'

type BokehType = 'unspecified' | 'subtle' | 'pronounced' | 'creamy' | 'swirly' | 'bubble' | 'anamorphic' | 'other'

type ShotType = 'unspecified' | 'ews' | 'ws_ls' | 'mls_american' | 'ms' | 'mcu' | 'cu' | 'ecu' | 'pov' | 'other'

type CameraAngleType =
  | 'unspecified' | 'eye_level' | 'high_angle' | 'low_angle' | 'dutch_angle_canted'
  | 'birds_eye_overhead' | 'ground_level' | 'worms_eye_nadiral' | 'other'

type MovementType =
  | 'unspecified' | 'static' | 'pan_left_right' | 'tilt_up_down' | 'zoom_in_out'
  | 'dolly_track' | 'crane_jib' | 'rotate_clockwise' | 'rotate_counter_clockwise'
  | 'handheld' | 'steadicam' | 'slow_motion' | 'timelapse' | 'rotate_360' | 'other'

type VideoStyleType =
  | 'unspecified' | 'cinematic' | 'timelapse' | 'slow_motion_effect'
  | 'documentary_style' | 'found_footage' | 'animated_2d_3d' | 'other'

type VideoPaceType = 'unspecified' | 'very_slow' | 'slow' | 'moderate' | 'fast' | 'frenetic' | 'other'

type MotionBlurLevel = 'unspecified' | 'low' | 'medium' | 'high' | 'other'

// Types spécifiques média (conformes à ta taxonomie)
type MediaKind = 'image' | 'video'

type MediaArtStyle =
  | 'photorealistic' | 'hyperrealistic' | 'illustration' | 'cartoon' | 'anime_manga' | 'sketch'
  | 'render_3d' | 'pixel_art' | 'vector_art' | 'low_poly' | 'glitch_art' | 'vintage_photo'
  | 'impressionism' | 'surrealism' | 'cubism' | 'pop_art' | 'art_nouveau' | 'cyberpunk_style'
  | 'steampunk_style' | 'minimalism' | 'baroque' | 'renaissance_art' | 'abstract_expressionism'
  | 'fantasy_art' | 'sci_fi_art' | 'gothic_noir' | 'ukiyo_e' | 'bauhaus' | 'digital_painting'
  | 'oil_painting' | 'watercolor' | 'pencil_drawing' | 'ink_drawing' | 'photography_dslr'
  | 'film_photography_35mm' | 'sculpture_marble' | 'animation_3d_render' | 'concept_art' | 'other'

type AspectRatioType =
  | 'square' | 'widescreen' | 'portrait' | 'standard' | 'classic_photo' | 'cinemascope' | 'other'

type ColorGradingType =
  | 'unspecified' | 'cinematic_teal_orange' | 'vintage_film' | 'bleach_bypass' | 'monochrome_noir'
  | 'sepia' | 'vibrant_saturated' | 'muted_desaturated' | 'other'

type DetailLevelType =
  | 'unspecified' | 'hyperdetailed_intricate' | 'highly_detailed' | 'moderately_detailed'
  | 'simplified_minimalist' | 'sketched_rough' | 'other'

type PeopleCountType =
  | 'unspecified' | 'none' | 'one' | 'two' | 'three' | 'four' | 'five' | 'six_ten' | 'crowd'

type EnvironmentType =
  | 'unspecified' | 'interior' | 'exterior' | 'urban' | 'nature' | 'aquatic' | 'spatial' | 'other'

// --- STRUCTURE PRINCIPALE ---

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
  summary?: string
  style: Style
  characters: Character[]
  stories: Story[]
}

export interface Style {
  colorPalette?: string[]
  mood?: MoodType
  visualStyle?: VisualStyleType
  cameraStyle?: CameraStyleType
  audioStyle?: AudioStyleType
}

// Personnages

export interface Character {
  id: string
  name: string
  role?: string
  physical: CharacterPhysical
  psychology: CharacterPsychology
  walk: CharacterWalk
  clothes: ClothingSet[]
  relations?: CharacterRelation[]
  voiceProfile?: VoiceProfile
}

export interface CharacterPhysical {
  gender?: GenderType
  ageExact?: AgeExact
  ethnicity?: EthnicityType
  immutableTraits: string[]
  defaultOutfit: ClothingSet
  visualRefs?: string[]
}

export interface CharacterPsychology {
  personality: string[]
  flaws?: string[]
  motivations?: string[]
}

export interface CharacterWalk {
  defaultWalk: string
  altWalks?: string[]
}

export interface ClothingSet {
  id: string
  name: string
  elements: string[]
  imageRefs?: string[]
}

export interface CharacterRelation {
  targetCharacterId: string
  relationType: string
  description?: string
}

export interface VoiceProfile {
  voiceId?: string
  tone?: string
  emotionRange?: string[]
  accent?: string
}

// Histoires & scènes

export interface Story {
  id: string
  title: string
  synopsis?: string
  scenes: Scene[]
  tags?: string[]
  timeline?: number
}

export interface Scene {
  id: string
  title: string
  description?: string
  location: SceneLocation
  time: SceneTime
  weather: SceneWeather
  characters: CharacterInScene[]
  extras?: ExtraGroup[]
  visual: SceneVisual
  dialogue: DialogueLine[]
  soundscape: SceneSoundscape
  subtitles?: Subtitle[]
  generation?: SceneGeneration
}

export interface SceneLocation {
  name: string
  type: 'interior' | 'exterior' | 'mixed'
  details?: string
}

export interface SceneTime {
  period: 'day' | 'night' | 'dawn' | 'dusk'
  hour?: string
  lighting?: string
}

export interface SceneWeather {
  type: WeatherType
  intensity?: string
  effects?: string[]
}

export interface CharacterInScene {
  characterId: string
  outfitId?: string
  emotion?: MoodExpression
  action?: ActionType
  lookingAt?: string
  speaking?: boolean
}

export interface ExtraGroup {
  type: string
  count: number
  density?: 'low' | 'medium' | 'high'
}

export interface SceneVisual {
  cameraAngle: CameraAngleType
  composition: string
  aiPrompt?: string
  styleOverrides?: Style
  aiMedia?: AiMedia
}

// Spécifications média IA (image / vidéo)

export interface AiMedia {
  type: MediaKind[]
  style?: MediaArtStyle[]
  customStyle?: string
  aspectRatio?: AspectRatioType[]
  customAspectRatio?: string
  colorGrading?: ColorGradingType[]
  customColorGrading?: string
  detailLevel?: DetailLevelType[]
  customDetailLevel?: string
  peopleCount?: PeopleCountType[]
  personDescriptions?: PersonDescription[]
  environment?: Environment
  technique?: Technique
  additionalElements?: string
  video?: VideoDetails
}

export interface PersonDescription {
  gender?: GenderType
  ageExact?: AgeExact
  ethnicity?: EthnicityType
  physical?: string
  clothing?: string
  action?: ActionType
  mood?: MoodExpression
  gaze?: GazeType
  hair?: HairDetails
  dialogueOrder?: string   // pour vidéo
  dialogue?: string        // pour vidéo
}

export interface HairDetails {
  type?: HairType
  color?: HairColor
  length?: HairLength
  styleCut?: HairStyle
}

export interface Environment {
  type: EnvironmentType
  customType?: string
  details: EnvironmentDetails
}

export interface EnvironmentDetails {
  specificType?: string
  dominantColors?: string
  ambianceSound?: string // pertinent surtout pour la vidéo
  lighting?: LightingDetails
  weather?: WeatherType
  season?: SeasonType
  atmosphere?: AtmosphereType
  timeOfDay?: TimeOfDayType
}

export interface LightingDetails {
  sourceType?: LightingSourceType
  effect?: LightingEffect
  placement?: LightingPlacement
  colorTemperature?: ColorTemperature
}

export interface Technique {
  camera?: CameraType
  details?: TechniqueDetails
}

export interface TechniqueDetails {
  lens?: LensType
  aperture?: ApertureType
  captureYear?: string
  bokeh?: BokehType
  framing?: FramingDetails
}

export interface FramingDetails {
  shotType?: ShotType
  cameraAngle?: CameraAngleType
}

export interface VideoDetails {
  movementType?: MovementType
  duration?: string
  style?: VideoStyleType
  pace?: VideoPaceType
  motionBlur?: MotionBlurLevel
}

// Dialogue, son, sous-titres

export interface DialogueLine {
  id: string
  speakerId: string
  startTime: number
  duration: number
  text: string
  emotion?: MoodExpression
  lookAt?: string
  gesture?: string
  soundBackground?: string
  silenceAfter?: number
}

export interface SceneSoundscape {
  ambient?: string
  sfx?: string[]
  music?: string
  volumeMix?: {
    dialog?: number
    music?: number
    sfx?: number
  }
}

export interface Subtitle {
  lang: LangCode
  text: string
  startTime: number
  endTime: number
}

export interface SceneGeneration {
  startImage?: boolean
  endImage?: boolean
  imageOnly?: boolean
  aiModel?: string
  quality?: 'draft' | 'hd' | 'cinematic'
  frameRate?: number
  duration?: number
}
