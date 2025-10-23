import { Image as ImageIcon } from "lucide-react";
import type { MediaBuilderConfig } from "../components/MediaBuilder";
import type {
  Image,
  CharacterInScene,
  ArtisticStyleType,
  AspectRatioType,
  LocationType,
  TimeOfDayType,
  PeopleCountType,
  MoodType,
} from "../../type/image";
import type {
  WeatherType,
  SeasonType,
  AtmosphereType,
} from "../../type/environment";

const initialImageData: Omit<Image, "id" | "title" | "description"> = {
  artisticStyle: "unspecified",
  aspectRatio: "unspecified",
  location: "unspecified",
  environment: {},
  time: "unspecified",
  mode: "unspecified",
  figuresCount: "unspecified",
  characters: [],
  camera: {
    cameraAngle: "unspecified",
    cameraType: "unspecified",
    cameraStyle: "unspecified",
    colorGrading: "unspecified",
    movement: "unspecified",
  },
  additionalElements: undefined,
};

const cleanImageJSON = (
  data: Omit<Image, "id" | "title" | "description">,
  title: string,
  description: string,
) => {
  const cleanObject = (obj: any): any => {
    if (Array.isArray(obj)) {
      return obj
        .map(cleanObject)
        .filter((item) => item !== null && item !== undefined);
    }

    if (obj !== null && typeof obj === "object") {
      const cleaned: any = {};
      for (const [key, value] of Object.entries(obj)) {
        if (value === undefined || value === "unspecified" || value === "")
          continue;

        if (typeof value === "object" && value !== null) {
          const cleanedNested = cleanObject(value);
          if (Object.keys(cleanedNested).length > 0) {
            cleaned[key] = cleanedNested;
          }
        } else {
          cleaned[key] = value;
        }
      }
      return cleaned;
    }

    return obj;
  };

  return cleanObject(data);
};

const fillRandomImage = (): Omit<Image, "id" | "title" | "description"> => {
  const randomSelect = <T extends string>(options: T[]): T => {
    return options[Math.floor(Math.random() * options.length)];
  };

  // Générer des personnages aléatoires (entre 1 et 4)
  const numCharacters = Math.floor(Math.random() * 4) + 1;
  const characters: CharacterInScene[] = [];

  const genderOptions = ["male", "female"] as const;
  const ageOptions = [
    "twenty_years",
    "twenty_five_years",
    "thirty_years",
    "thirty_five_years",
    "forty_years",
    "fifty_years",
    "eighteen_years",
  ] as const;
  const ethnicityOptions = [
    "caucasian",
    "asian",
    "black_american",
    "latina_latino",
    "indian",
    "arab",
    "mixed_black_caucasian",
  ] as const;
  const hairTypeOptions = ["straight", "wavy", "curly", "coiled"] as const;
  const hairColorOptions = [
    "black",
    "dark_brown",
    "brown",
    "blonde",
    "auburn",
    "red_natural",
    "light_brown",
  ] as const;
  const hairLengthOptions = ["short", "medium_length", "long"] as const;
  const emotionOptions = [
    "happy",
    "neutral",
    "surprised",
    "serious",
    "smiling",
    "thoughtful",
  ] as const;
  const actionOptions = [
    "standing",
    "sitting",
    "walking",
    "talking",
    "thinking",
    "looking_at_camera",
  ] as const;
  const lookingOptions = [
    "looking_at_camera",
    "looking_away",
    "looking_at_other_character",
  ] as const;

  const descriptions = [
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
  ];

  const clothesOptions = [
    "Business suit, white shirt, tie",
    "Casual jeans and t-shirt",
    "Elegant evening dress, heels",
    "Sporty outfit, sneakers",
    "Leather jacket, dark jeans",
    "Summer dress, sandals",
    "Hoodie and joggers",
    "Professional blazer, slacks",
    "Vintage coat, scarf",
    "Designer outfit, accessories",
  ];

  const characterIdPrefixes = [
    "hero",
    "villain",
    "guard",
    "citizen",
    "stranger",
    "friend",
    "mentor",
    "assistant",
  ];

  for (let i = 0; i < numCharacters; i++) {
    characters.push({
      characterId: `${randomSelect(characterIdPrefixes)}_${i + 1}`,
      gender: randomSelect(genderOptions),
      age: randomSelect(ageOptions),
      ethnicity: randomSelect(ethnicityOptions),
      hair: {
        type: randomSelect(hairTypeOptions),
        color: randomSelect(hairColorOptions),
        length: randomSelect(hairLengthOptions),
      },
      description: randomSelect(descriptions),
      clothes: randomSelect(clothesOptions),
      emotion: randomSelect(emotionOptions),
      action: randomSelect(actionOptions),
      lookingAt: randomSelect(lookingOptions),
    });
  }

  return {
    artisticStyle: randomSelect<ArtisticStyleType>([
      "photorealistic",
      "cinematic",
      "illustration",
      "anime",
      "cartoon",
      "3d_render",
    ]),
    aspectRatio: randomSelect<AspectRatioType>([
      "16:9",
      "1:1",
      "4:3",
      "9:16",
      "21:9",
    ]),
    location: randomSelect<LocationType>([
      "interior",
      "exterior",
      "urban",
      "nature",
    ]),
    time: randomSelect<TimeOfDayType>([
      "morning",
      "afternoon",
      "golden_hour_evening",
      "night_starry",
      "dawn_sunrise",
      "dusk_sunset",
    ]),
    mode: randomSelect<MoodType>([
      "happy",
      "serene",
      "dramatic",
      "mysterious",
      "romantic",
      "energetic",
    ]),
    figuresCount:
      numCharacters === 1
        ? "one"
        : numCharacters === 2
          ? "two"
          : numCharacters === 3
            ? "three"
            : "four",
    environment: {
      weather: randomSelect<WeatherType>([
        "sunny",
        "cloudy",
        "foggy",
        "rain_light",
      ]),
      season: randomSelect<SeasonType>([
        "spring",
        "summer",
        "autumn_fall",
        "winter",
      ]),
      atmosphere: randomSelect<AtmosphereType>([
        "clear",
        "peaceful",
        "mysterious",
        "ethereal",
      ]),
      colorPalette: randomSelect([
        "warm golden tones",
        "cool blue hues",
        "vibrant saturated colors",
        "muted pastel palette",
        "dramatic contrasts",
        "monochromatic scheme",
      ]),
    },
    camera: {
      cameraAngle: randomSelect([
        "eye_level",
        "high_angle",
        "low_angle",
        "birds_eye_overhead",
        "worms_eye_nadiral",
      ]),
      cameraType: randomSelect([
        "dslr",
        "cinema_camera",
        "drone",
        "film_camera",
      ]),
      cameraStyle: randomSelect([
        "static",
        "handheld",
        "tracking",
        "first_person",
      ]),
      colorGrading: randomSelect([
        "cinematic_teal_orange",
        "vibrant_saturated",
        "vintage_film",
        "bleach_bypass",
      ]),
      movement: randomSelect([
        "static",
        "pan_left_right",
        "dolly_track",
        "zoom_in_out",
      ]),
    },
    characters,
    additionalElements: undefined,
  };
};

export const imageConfig: MediaBuilderConfig<
  Omit<Image, "id" | "title" | "description">
> = {
  title: "Création d'Image (JSON)",
  icon: <ImageIcon className="w-7 h-7" />,
  sections: {
    info: true,
    style: true,
    location: true,
    environment: true,
    characters: true,
    camera: true,
    additional: true,
  },
  initialData: initialImageData,
  cleanJSON: cleanImageJSON,
  fillRandom: fillRandomImage,
};
