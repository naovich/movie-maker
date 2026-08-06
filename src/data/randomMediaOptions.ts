import type { CameraAngleType, CameraStyleType, CameraType, ColorGradingType, MovementType } from "../../type/camera";
import type { AtmosphereType, LocationType, SeasonType, WeatherType } from "../../type/environment";
import type { ActionType, ArtisticStyleType, AspectRatioType, LookingAt, MoodExpression, MoodType, TimeOfDayType } from "../../type/image";
import type { AgeExact, EthnicityType, GenderType, HairColor, HairLength, HairType } from "../../type/personne";
import type { SoundStyleType } from "../../type/sound";

export const RANDOM_MEDIA_OPTIONS = {
  gender: ["male", "female"] satisfies readonly GenderType[],
  age: ["twenty_years", "twenty_five_years", "thirty_years", "thirty_five_years", "forty_years", "fifty_years", "eighteen_years"] satisfies readonly AgeExact[],
  ethnicity: ["caucasian", "asian", "black_american", "latina_latino", "indian", "arab", "mixed_black_caucasian"] satisfies readonly EthnicityType[],
  hairType: ["straight", "wavy", "curly", "coiled"] satisfies readonly HairType[],
  hairColor: ["black", "dark_brown", "brown", "blonde", "auburn", "red_natural", "light_brown"] satisfies readonly HairColor[],
  hairLength: ["short", "medium_length", "long"] satisfies readonly HairLength[],
  expression: ["happy", "neutral", "surprised", "serious", "smiling", "thoughtful"] satisfies readonly MoodExpression[],
  action: ["standing", "sitting", "walking", "talking", "thinking", "looking_at_camera"] satisfies readonly ActionType[],
  looking: ["looking_at_camera", "looking_away", "looking_at_other_character"] satisfies readonly LookingAt[],
  characterDescription: [
    "Athletic build with confident posture and strong presence",
    "Slim elegant figure with graceful demeanor",
    "Tall imposing presence with commanding stance",
    "Petite delicate features with gentle expression",
    "Muscular strong appearance with powerful build",
    "Average height with warm friendly expression",
    "Sophisticated well-groomed professional appearance",
    "Casual relaxed appearance with approachable vibe",
    "Distinguished mature look with refined features",
    "Youthful energetic appearance with bright eyes",
  ],
  clothes: [
    "Business suit, white shirt, tie", "Casual jeans and t-shirt", "Elegant evening dress, heels",
    "Sporty outfit, sneakers", "Leather jacket, dark jeans", "Summer dress, sandals", "Hoodie and joggers",
    "Professional blazer, slacks", "Vintage coat, scarf", "Designer outfit, accessories",
  ],
  characterIdPrefix: ["hero", "villain", "guard", "citizen", "stranger", "friend", "mentor", "assistant"],
  artisticStyle: ["photorealistic", "cinematic", "illustration", "anime", "cartoon", "3d_render"] satisfies readonly ArtisticStyleType[],
  aspectRatio: ["16:9", "1:1", "4:3", "9:16", "21:9"] satisfies readonly AspectRatioType[],
  location: ["interior", "exterior", "urban", "nature"] satisfies readonly LocationType[],
  time: ["morning", "afternoon", "golden_hour_evening", "night_starry", "dawn_sunrise", "dusk_sunset"] satisfies readonly TimeOfDayType[],
  mood: ["happy", "serene", "dramatic", "mysterious", "romantic", "energetic"] satisfies readonly MoodType[],
  weather: ["sunny", "cloudy", "foggy", "rain_light"] satisfies readonly WeatherType[],
  season: ["spring", "summer", "autumn_fall", "winter"] satisfies readonly SeasonType[],
  atmosphere: ["clear", "peaceful", "mysterious", "ethereal"] satisfies readonly AtmosphereType[],
  colorPalette: ["warm golden tones", "cool blue hues", "vibrant saturated colors", "muted pastel palette", "dramatic contrasts", "monochromatic scheme"],
  cameraAngle: ["eye_level", "high_angle", "low_angle", "birds_eye_overhead", "worms_eye_nadiral"] satisfies readonly CameraAngleType[],
  cameraType: ["dslr", "cinema_camera", "drone", "film_camera"] satisfies readonly CameraType[],
  cameraStyle: ["static", "handheld", "tracking", "first_person"] satisfies readonly CameraStyleType[],
  colorGrading: ["cinematic_teal_orange", "vibrant_saturated", "vintage_film", "bleach_bypass"] satisfies readonly ColorGradingType[],
  movement: ["static", "pan_left_right", "dolly_track", "zoom_in_out"] satisfies readonly MovementType[],
  soundType: ["ambient", "orchestral", "electronic", "cinematic", "dramatic", "natural"] satisfies readonly SoundStyleType[],
  soundDescription: [
    "Epic orchestral music with dramatic crescendos", "Ambient electronic soundscape with subtle synths",
    "Natural forest sounds with birds chirping", "Dramatic cinematic score with intense strings",
    "Melancholic piano melody with soft pad", "Suspenseful atmospheric tension builder",
  ],
} as const;
