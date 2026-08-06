import { Video as VideoIcon } from "lucide-react";
import type { MediaBuilderConfig } from "../components/MediaBuilder";
import type { DialogueLine } from "../../type/shot";
import type { Sound } from "../../type/sound";
import VideoParamsSection from "../components/sections/VideoParamsSection";
import DialogueSection from "../components/sections/DialogueSection";
import { imageConfig } from "./imageConfig";
import { createVideoFormData, type VideoFormData } from "../domain/factories";
import { cleanMediaData } from "../domain/cleanMediaData";
import { RANDOM_MEDIA_OPTIONS } from "../data/randomMediaOptions";
import { pickRandom } from "../domain/randomChoice";

type VideoData = VideoFormData;

const fillRandomVideo = (): VideoData => {
  // Commence avec les données aléatoires d'image
  const randomImageData = imageConfig.fillRandom();

  // Ajoute les paramètres vidéo aléatoires
  return {
    ...randomImageData,
    sound: {
      id: `sound_${Date.now()}`,
      type: pickRandom(RANDOM_MEDIA_OPTIONS.soundType),
      description: pickRandom(RANDOM_MEDIA_OPTIONS.soundDescription),
    },
    dialogue: [],
    startImageId: undefined,
    endImageId: undefined,
    generation: undefined,
    generatedVideoId: undefined,
  };
};

export const videoConfig: MediaBuilderConfig<VideoData> = {
  title: "Création de Vidéo (JSON)",
  mediaLabel: "la vidéo",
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
          startImageId={data.startImageId}
          endImageId={data.endImageId}
          onSoundTypeChange={(v) => {
            const newSound: Sound = {
              ...(data.sound || {
                id: `sound_${Date.now()}`,
                type: "unspecified",
              }),
              type: v as Sound["type"],
            };
            updateField("sound", newSound);
          }}
          onSoundDescriptionChange={(v) => {
            const newSound: Sound = {
              ...(data.sound || {
                id: `sound_${Date.now()}`,
                type: "unspecified",
              }),
              description: v,
            };
            updateField("sound", newSound);
          }}
          onStartImageIdChange={(v) => updateField("startImageId", v)}
          onEndImageIdChange={(v) => updateField("endImageId", v)}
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
            updateField("dialogue", [
              ...(data.dialogue || []),
              newDialogue,
            ]);
          }}
          onRemoveDialogue={(index) => {
            updateField(
              "dialogue",
              (data.dialogue || []).filter((_, i) => i !== index),
            );
          }}
          onUpdateDialogue={(index, field, value) => {
            updateField(
              "dialogue",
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
  initialData: createVideoFormData(),
  cleanJSON: cleanMediaData,
  fillRandom: fillRandomVideo,
};
