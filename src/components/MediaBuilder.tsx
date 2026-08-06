import { useState, useMemo, ReactNode } from "react";
import {
  InfoSection,
  StyleSection,
  LocationSection,
  EnvironmentSection,
  CharactersSection,
  CameraSection,
  AdditionalSection,
  JSONPreview,
} from "./sections";
import type {
  ArtisticStyleType,
  AspectRatioType,
  CharacterInScene,
  MoodType,
  PeopleCountType,
  TimeOfDayType,
} from "../../type/image";
import type { Environment } from "../../type/environment";
import type { LocationType } from "../../type/environment";
import type { Camera } from "../../type/camera";
import { useToastStore } from "../stores/toastStore";

interface MediaBuilderData {
  artisticStyle?: ArtisticStyleType;
  aspectRatio?: AspectRatioType;
  location: LocationType;
  environment: Environment;
  time: TimeOfDayType;
  mode?: MoodType;
  figuresCount: PeopleCountType;
  characters: CharacterInScene[];
  camera: Camera;
  additionalElements?: string;
}

export interface MediaBuilderConfig<T extends MediaBuilderData> {
  title: string;
  mediaLabel: string;
  icon: ReactNode;
  sections: {
    info?: boolean;
    style?: boolean;
    location?: boolean;
    environment?: boolean;
    characters?: boolean;
    camera?: boolean;
    additional?: boolean;
    custom?: ((
      data: T,
      updateField: <K extends keyof T>(field: K, value: T[K]) => void,
    ) => ReactNode)[];
  };
  initialData: T;
  cleanJSON: (data: T, title: string, description: string) => unknown;
  fillRandom: () => T;
  enhanceWithAI?: () => void;
}

interface MediaBuilderStore<T extends MediaBuilderData> {
  title: string;
  description: string;
  data: T;
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  setData: (data: T | ((prev: T) => T)) => void;
  updateField: <K extends keyof T>(field: K, value: T[K]) => void;
  updateEnvironment?: (field: keyof Environment, value: unknown) => void;
  updateCamera?: (field: keyof Camera, value: unknown) => void;
  addCharacter?: () => void;
  removeCharacter?: (index: number) => void;
  updateCharacter?: (index: number, field: keyof CharacterInScene, value: unknown) => void;
  updateCharacterHair?: (index: number, hairField: string, value: unknown) => void;
  clearAll: () => void;
}

interface MediaBuilderProps<T extends MediaBuilderData> {
  config: MediaBuilderConfig<T>;
  store?: () => MediaBuilderStore<T>;
}

export default function MediaBuilder<T extends MediaBuilderData>({
  config,
  store: useStore
}: Readonly<MediaBuilderProps<T>>) {
  const addToast = useToastStore((state) => state.addToast);
  // Si un store est fourni, l'utiliser, sinon utiliser des états locaux
  const [localTitle, setLocalTitle] = useState("");
  const [localDescription, setLocalDescription] = useState("");
  const [localData, setLocalData] = useState<T>(config.initialData);

  const storeData = useStore?.();

  // Generate stable IDs for custom sections
  const customSectionIds = useMemo(
    () => config.sections.custom?.map(() => crypto.randomUUID()) ?? [],
    [config.sections.custom]
  );

  const title = storeData?.title ?? localTitle;
  const setTitle = storeData?.setTitle ?? setLocalTitle;
  const description = storeData?.description ?? localDescription;
  const setDescription = storeData?.setDescription ?? setLocalDescription;
  const data = storeData?.data ?? localData;
  const setData = storeData?.setData ?? setLocalData;

  // Fonctions de mise à jour - utiliser celles du store si disponibles
  const localUpdateField = <K extends keyof T>(field: K, value: T[K]) => {
    setData((prev: T) => ({ ...prev, [field]: value }));
  };

  const updateField = storeData?.updateField ?? localUpdateField;

  const localUpdateEnvironment = (field: keyof Environment, value: unknown) => {
    if (!data.environment) return;
    setData((prev: T) => ({
      ...prev,
      environment: { ...prev.environment!, [field]: value },
    }));
  };

  const updateEnvironment = storeData?.updateEnvironment ?? localUpdateEnvironment;

  const localUpdateCamera = (field: keyof Camera, value: unknown) => {
    if (!data.camera) return;
    setData((prev: T) => ({
      ...prev,
      camera: { ...prev.camera!, [field]: value },
    }));
  };

  const updateCamera = storeData?.updateCamera ?? localUpdateCamera;

  const addCharacter =
    storeData?.addCharacter ??
    (() => {
      if (!data.characters) return;
      const newChar: CharacterInScene = { id: crypto.randomUUID() };
      setData((prev: T) => ({
        ...prev,
        characters: [...(prev.characters || []), newChar],
      }));
    });

  const removeCharacter =
    storeData?.removeCharacter ??
    ((index: number) => {
      if (!data.characters) return;
      setData((prev: T) => ({
        ...prev,
        characters: (prev.characters || []).filter((_: CharacterInScene, i: number) => i !== index),
      }));
    });

  const updateCharacter =
    storeData?.updateCharacter ??
    ((index: number, field: keyof CharacterInScene, value: unknown) => {
      if (!data.characters) return;
      setData((prev: T) => ({
        ...prev,
        characters: (prev.characters || []).map((char: CharacterInScene, i: number) =>
          i === index ? { ...char, [field]: value } : char,
        ),
      }));
    });

  const localUpdateCharacterHair = (index: number, hairField: string, value: unknown) => {
    if (!data.characters) return;

    const updateCharacterAtIndex = (char: CharacterInScene, i: number) => {
      if (i !== index) return char;

      const currentHair = char.hair || {};
      const updatedHair = { ...currentHair, [hairField]: value };
      const hasAnyHairValue = Object.values(updatedHair).some((v) => v !== undefined);

      return {
        ...char,
        hair: hasAnyHairValue ? updatedHair : undefined,
      };
    };

    setData((prev: T) => ({
      ...prev,
      characters: (prev.characters || []).map(updateCharacterAtIndex),
    }));
  };

  const updateCharacterHair = storeData?.updateCharacterHair ?? localUpdateCharacterHair;

  // Actions JSON
  const getCleanJSON = () => {
    return config.cleanJSON(data, title, description);
  };

  const copyJSON = async () => {
    const cleanJSON = getCleanJSON();
    try {
      await navigator.clipboard.writeText(JSON.stringify(cleanJSON, null, 2));
      addToast({ type: "success", message: "JSON copié dans le presse-papiers." });
    } catch {
      addToast({ type: "error", message: "Impossible de copier le JSON." });
    }
  };

  const fillRandomFields = () => {
    const randomData = config.fillRandom();
    setData(randomData);
  };

  const enhanceWithAI = () => {
    if (config.enhanceWithAI) {
      config.enhanceWithAI();
    } else {
      addToast({
        type: "info",
        message: "Fonctionnalité IA à venir : elle améliorera les descriptions des champs remplis.",
      });
    }
  };

  const clearAllFields = () => {
    if (storeData?.clearAll) {
      storeData.clearAll();
    } else {
      setTitle("");
      setDescription("");
      setData(config.initialData);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
          {config.icon}
          {config.title}
        </h2>
        <p className="text-sm text-foreground-secondary mt-1">
          Construisez le JSON en remplissant les champs structurés
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulaire à gauche */}
        <div className="space-y-4">
          {/* Info Section */}
          {config.sections.info && (
            <InfoSection
              title={title}
              description={description}
              mediaLabel={config.mediaLabel}
              onTitleChange={setTitle}
              onDescriptionChange={setDescription}
            />
          )}

          {/* Style Section */}
          {config.sections.style && data.camera && (
            <StyleSection
              artisticStyle={data.artisticStyle}
              aspectRatio={data.aspectRatio}
              colorGrading={data.camera.colorGrading || "unspecified"}
              onArtisticStyleChange={(v) =>
                updateField("artisticStyle" as keyof T, v as T[keyof T])
              }
              onAspectRatioChange={(v) =>
                updateField("aspectRatio" as keyof T, v as T[keyof T])
              }
              onColorGradingChange={(v) => updateCamera("colorGrading", v)}
            />
          )}

          {/* Location Section */}
          {config.sections.location && (
            <LocationSection
              location={data.location}
              time={data.time}
              figuresCount={data.figuresCount}
              mode={data.mode}
              onLocationChange={(v) =>
                updateField("location" as keyof T, v as T[keyof T])
              }
              onTimeChange={(v) => updateField("time" as keyof T, v as T[keyof T])}
              onFiguresCountChange={(v) =>
                updateField("figuresCount" as keyof T, v as T[keyof T])
              }
              onModeChange={(v) => updateField("mode" as keyof T, v as T[keyof T])}
            />
          )}

          {/* Environment Section */}
          {config.sections.environment && data.environment && (
            <EnvironmentSection
              environment={data.environment}
              onWeatherChange={(v) => updateEnvironment("weather", v)}
              onSeasonChange={(v) => updateEnvironment("season", v)}
              onAtmosphereChange={(v) => updateEnvironment("atmosphere", v)}
              onColorPaletteChange={(v) => updateEnvironment("colorPalette", v)}
            />
          )}

          {/* Custom Sections */}
          {config.sections.custom?.map((sectionFn, index) => (
            <div key={customSectionIds[index]}>{sectionFn(data, updateField)}</div>
          ))}

          {/* Characters Section */}
          {config.sections.characters && data.characters && (
            <CharactersSection
              characters={data.characters}
              onAddCharacter={addCharacter}
              onRemoveCharacter={removeCharacter}
              onUpdateCharacter={updateCharacter}
              onUpdateCharacterHair={updateCharacterHair}
            />
          )}

          {/* Camera Section */}
          {config.sections.camera && data.camera && (
            <CameraSection
              camera={data.camera}
              onCameraAngleChange={(v) => updateCamera("cameraAngle", v)}
              onCameraTypeChange={(v) => updateCamera("cameraType", v)}
              onCameraStyleChange={(v) => updateCamera("cameraStyle", v)}
              onMovementChange={(v) => updateCamera("movement", v)}
            />
          )}

          {/* Additional Section */}
          {config.sections.additional && (
            <AdditionalSection
              additionalElements={data.additionalElements}
              onAdditionalElementsChange={(v) =>
                updateField("additionalElements" as keyof T, v as T[keyof T])
              }
            />
          )}
        </div>

        {/* Aperçu JSON à droite */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <JSONPreview
            jsonData={getCleanJSON()}
            onCopy={copyJSON}
            onRandomFill={fillRandomFields}
            onEnhanceWithAI={enhanceWithAI}
            onClearAll={clearAllFields}
          />
        </div>
      </div>
    </div>
  );
}
