import { Image as ImageIcon } from "lucide-react";
import type { MediaBuilderConfig } from "../components/MediaBuilder";
import type { CharacterInScene } from "../../type/image";
import { createImageFormData, type ImageFormData } from "../domain/factories";
import { cleanMediaData } from "../domain/cleanMediaData";
import { RANDOM_MEDIA_OPTIONS } from "../data/randomMediaOptions";
import { pickRandom } from "../domain/randomChoice";


const fillRandomImage = (): ImageFormData => {
  // Générer des personnages aléatoires (entre 1 et 4)
  const numCharacters = Math.floor(Math.random() * 4) + 1;
  const characters: CharacterInScene[] = [];

  for (let i = 0; i < numCharacters; i++) {
    characters.push({
      id: crypto.randomUUID(),
      characterId: `${pickRandom(RANDOM_MEDIA_OPTIONS.characterIdPrefix)}_${i + 1}`,
      gender: pickRandom(RANDOM_MEDIA_OPTIONS.gender),
      age: pickRandom(RANDOM_MEDIA_OPTIONS.age),
      ethnicity: pickRandom(RANDOM_MEDIA_OPTIONS.ethnicity),
      hair: {
        type: pickRandom(RANDOM_MEDIA_OPTIONS.hairType),
        color: pickRandom(RANDOM_MEDIA_OPTIONS.hairColor),
        length: pickRandom(RANDOM_MEDIA_OPTIONS.hairLength),
      },
      description: pickRandom(RANDOM_MEDIA_OPTIONS.characterDescription),
      clothes: pickRandom(RANDOM_MEDIA_OPTIONS.clothes),
      emotion: pickRandom(RANDOM_MEDIA_OPTIONS.expression),
      action: pickRandom(RANDOM_MEDIA_OPTIONS.action),
      lookingAt: pickRandom(RANDOM_MEDIA_OPTIONS.looking),
    });
  }

  const getFiguresCount = (count: number): "one" | "two" | "three" | "four" => {
    if (count === 1) return "one";
    if (count === 2) return "two";
    if (count === 3) return "three";
    return "four";
  };

  return {
    artisticStyle: pickRandom(RANDOM_MEDIA_OPTIONS.artisticStyle),
    aspectRatio: pickRandom(RANDOM_MEDIA_OPTIONS.aspectRatio),
    location: pickRandom(RANDOM_MEDIA_OPTIONS.location),
    time: pickRandom(RANDOM_MEDIA_OPTIONS.time),
    mode: pickRandom(RANDOM_MEDIA_OPTIONS.mood),
    figuresCount: getFiguresCount(numCharacters),
    environment: {
      weather: pickRandom(RANDOM_MEDIA_OPTIONS.weather),
      season: pickRandom(RANDOM_MEDIA_OPTIONS.season),
      atmosphere: pickRandom(RANDOM_MEDIA_OPTIONS.atmosphere),
      colorPalette: pickRandom(RANDOM_MEDIA_OPTIONS.colorPalette),
    },
    camera: {
      cameraAngle: pickRandom(RANDOM_MEDIA_OPTIONS.cameraAngle),
      cameraType: pickRandom(RANDOM_MEDIA_OPTIONS.cameraType),
      cameraStyle: pickRandom(RANDOM_MEDIA_OPTIONS.cameraStyle),
      colorGrading: pickRandom(RANDOM_MEDIA_OPTIONS.colorGrading),
      movement: pickRandom(RANDOM_MEDIA_OPTIONS.movement),
    },
    characters,
    additionalElements: undefined,
  };
};

export const imageConfig: MediaBuilderConfig<ImageFormData> = {
  title: "Création d'Image (JSON)",
  mediaLabel: "l'image",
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
  initialData: createImageFormData(),
  cleanJSON: cleanMediaData,
  fillRandom: fillRandomImage,
};
