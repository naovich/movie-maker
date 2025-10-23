import { Video as VideoIcon } from "lucide-react";
import type { MediaBuilderConfig } from "../components/MediaBuilder";
import type { Video, DialogueLine } from "../../type/video";
import type { Sound } from "../../type/sound";
import VideoParamsSection from "../components/sections/VideoParamsSection";
import DialogueSection from "../components/sections/DialogueSection";
import { imageConfig } from "./imageConfig";

type VideoData = Omit<Video, "id" | "title" | "description">;

const initialVideoData: VideoData = {
  // Paramètres vidéo spécifiques
  sound: {
    id: "",
    type: "unspecified",
    description: undefined,
  },
  dialogue: [],
  startImageUrl: undefined,
  endImageUrl: undefined,
  generation: undefined,
  generatedVideoUrl: undefined,

  // Hérite de Image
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

const cleanVideoJSON = (
  data: VideoData,
  title: string,
  description: string,
) => {
  // Utilise la même fonction de nettoyage que les images
  return imageConfig.cleanJSON(data as any, title, description);
};

const fillRandomVideo = (): VideoData => {
  // Commence avec les données aléatoires d'image
  const randomImageData = imageConfig.fillRandom();

  // Ajoute les paramètres vidéo aléatoires
  const randomSelect = <T extends any>(options: T[]): T => {
    return options[Math.floor(Math.random() * options.length)];
  };

  const soundTypes = [
    "ambient",
    "orchestral",
    "electronic",
    "cinematic",
    "dramatic",
    "natural",
  ] as const;
  const soundDescriptions = [
    "Epic orchestral music with dramatic crescendos",
    "Ambient electronic soundscape with subtle synths",
    "Natural forest sounds with birds chirping",
    "Dramatic cinematic score with intense strings",
    "Melancholic piano melody with soft pad",
    "Suspenseful atmospheric tension builder",
  ];

  return {
    ...randomImageData,
    sound: {
      id: `sound_${Date.now()}`,
      type: randomSelect([...soundTypes]),
      description: randomSelect(soundDescriptions),
    },
    dialogue: [],
    startImageUrl: undefined,
    endImageUrl: undefined,
    generation: undefined,
    generatedVideoUrl: undefined,
  };
};

export const videoConfig: MediaBuilderConfig<VideoData> = {
  title: "Création de Vidéo (JSON)",
  icon: <VideoIcon className="w-7 h-7" />,
  sections: {
    info: true,
    style: true,
    location: true,
    environment: true,
    custom: [
      (data, updateField) => (
        <VideoParamsSection
          sound={data.sound}
          startImageUrl={data.startImageUrl}
          endImageUrl={data.endImageUrl}
          onSoundTypeChange={(v) => {
            const newSound: Sound = {
              ...(data.sound || {
                id: `sound_${Date.now()}`,
                type: "unspecified",
              }),
              type: v as any,
            };
            updateField("sound" as any, newSound);
          }}
          onSoundDescriptionChange={(v) => {
            const newSound: Sound = {
              ...(data.sound || {
                id: `sound_${Date.now()}`,
                type: "unspecified",
              }),
              description: v,
            };
            updateField("sound" as any, newSound);
          }}
          onStartImageUrlChange={(v) => updateField("startImageUrl" as any, v)}
          onEndImageUrlChange={(v) => updateField("endImageUrl" as any, v)}
        />
      ),
      (data, updateField) => (
        <DialogueSection
          dialogues={data.dialogue || []}
          characters={data.characters}
          onAddDialogue={() => {
            const newDialogue: DialogueLine = {
              id: `dialogue_${Date.now()}`,
              speakerId: "",
              startTime: 0,
              duration: 3,
              text: "",
            };
            updateField("dialogue" as any, [
              ...(data.dialogue || []),
              newDialogue,
            ]);
          }}
          onRemoveDialogue={(index) => {
            updateField(
              "dialogue" as any,
              (data.dialogue || []).filter((_, i) => i !== index),
            );
          }}
          onUpdateDialogue={(index, field, value) => {
            updateField(
              "dialogue" as any,
              (data.dialogue || []).map((d, i) =>
                i === index ? { ...d, [field]: value } : d,
              ),
            );
          }}
        />
      ),
    ],
    characters: true,
    camera: true,
    additional: true,
  },
  initialData: initialVideoData,
  cleanJSON: cleanVideoJSON,
  fillRandom: fillRandomVideo,
};
