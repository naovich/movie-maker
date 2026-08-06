import type { Image } from "../../type/image";
import type { Location } from "../../type/location";
import type { Character } from "../../type/personne";
import type { Shot } from "../../type/shot";

export type ImageFormData = Omit<Image, "id" | "title" | "description">;
export type VideoFormData = Omit<Shot, "id" | "title" | "description">;
type IdFactory = () => string;

export const createEntityId = (
  prefix: string,
  idFactory: IdFactory = () => crypto.randomUUID(),
) => `${prefix}_${idFactory()}`;

export const createImageFormData = (): ImageFormData => ({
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
});

export const createVideoFormData = (): VideoFormData => ({
  ...createImageFormData(),
  sound: { id: "", type: "unspecified" },
  dialogue: [],
});

export const createEmptyShot = (
  projectId: string | undefined,
  ordinal: number,
  idFactory?: IdFactory,
): Shot => ({
  ...createImageFormData(),
  id: createEntityId("shot", idFactory),
  title: `Shot ${ordinal}`,
  description: "",
  location: "urban",
  projectId,
  environment: { weather: "sunny", atmosphere: "clear" },
  time: "afternoon",
  figuresCount: "one",
  camera: {
    cameraAngle: "eye_level",
    cameraType: "cinema_camera",
    cameraStyle: "static",
    colorGrading: "unspecified",
    movement: "static",
  },
  sound: { id: createEntityId("sound", idFactory), type: "ambient" },
  dialogue: [],
  generation: { imageOnly: true },
});

export const createEmptyCharacter = (idFactory?: IdFactory): Omit<Character, "id"> => ({
  name: "",
  physical: {
    immutableTraits: [],
    defaultOutfit: {
      id: createEntityId("outfit", idFactory),
      name: "Tenue par défaut",
      elements: [],
    },
  },
  description: "",
  psychology: { personality: [], flaws: [], motivations: [] },
  clothes: [],
});

export const createEmptyLocation = (): Omit<Location, "id"> => ({
  name: "",
  description: "",
  type: "interior",
  mainPhotoId: undefined,
  otherPhotoIds: [],
  tags: [],
});
