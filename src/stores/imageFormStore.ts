import { create } from "zustand";
import type { Image, CharacterInScene } from "../../type/image";
import type { Environment } from "../../type/environment";
import type { Camera } from "../../type/camera";

type ImageData = Omit<Image, "id" | "title" | "description">;

interface ImageFormState {
  title: string;
  description: string;
  imageData: ImageData;

  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  setImageData: (imageData: ImageData) => void;
  updateField: (field: keyof ImageData, value: unknown) => void;
  updateEnvironment: (field: keyof Environment, value: unknown) => void;
  updateCamera: (field: keyof Camera, value: unknown) => void;
  addCharacter: () => void;
  removeCharacter: (index: number) => void;
  updateCharacter: (
    index: number,
    field: keyof CharacterInScene,
    value: unknown,
  ) => void;
  updateCharacterHair: (index: number, hairField: string, value: unknown) => void;
  clearAll: () => void;
}

const getDefaultImageData = (): ImageData => ({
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
});

export const useImageFormStore = create<ImageFormState>((set) => ({
  title: "",
  description: "",
  imageData: getDefaultImageData(),

  setTitle: (title) => set({ title }),
  setDescription: (description) => set({ description }),
  setImageData: (imageData) => set({ imageData }),

  updateField: (field, value) =>
    set((state) => ({
      imageData: { ...state.imageData, [field]: value },
    })),

  updateEnvironment: (field, value) =>
    set((state) => ({
      imageData: {
        ...state.imageData,
        environment: { ...state.imageData.environment, [field]: value },
      },
    })),

  updateCamera: (field, value) =>
    set((state) => ({
      imageData: {
        ...state.imageData,
        camera: { ...state.imageData.camera, [field]: value },
      },
    })),

  addCharacter: () =>
    set((state) => ({
      imageData: {
        ...state.imageData,
        characters: [...state.imageData.characters, { id: crypto.randomUUID() }],
      },
    })),

  removeCharacter: (index) =>
    set((state) => ({
      imageData: {
        ...state.imageData,
        characters: state.imageData.characters.filter((_, i) => i !== index),
      },
    })),

  updateCharacter: (index, field, value) =>
    set((state) => ({
      imageData: {
        ...state.imageData,
        characters: state.imageData.characters.map((char, i) =>
          i === index ? { ...char, [field]: value } : char,
        ),
      },
    })),

  updateCharacterHair: (index, hairField, value) => {
    const updateCharacterAtIndex = (char: CharacterInScene, i: number) => {
      if (i !== index) return char;

      const currentHair = char.hair || {};
      const updatedHair = { ...currentHair, [hairField]: value };

      // Si tous les champs hair sont undefined, retirer hair complètement
      const hasAnyHairValue = Object.values(updatedHair).some(
        (v) => v !== undefined,
      );

      return {
        ...char,
        hair: hasAnyHairValue ? updatedHair : undefined,
      };
    };

    set((state) => ({
      imageData: {
        ...state.imageData,
        characters: state.imageData.characters.map(updateCharacterAtIndex),
      },
    }));
  },

  clearAll: () =>
    set({
      title: "",
      description: "",
      imageData: getDefaultImageData(),
    }),
}));
