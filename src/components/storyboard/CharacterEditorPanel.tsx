import { useState, useEffect } from "react";
import {
  Save,
  User,
  Palette,
  Brain,
  Image as ImageIcon,
  Upload,
  Plus,
  X,
  Trash2,
} from "lucide-react";
import {
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  ImageViewer,
} from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useProjectStore } from "../../stores/projectStore";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import ImagePicker from "../library/ImagePicker";
import type {
  Character,
  GenderType,
  AgeExact,
  EthnicityType,
  HairColor,
  HairLength,
  HairStyle,
  HairType,
} from "../../../type/personne";

const getEmptyCharacter = (): Omit<Character, "id"> => ({
  name: "",
  gender: undefined,
  age: undefined,
  physical: {
    gender: undefined,
    ageExact: undefined,
    ethnicity: undefined,
    immutableTraits: [],
    defaultOutfit: {
      id: `outfit_${Date.now()}`,
      name: "Tenue par défaut",
      elements: [],
    },
  },
  ethnicity: undefined,
  hair: undefined,
  description: "",
  psychology: {
    personality: [],
    flaws: [],
    motivations: [],
  },
  clothes: [],
});

interface CharacterEditorPanelProps {
  readonly characterId: string | null;
  readonly onClose: () => void;
}

export default function CharacterEditorPanel({
  characterId,
  onClose,
}: CharacterEditorPanelProps) {
  const { characters, addCharacter, updateCharacter, deleteCharacter } =
    useStoryboardStore();
  const { currentProject } = useProjectStore();
  const { resolveImageUrl } = useMediaUrl();
  const [formData, setFormData] =
    useState<Omit<Character, "id">>(getEmptyCharacter());
  const [activeSection, setActiveSection] = useState<
    "physical" | "photos" | "psychology" | "clothes"
  >("physical");

  // State pour les champs de saisie temporaires
  const [personalityInput, setPersonalityInput] = useState("");
  const [flawsInput, setFlawsInput] = useState("");
  const [motivationsInput, setMotivationsInput] = useState("");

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
      setFormData(getEmptyCharacter());
    }
  }, [existingCharacter]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Le nom est obligatoire");
      return;
    }

    const characterToSave: Character = {
      id: existingCharacter?.id || `character_${Date.now()}`,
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
      alert(
        `Impossible de supprimer "${existingCharacter.name}".\n\n` +
          `Ce personnage est utilisé dans ${usedInShots.length} shot(s).\n` +
          `Veuillez d'abord le retirer de tous les shots avant de pouvoir le supprimer.`
      );
      return;
    }

    if (
      confirm(
        `Voulez-vous vraiment supprimer le personnage "${existingCharacter.name}" ?\n\nCette action est irréversible.`
      )
    ) {
      deleteCharacter(existingCharacter.id);
      onClose();
    }
  };

  const updateField = <K extends keyof Omit<Character, "id">>(
    field: K,
    value: Omit<Character, "id">[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateHair = <K extends keyof NonNullable<Character["hair"]>>(
    field: K,
    value: NonNullable<Character["hair"]>[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      hair: { ...prev.hair, [field]: value },
    }));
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

  const addPersonalityTrait = () => {
    if (personalityInput.trim()) {
      updateField("psychology", {
        ...formData.psychology,
        personality: [
          ...(formData.psychology?.personality || []),
          { id: crypto.randomUUID(), value: personalityInput.trim() },
        ],
      });
      setPersonalityInput("");
    }
  };

  const removePersonalityTrait = (id: string) => {
    updateField("psychology", {
      ...formData.psychology,
      personality: formData.psychology?.personality?.filter(
        (trait) => trait.id !== id
      ),
    });
  };

  const addFlaw = () => {
    if (flawsInput.trim()) {
      updateField("psychology", {
        ...formData.psychology,
        flaws: [
          ...(formData.psychology?.flaws || []),
          { id: crypto.randomUUID(), value: flawsInput.trim() },
        ],
      });
      setFlawsInput("");
    }
  };

  const removeFlaw = (id: string) => {
    updateField("psychology", {
      ...formData.psychology,
      flaws: formData.psychology?.flaws?.filter((flaw) => flaw.id !== id),
    });
  };

  const addMotivation = () => {
    if (motivationsInput.trim()) {
      updateField("psychology", {
        ...formData.psychology,
        motivations: [
          ...(formData.psychology?.motivations || []),
          { id: crypto.randomUUID(), value: motivationsInput.trim() },
        ],
      });
      setMotivationsInput("");
    }
  };

  const removeMotivation = (id: string) => {
    updateField("psychology", {
      ...formData.psychology,
      motivations: formData.psychology?.motivations?.filter(
        (motivation) => motivation.id !== id
      ),
    });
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
            >
              <X className="w-4 h-4" />
            </Button>
            <h4 className="text-lg font-semibold">
              {isEdit ? `Modifier ${existingCharacter?.name}` : "Nouveau Personnage"}
            </h4>
          </div>
          <div className="flex gap-2">
            {isEdit && (
              <Button size="sm" variant="destructive" onClick={handleDelete}>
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
            <div className="space-y-6">
              {/* Informations de base */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Informations de base</h3>

                <div>
                  <div className="block text-sm font-medium mb-2">
                    Nom du personnage *
                  </div>
                  <Input
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Ex: Jean Dupont"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="block text-sm font-medium mb-2">Genre</div>
                    <Select
                      value={formData.gender || "unspecified"}
                      onValueChange={(value) =>
                        updateField("gender", value as GenderType)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unspecified">Non spécifié</SelectItem>
                        <SelectItem value="male">Homme</SelectItem>
                        <SelectItem value="female">Femme</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <div className="block text-sm font-medium mb-2">Âge</div>
                    <Select
                      value={formData.age || "unspecified"}
                      onValueChange={(value) =>
                        updateField("age", value as AgeExact)
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="unspecified">Non spécifié</SelectItem>
                        <SelectItem value="eighteen_years">18 ans</SelectItem>
                        <SelectItem value="twenty_years">20 ans</SelectItem>
                        <SelectItem value="twenty_five_years">25 ans</SelectItem>
                        <SelectItem value="thirty_years">30 ans</SelectItem>
                        <SelectItem value="thirty_five_years">35 ans</SelectItem>
                        <SelectItem value="forty_years">40 ans</SelectItem>
                        <SelectItem value="fifty_years">50 ans</SelectItem>
                        <SelectItem value="sixty_years">60 ans</SelectItem>
                        <SelectItem value="seventy_years">70 ans</SelectItem>
                        <SelectItem value="eighty_years">80 ans</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <div className="block text-sm font-medium mb-2">
                    Ethnicité
                  </div>
                  <Select
                    value={formData.ethnicity || "unspecified"}
                    onValueChange={(value) =>
                      updateField("ethnicity", value as EthnicityType)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
                      <SelectItem value="caucasian">Caucasien</SelectItem>
                      <SelectItem value="asian">Asiatique</SelectItem>
                      <SelectItem value="black_american">Afro-américain</SelectItem>
                      <SelectItem value="latina_latino">Latino/Latina</SelectItem>
                      <SelectItem value="indian">Indien</SelectItem>
                      <SelectItem value="arab">Arabe</SelectItem>
                      <SelectItem value="mixed_black_caucasian">Mixte</SelectItem>
                      <SelectItem value="other">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="block text-sm font-medium mb-2">
                    Description
                  </div>
                  <Textarea
                    value={formData.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    placeholder="Description générale du personnage..."
                    rows={4}
                  />
                </div>
              </div>

              {/* Cheveux */}
              <div className="space-y-4 pt-6 border-t border-border">
                <h3 className="font-semibold text-lg">Cheveux</h3>

                <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="block text-sm font-medium mb-2">
                    Type de cheveux
                  </div>
                  <Select
                    value={formData.hair?.type || "unspecified"}
                    onValueChange={(value) =>
                      updateHair("type", value as HairType)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
                      <SelectItem value="straight">Raides</SelectItem>
                      <SelectItem value="wavy">Ondulés</SelectItem>
                      <SelectItem value="curly">Bouclés</SelectItem>
                      <SelectItem value="coiled">Crépus</SelectItem>
                      <SelectItem value="dreadlocks">Dreadlocks</SelectItem>
                      <SelectItem value="braided">Tressés</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="block text-sm font-medium mb-2">
                    Couleur
                  </div>
                  <Select
                    value={formData.hair?.color || "unspecified"}
                    onValueChange={(value) =>
                      updateHair("color", value as HairColor)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
                      <SelectItem value="black">Noir</SelectItem>
                      <SelectItem value="dark_brown">Brun foncé</SelectItem>
                      <SelectItem value="brown">Brun</SelectItem>
                      <SelectItem value="light_brown">Brun clair</SelectItem>
                      <SelectItem value="blonde">Blond</SelectItem>
                      <SelectItem value="auburn">Auburn</SelectItem>
                      <SelectItem value="red_natural">Roux naturel</SelectItem>
                      <SelectItem value="grey">Gris</SelectItem>
                      <SelectItem value="white">Blanc</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="block text-sm font-medium mb-2">
                    Longueur
                  </div>
                  <Select
                    value={formData.hair?.length || "unspecified"}
                    onValueChange={(value) =>
                      updateHair("length", value as HairLength)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
                      <SelectItem value="bald">Chauve</SelectItem>
                      <SelectItem value="shaved">Rasé</SelectItem>
                      <SelectItem value="short">Court</SelectItem>
                      <SelectItem value="medium_length">Mi-long</SelectItem>
                      <SelectItem value="long">Long</SelectItem>
                      <SelectItem value="very_long">Très long</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <div className="block text-sm font-medium mb-2">
                    Coupe/Style
                  </div>
                  <Select
                    value={formData.hair?.styleCut || "unspecified"}
                    onValueChange={(value) =>
                      updateHair("styleCut", value as HairStyle)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
                      <SelectItem value="ponytail">Queue de cheval</SelectItem>
                      <SelectItem value="bun">Chignon</SelectItem>
                      <SelectItem value="slicked_back">
                        Plaqué en arrière
                      </SelectItem>
                      <SelectItem value="messy">Décoiffé</SelectItem>
                      <SelectItem value="afro">Afro</SelectItem>
                      <SelectItem value="buzz_cut">Coupe militaire</SelectItem>
                      <SelectItem value="undercut">Undercut</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              </div>
            </div>
          )}

          {/* Section Photos */}
          {activeSection === "photos" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Headshot */}
                <div className="space-y-2">
                  <div className="block text-sm font-medium">
                    Portrait (Headshot)
                  </div>
                  {(() => {
                    const headshotUrl = resolveImageUrl(formData.photoIds?.headshot);
                    return headshotUrl ? (
                      <div className="relative rounded-lg overflow-hidden border border-border">
                        <div className="absolute top-2 right-2 z-10 flex gap-2">
                          <Button
                            size="sm"
                            className="bg-black/70 hover:bg-black/90"
                            onClick={() => openImagePicker("headshot")}
                          >
                            <Upload className="w-4 h-4" />
                            Changer
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updatePhotoId("headshot", undefined)}
                          >
                            Supprimer
                          </Button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setViewerImageUrl(headshotUrl);
                            setViewerImageName("Portrait (Headshot)");
                            setViewerOpen(true);
                          }}
                          className="w-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                        >
                          <img
                            src={headshotUrl}
                            alt="Portrait"
                            className="w-full h-48 object-cover"
                          />
                        </button>
                      </div>
                    ) : (
                      <Button
                        variant="secondary"
                        className="w-full h-32 border-dashed"
                        onClick={() => openImagePicker("headshot")}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="w-6 h-6" />
                          <span className="text-sm">Ajouter une photo</span>
                        </div>
                      </Button>
                    );
                  })()}
                </div>

                {/* Headshot Profile */}
                <div className="space-y-2">
                  <div className="block text-sm font-medium">
                    Portrait de profil
                  </div>
                  {(() => {
                    const profileUrl = resolveImageUrl(formData.photoIds?.headShootProfile);
                    return profileUrl ? (
                      <div className="relative rounded-lg overflow-hidden border border-border">
                        <div className="absolute top-2 right-2 z-10 flex gap-2">
                          <Button
                            size="sm"
                            className="bg-black/70 hover:bg-black/90"
                            onClick={() => openImagePicker("headShootProfile")}
                          >
                            <Upload className="w-4 h-4" />
                            Changer
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updatePhotoId("headShootProfile", undefined)}
                          >
                            Supprimer
                          </Button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setViewerImageUrl(profileUrl);
                            setViewerImageName("Portrait de profil");
                            setViewerOpen(true);
                          }}
                          className="w-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                        >
                          <img
                            src={profileUrl}
                            alt="Portrait de profil"
                            className="w-full h-48 object-cover"
                          />
                        </button>
                      </div>
                    ) : (
                      <Button
                        variant="secondary"
                        className="w-full h-32 border-dashed"
                        onClick={() => openImagePicker("headShootProfile")}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="w-6 h-6" />
                          <span className="text-sm">Ajouter une photo</span>
                        </div>
                      </Button>
                    );
                  })()}
                </div>

                {/* Full Body */}
                <div className="space-y-2">
                  <div className="block text-sm font-medium">
                    Corps entier (face)
                  </div>
                  {(() => {
                    const fullBodyUrl = resolveImageUrl(formData.photoIds?.fullBody);
                    return fullBodyUrl ? (
                      <div className="relative rounded-lg overflow-hidden border border-border">
                        <div className="absolute top-2 right-2 z-10 flex gap-2">
                          <Button
                            size="sm"
                            className="bg-black/70 hover:bg-black/90"
                            onClick={() => openImagePicker("fullBody")}
                          >
                            <Upload className="w-4 h-4" />
                            Changer
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updatePhotoId("fullBody", undefined)}
                          >
                            Supprimer
                          </Button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setViewerImageUrl(fullBodyUrl);
                            setViewerImageName("Corps entier (face)");
                            setViewerOpen(true);
                          }}
                          className="w-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                        >
                          <img
                            src={fullBodyUrl}
                            alt="Corps entier"
                            className="w-full h-48 object-cover"
                          />
                        </button>
                      </div>
                    ) : (
                      <Button
                        variant="secondary"
                        className="w-full h-32 border-dashed"
                        onClick={() => openImagePicker("fullBody")}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="w-6 h-6" />
                          <span className="text-sm">Ajouter une photo</span>
                        </div>
                      </Button>
                    );
                  })()}
                </div>

                {/* Full Back */}
                <div className="space-y-2">
                  <div className="block text-sm font-medium">
                    Corps entier (dos)
                  </div>
                  {(() => {
                    const fullBackUrl = resolveImageUrl(formData.photoIds?.fullBack);
                    return fullBackUrl ? (
                      <div className="relative rounded-lg overflow-hidden border border-border">
                        <div className="absolute top-2 right-2 z-10 flex gap-2">
                          <Button
                            size="sm"
                            className="bg-black/70 hover:bg-black/90"
                            onClick={() => openImagePicker("fullBack")}
                          >
                            <Upload className="w-4 h-4" />
                            Changer
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => updatePhotoId("fullBack", undefined)}
                          >
                            Supprimer
                          </Button>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setViewerImageUrl(fullBackUrl);
                            setViewerImageName("Corps entier (dos)");
                            setViewerOpen(true);
                          }}
                          className="w-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                        >
                          <img
                            src={fullBackUrl}
                            alt="Vue de dos"
                            className="w-full h-48 object-cover"
                          />
                        </button>
                      </div>
                    ) : (
                      <Button
                        variant="secondary"
                        className="w-full h-32 border-dashed"
                        onClick={() => openImagePicker("fullBack")}
                      >
                        <div className="flex flex-col items-center gap-2">
                          <Upload className="w-6 h-6" />
                          <span className="text-sm">Ajouter une photo</span>
                        </div>
                      </Button>
                    );
                  })()}
                </div>
              </div>

              {/* Autres photos */}
              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="font-semibold">Autres photos</h4>
                    <p className="text-sm text-foreground-secondary">
                      Ajoutez autant de photos supplémentaires que vous le
                      souhaitez
                    </p>
                  </div>
                  <Button onClick={addOtherPhoto} size="sm">
                    <Plus className="w-4 h-4" />
                    Ajouter une photo
                  </Button>
                </div>

                {formData.photoIds?.others && formData.photoIds.others.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {formData.photoIds.others.map((photoId, index) => {
                      const url = resolveImageUrl(photoId);
                      return url ? (
                        <div
                          key={photoId}
                          className="relative rounded-lg overflow-hidden border border-border"
                        >
                          <div className="absolute top-2 right-2 z-10 flex gap-2">
                            <Button
                              size="sm"
                              className="bg-black/70 hover:bg-black/90"
                              onClick={() => openImagePicker("others", index)}
                            >
                              <Upload className="w-4 h-4" />
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => removeOtherPhoto(index)}
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setViewerImageUrl(url);
                              setViewerImageName(`Autre photo ${index + 1}`);
                              setViewerOpen(true);
                            }}
                            className="w-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                          >
                            <img
                              src={url}
                              alt={`Autre ${index + 1}`}
                              className="w-full h-32 object-cover"
                            />
                          </button>
                        </div>
                      ) : null;
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                    <ImageIcon className="w-12 h-12 mx-auto mb-2 text-foreground-tertiary" />
                    <p className="text-sm text-foreground-secondary mb-3">
                      Aucune autre photo
                    </p>
                    <Button onClick={addOtherPhoto} size="sm" variant="secondary">
                      <Plus className="w-4 h-4" />
                      Ajouter la première photo
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Section Psychologie */}
          {activeSection === "psychology" && (
            <div className="space-y-6">
              {/* Traits de personnalité */}
              <div>
                <div className="block text-sm font-medium mb-2">
                  Traits de personnalité
                </div>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={personalityInput}
                    onChange={(e) => setPersonalityInput(e.target.value)}
                    placeholder="Ex: Courageux"
                    onKeyDown={(e) => e.key === "Enter" && addPersonalityTrait()}
                  />
                  <Button onClick={addPersonalityTrait}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.psychology?.personality?.map((trait) => (
                    <div
                      key={trait.id}
                      className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm">{trait.value}</span>
                      <button
                        type="button"
                        onClick={() => removePersonalityTrait(trait.id)}
                        className="text-foreground-secondary hover:text-foreground"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Défauts */}
              <div>
                <div className="block text-sm font-medium mb-2">
                  Défauts
                </div>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={flawsInput}
                    onChange={(e) => setFlawsInput(e.target.value)}
                    placeholder="Ex: Impulsif"
                    onKeyDown={(e) => e.key === "Enter" && addFlaw()}
                  />
                  <Button onClick={addFlaw}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.psychology?.flaws?.map((flaw) => (
                    <div
                      key={flaw.id}
                      className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm">{flaw.value}</span>
                      <button
                        type="button"
                        onClick={() => removeFlaw(flaw.id)}
                        className="text-foreground-secondary hover:text-foreground"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Motivations */}
              <div>
                <div className="block text-sm font-medium mb-2">
                  Motivations
                </div>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={motivationsInput}
                    onChange={(e) => setMotivationsInput(e.target.value)}
                    placeholder="Ex: Protéger sa famille"
                    onKeyDown={(e) => e.key === "Enter" && addMotivation()}
                  />
                  <Button onClick={addMotivation}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.psychology?.motivations?.map((motivation) => (
                    <div
                      key={motivation.id}
                      className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm">{motivation.value}</span>
                      <button
                        type="button"
                        onClick={() => removeMotivation(motivation.id)}
                        className="text-foreground-secondary hover:text-foreground"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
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
    </div>
  );
}
