import { create } from "zustand";
import { createVideoFormData, type VideoFormData } from "../domain/factories";
import type { Camera } from "../../type/camera";
import type { Environment } from "../../type/environment";
import type { CharacterInScene } from "../../type/image";

type VideoData = VideoFormData;

interface VideoFormState {
  title: string;
  description: string;
  data: VideoData;

  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  setData: (data: VideoData | ((prev: VideoData) => VideoData)) => void;
  updateField: <K extends keyof VideoData>(
    field: K,
    value: VideoData[K],
  ) => void;
  updateEnvironment: (field: keyof Environment, value: unknown) => void;
  updateCamera: (field: keyof Camera, value: unknown) => void;
  addCharacter: () => void;
  removeCharacter: (index: number) => void;
  updateCharacter: (index: number, field: keyof CharacterInScene, value: unknown) => void;
  updateCharacterHair: (index: number, hairField: string, value: unknown) => void;
  clearAll: () => void;
}

export const useVideoFormStore = create<VideoFormState>((set) => ({
  title: "",
  description: "",
  data: createVideoFormData(),

  setTitle: (title) => set({ title }),
  setDescription: (description) => set({ description }),
  setData: (data) =>
    set((state) => ({
      data: typeof data === "function" ? data(state.data) : data,
    })),

  updateField: (field, value) =>
    set((state) => ({
      data: { ...state.data, [field]: value },
    })),

  updateEnvironment: (field, value) =>
    set((state) => ({
      data: {
        ...state.data,
        environment: { ...state.data.environment, [field]: value },
      },
    })),

  updateCamera: (field, value) =>
    set((state) => ({
      data: {
        ...state.data,
        camera: { ...state.data.camera, [field]: value },
      },
    })),

  addCharacter: () =>
    set((state) => ({
      data: {
        ...state.data,
        characters: [...state.data.characters, { id: crypto.randomUUID() }],
      },
    })),

  removeCharacter: (index) =>
    set((state) => ({
      data: {
        ...state.data,
        characters: state.data.characters.filter((_, i) => i !== index),
      },
    })),

  updateCharacter: (index, field, value) =>
    set((state) => ({
      data: {
        ...state.data,
        characters: state.data.characters.map((char, i) =>
          i === index ? { ...char, [field]: value } : char,
        ),
      },
    })),

  updateCharacterHair: (index, hairField, value) => {
    const updateCharacterAtIndex = (char: VideoData["characters"][number], i: number) => {
      if (i !== index) return char;

      const currentHair = char.hair || {};
      const updatedHair = { ...currentHair, [hairField]: value };

      const hasAnyHairValue = Object.values(updatedHair).some(
        (v) => v !== undefined,
      );

      return {
        ...char,
        hair: hasAnyHairValue ? updatedHair : undefined,
      };
    };

    set((state) => ({
      data: {
        ...state.data,
        characters: state.data.characters.map(updateCharacterAtIndex),
      },
    }));
  },

  clearAll: () =>
    set({
      title: "",
      description: "",
      data: createVideoFormData(),
    }),
}));
