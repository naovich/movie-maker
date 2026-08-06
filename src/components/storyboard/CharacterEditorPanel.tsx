import { useState, useEffect } from "react";
import {
  Save,
  User,
  Palette,
  Brain,
  Image as ImageIcon,
  X,
  Trash2,
} from "lucide-react";
import {
  Button,
  ImageViewer,
} from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useProjectStore } from "../../stores/projectStore";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import ImagePicker from "../library/ImagePicker";
import type { Character } from "../../../type/personne";
import { createEmptyCharacter, createEntityId } from "../../domain/factories";
import { useToastStore } from "../../stores/toastStore";
import { useConfirmDialog } from "../../hooks/useConfirmDialog";
import CharacterPsychologySection from "./CharacterPsychologySection";
import CharacterPhotosSection from "./CharacterPhotosSection";
import CharacterPhysicalSection from "./CharacterPhysicalSection";


interface CharacterEditorPanelProps {
  readonly characterId: string | null;
  readonly onClose: () => void;
}

export default function CharacterEditorPanel({
  characterId,
  onClose,
}: CharacterEditorPanelProps) {
  const characters = useStoryboardStore((state) => state.characters);
  const addCharacter = useStoryboardStore((state) => state.addCharacter);
  const updateCharacter = useStoryboardStore((state) => state.updateCharacter);
  const deleteCharacter = useStoryboardStore((state) => state.deleteCharacter);
  const currentProject = useProjectStore((state) => state.currentProject);
  const addToast = useToastStore((state) => state.addToast);
  const { requestConfirmation, confirmationDialog } = useConfirmDialog();
  const { resolveImageUrl } = useMediaUrl();
  const [formData, setFormData] =
    useState<Omit<Character, "id">>(createEmptyCharacter());
  const [activeSection, setActiveSection] = useState<
    "physical" | "photos" | "psychology" | "clothes"
  >("physical");

  // State pour le picker d'images
  const [imagePickerOpen, setImagePickerOpen] = useState(false);
  const [currentPhotoField, setCurrentPhotoField] = useState<
    keyof NonNullable<Character["photoIds"]> | null
  >(null);
  const [currentOtherPhotoIndex, setCurrentOtherPhotoIndex] = useState<
    number | null
  >(null);

  // State pour le viewer d'images
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerImageUrl, setViewerImageUrl] = useState<string>("");
  const [viewerImageName, setViewerImageName] = useState<string>("");

  const isEdit = characterId !== "new" && characterId !== null;
  const existingCharacter = isEdit
    ? characters.find((c) => c.id === characterId)
    : null;

  useEffect(() => {
    if (existingCharacter) {
      const { id: _, ...rest } = existingCharacter;
      setFormData(rest);
    } else {
      setFormData(createEmptyCharacter());
    }
  }, [existingCharacter]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      addToast({ type: "warning", message: "Le nom du personnage est obligatoire." });
      return;
    }

    const characterToSave: Character = {
      id: existingCharacter?.id || createEntityId("character"),
      ...formData,
      projectId: currentProject?.id,
    };

    if (existingCharacter) {
      updateCharacter(existingCharacter.id, characterToSave);
    } else {
      addCharacter(characterToSave);
    }

    onClose();
  };

  const handleDelete = () => {
    if (!existingCharacter) return;

    const { shots } = useShotLibraryStore.getState();
    const usedInShots = shots.filter((shot) =>
      shot.characterIds?.includes(existingCharacter.id)
    );

    if (usedInShots.length > 0) {
      addToast({
        type: "error",
        message: `Impossible de supprimer « ${existingCharacter.name} » : ce personnage est utilisé dans ${usedInShots.length} shot(s).`,
      });
      return;
    }

    requestConfirmation(
      {
        title: "Supprimer le personnage",
        description: `Voulez-vous vraiment supprimer « ${existingCharacter.name} » ? Cette action est irréversible.`,
      },
      () => {
        deleteCharacter(existingCharacter.id);
        onClose();
      },
    );
  };

  const updateField = <K extends keyof Omit<Character, "id">>(
    field: K,
    value: Omit<Character, "id">[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updatePhotoId = <K extends keyof NonNullable<Character["photoIds"]>>(
    field: K,
    value: string | string[] | undefined
  ) => {
    setFormData((prev) => ({
      ...prev,
      photoIds: { ...prev.photoIds, [field]: value },
    }));
  };

  const handleImageSelected = (_url: string, itemId?: string) => {
    if (currentPhotoField) {
      if (currentPhotoField === "others" && currentOtherPhotoIndex !== null) {
        const currentOtherIds =
          (formData.photoIds?.others as string[]) || [];
        const newOtherIds = [...currentOtherIds];
        if (itemId) {
          newOtherIds[currentOtherPhotoIndex] = itemId;
          updatePhotoId("others", newOtherIds);
        }
      } else if (itemId) {
        updatePhotoId(currentPhotoField, itemId);
      }
    }
    setImagePickerOpen(false);
    setCurrentPhotoField(null);
    setCurrentOtherPhotoIndex(null);
  };

  const openImagePicker = (
    field: keyof NonNullable<Character["photoIds"]>,
    otherIndex?: number
  ) => {
    setCurrentPhotoField(field);
    if (otherIndex !== undefined) {
      setCurrentOtherPhotoIndex(otherIndex);
    }
    setImagePickerOpen(true);
  };

  const addOtherPhoto = () => {
    setCurrentPhotoField("others");
    setCurrentOtherPhotoIndex((formData.photoIds?.others || []).length);
    setImagePickerOpen(true);
  };

  const removeOtherPhoto = (index: number) => {
    const currentOtherIds = (formData.photoIds?.others as string[]) || [];
    updatePhotoId(
      "others",
      currentOtherIds.filter((_, i) => i !== index)
    );
  };

  if (!characterId) {
    return (
      <div className="h-full flex flex-col bg-background-secondary rounded-lg border border-border">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <User className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
            <h4 className="text-lg font-semibold mb-2">
              Aucun personnage sélectionné
            </h4>
            <p className="text-foreground-secondary">
              Sélectionnez un personnage pour voir ses détails ou créez-en un
              nouveau
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-background-secondary rounded-lg border border-border">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="ghost"
              onClick={onClose}
              className="w-8 h-8 p-0"
              aria-label="Fermer l’éditeur de personnage"
            >
              <X className="w-4 h-4" />
            </Button>
            <h4 className="text-lg font-semibold">
              {isEdit ? `Modifier ${existingCharacter?.name}` : "Nouveau Personnage"}
            </h4>
          </div>
          <div className="flex gap-2">
            {isEdit && (
              <Button
                size="sm"
                variant="destructive"
                onClick={handleDelete}
                aria-label={`Supprimer ${existingCharacter?.name ?? "le personnage"}`}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
            <Button size="sm" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" />
              {isEdit ? "Mettre à jour" : "Créer"}
            </Button>
          </div>
        </div>

        {/* Navigation des sections */}
        <div className="flex gap-2 overflow-x-auto">
          <Button
            size="sm"
            variant={activeSection === "physical" ? "primary" : "ghost"}
            onClick={() => setActiveSection("physical")}
          >
            <Palette className="w-4 h-4 mr-2" />
            Physique
          </Button>
          <Button
            size="sm"
            variant={activeSection === "photos" ? "primary" : "ghost"}
            onClick={() => setActiveSection("photos")}
          >
            <ImageIcon className="w-4 h-4 mr-2" />
            Photos
          </Button>
          <Button
            size="sm"
            variant={activeSection === "psychology" ? "primary" : "ghost"}
            onClick={() => setActiveSection("psychology")}
          >
            <Brain className="w-4 h-4 mr-2" />
            Psychologie
          </Button>
        </div>
      </div>

      {/* Contenu scrollable */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-6">
          {/* Section Physique */}
          {activeSection === "physical" && (
            <CharacterPhysicalSection value={formData} onChange={updateField} />
          )}

          {/* Section Photos */}
          {activeSection === "photos" && (
            <CharacterPhotosSection
              photoIds={formData.photoIds}
              resolveUrl={resolveImageUrl}
              onPick={openImagePicker}
              onRemovePrimary={(field) => updatePhotoId(field, undefined)}
              onAddOther={addOtherPhoto}
              onRemoveOther={removeOtherPhoto}
              onView={(url, name) => {
                setViewerImageUrl(url);
                setViewerImageName(name);
                setViewerOpen(true);
              }}
            />
          )}

          {/* Section Psychologie */}
          {activeSection === "psychology" && (
            <CharacterPsychologySection
              value={formData.psychology}
              onChange={(psychology) => updateField("psychology", psychology)}
            />
          )}
        </div>
      </div>

      {/* Image Picker Modal */}
      {imagePickerOpen && (() => {
        let pickerValue: string | undefined;
        if (currentPhotoField && currentOtherPhotoIndex !== null) {
          const photoId = ((formData.photoIds?.others as string[]) || [])[currentOtherPhotoIndex];
          pickerValue = resolveImageUrl(photoId);
        } else if (currentPhotoField) {
          const photoId = formData.photoIds?.[currentPhotoField] as string;
          pickerValue = resolveImageUrl(photoId);
        }

        return (
          <ImagePicker
            value={pickerValue}
            onChange={handleImageSelected}
            onClose={() => {
              setImagePickerOpen(false);
              setCurrentPhotoField(null);
              setCurrentOtherPhotoIndex(null);
            }}
          />
        );
      })()}

      {/* Image Viewer */}
      {viewerOpen && (
        <ImageViewer
          imageUrl={viewerImageUrl}
          imageName={viewerImageName}
          onClose={() => setViewerOpen(false)}
        />
      )}
      {confirmationDialog}
    </div>
  );
}
