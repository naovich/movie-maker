import { useState, ReactNode } from "react";
import { Image as ImageIcon } from "lucide-react";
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
import type { CharacterInScene } from "../../type/image";
import type { Environment } from "../../type/environment";
import type { Camera } from "../../type/camera";

export interface MediaBuilderConfig<T> {
  title: string;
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
  cleanJSON: (data: T, title: string, description: string) => any;
  fillRandom: () => T;
  enhanceWithAI?: () => void;
}

interface MediaBuilderStore<T> {
  title: string;
  description: string;
  data: T;
  setTitle: (title: string) => void;
  setDescription: (description: string) => void;
  setData: (data: T) => void;
  updateField: <K extends keyof T>(field: K, value: T[K]) => void;
  updateEnvironment?: (field: string, value: any) => void;
  updateCamera?: (field: string, value: any) => void;
  addCharacter?: () => void;
  removeCharacter?: (index: number) => void;
  updateCharacter?: (index: number, field: string, value: any) => void;
  updateCharacterHair?: (index: number, hairField: string, value: any) => void;
  clearAll: () => void;
}

interface MediaBuilderProps<T> {
  config: MediaBuilderConfig<T>;
  store?: () => MediaBuilderStore<T>;
}

export default function MediaBuilder<
  T extends {
    artisticStyle?: any;
    aspectRatio?: any;
    location?: any;
    time?: any;
    figuresCount?: any;
    mode?: any;
    environment?: Environment;
    characters?: CharacterInScene[];
    camera?: Camera;
    additionalElements?: string;
  },
>({ config, store: useStore }: MediaBuilderProps<T>) {
  // Si un store est fourni, l'utiliser, sinon utiliser des états locaux
  const localTitle = useState("");
  const localDescription = useState("");
  const localData = useState<T>(config.initialData);

  const storeData = useStore?.();

  const title = storeData?.title ?? localTitle[0];
  const setTitle = storeData?.setTitle ?? localTitle[1];
  const description = storeData?.description ?? localDescription[0];
  const setDescription = storeData?.setDescription ?? localDescription[1];
  const data = storeData?.data ?? localData[0];
  const setData = storeData?.setData ?? localData[1];

  // Fonctions de mise à jour - utiliser celles du store si disponibles
  const updateField =
    storeData?.updateField ??
    (<K extends keyof T>(field: K, value: T[K]) => {
      setData((prev) => ({ ...prev, [field]: value }));
    });

  const updateEnvironment =
    storeData?.updateEnvironment ??
    ((field: keyof Environment, value: any) => {
      if (!data.environment) return;
      setData((prev) => ({
        ...prev,
        environment: { ...prev.environment!, [field]: value },
      }));
    });

  const updateCamera =
    storeData?.updateCamera ??
    ((field: keyof Camera, value: any) => {
      if (!data.camera) return;
      setData((prev) => ({
        ...prev,
        camera: { ...prev.camera!, [field]: value },
      }));
    });

  const addCharacter =
    storeData?.addCharacter ??
    (() => {
      if (!data.characters) return;
      const newChar: CharacterInScene = {};
      setData((prev) => ({
        ...prev,
        characters: [...(prev.characters || []), newChar],
      }));
    });

  const removeCharacter =
    storeData?.removeCharacter ??
    ((index: number) => {
      if (!data.characters) return;
      setData((prev) => ({
        ...prev,
        characters: (prev.characters || []).filter((_, i) => i !== index),
      }));
    });

  const updateCharacter =
    storeData?.updateCharacter ??
    ((index: number, field: keyof CharacterInScene, value: any) => {
      if (!data.characters) return;
      setData((prev) => ({
        ...prev,
        characters: (prev.characters || []).map((char, i) =>
          i === index ? { ...char, [field]: value } : char,
        ),
      }));
    });

  const updateCharacterHair =
    storeData?.updateCharacterHair ??
    ((index: number, hairField: string, value: any) => {
      if (!data.characters) return;
      setData((prev) => ({
        ...prev,
        characters: (prev.characters || []).map((char, i) => {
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
        }),
      }));
    });

  // Actions JSON
  const getCleanJSON = () => {
    return config.cleanJSON(data, title, description);
  };

  const copyJSON = () => {
    const cleanJSON = getCleanJSON();
    navigator.clipboard.writeText(JSON.stringify(cleanJSON, null, 2));
  };

  const fillRandomFields = () => {
    const randomData = config.fillRandom();
    setData(randomData);
  };

  const enhanceWithAI = () => {
    if (config.enhanceWithAI) {
      config.enhanceWithAI();
    } else {
      alert(
        "Fonctionnalité IA à venir : améliorera les descriptions des champs remplis",
      );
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
                updateField("artisticStyle" as keyof T, v as any)
              }
              onAspectRatioChange={(v) =>
                updateField("aspectRatio" as keyof T, v as any)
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
                updateField("location" as keyof T, v as any)
              }
              onTimeChange={(v) => updateField("time" as keyof T, v as any)}
              onFiguresCountChange={(v) =>
                updateField("figuresCount" as keyof T, v as any)
              }
              onModeChange={(v) => updateField("mode" as keyof T, v as any)}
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
            <div key={index}>{sectionFn(data, updateField)}</div>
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
                updateField("additionalElements" as keyof T, v as any)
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
