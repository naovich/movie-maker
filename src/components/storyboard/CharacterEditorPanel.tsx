import { useState, useEffect } from "react";
import {
  Save,
  User,
  Palette,
  Brain,
  Shirt,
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
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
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
  characterId: string | null;
  onClose: () => void;
}

export default function CharacterEditorPanel({
  characterId,
  onClose,
}: CharacterEditorPanelProps) {
  const { characters, addCharacter, updateCharacter, deleteCharacter } =
    useStoryboardStore();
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
    keyof NonNullable<Character["photos"]> | null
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
    value: any
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateHair = <K extends keyof NonNullable<Character["hair"]>>(
    field: K,
    value: any
  ) => {
    setFormData((prev) => ({
      ...prev,
      hair: { ...prev.hair, [field]: value },
    }));
  };

  const updatePhoto = <K extends keyof NonNullable<Character["photos"]>>(
    field: K,
    value: string | string[] | undefined
  ) => {
    setFormData((prev) => ({
      ...prev,
      photos: { ...prev.photos, [field]: value },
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

  const handleImageSelected = (url: string, itemId?: string) => {
    if (currentPhotoField) {
      if (currentPhotoField === "others" && currentOtherPhotoIndex !== null) {
        const currentOthers = (formData.photos?.others as string[]) || [];
        const newOthers = [...currentOthers];
        newOthers[currentOtherPhotoIndex] = url;
        updatePhoto("others", newOthers);

        const currentOtherIds =
          (formData.photoIds?.others as string[]) || [];
        const newOtherIds = [...currentOtherIds];
        if (itemId) {
          newOtherIds[currentOtherPhotoIndex] = itemId;
          updatePhotoId("others", newOtherIds);
        }
      } else {
        updatePhoto(currentPhotoField, url);
        if (itemId) {
          updatePhotoId(currentPhotoField, itemId);
        }
      }
    }
    setImagePickerOpen(false);
    setCurrentPhotoField(null);
    setCurrentOtherPhotoIndex(null);
  };

  const openImagePicker = (
    field: keyof NonNullable<Character["photos"]>,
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
    setCurrentOtherPhotoIndex((formData.photos?.others || []).length);
    setImagePickerOpen(true);
  };

  const removeOtherPhoto = (index: number) => {
    const currentOthers = (formData.photos?.others as string[]) || [];
    updatePhoto(
      "others",
      currentOthers.filter((_, i) => i !== index)
    );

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
          personalityInput.trim(),
        ],
      });
      setPersonalityInput("");
    }
  };

  const removePersonalityTrait = (index: number) => {
    updateField("psychology", {
      ...formData.psychology,
      personality: formData.psychology?.personality?.filter(
        (_, i) => i !== index
      ),
    });
  };

  const addFlaw = () => {
    if (flawsInput.trim()) {
      updateField("psychology", {
        ...formData.psychology,
        flaws: [...(formData.psychology?.flaws || []), flawsInput.trim()],
      });
      setFlawsInput("");
    }
  };

  const removeFlaw = (index: number) => {
    updateField("psychology", {
      ...formData.psychology,
      flaws: formData.psychology?.flaws?.filter((_, i) => i !== index),
    });
  };

  const addMotivation = () => {
    if (motivationsInput.trim()) {
      updateField("psychology", {
        ...formData.psychology,
        motivations: [
          ...(formData.psychology?.motivations || []),
          motivationsInput.trim(),
        ],
      });
      setMotivationsInput("");
    }
  };

  const removeMotivation = (index: number) => {
    updateField("psychology", {
      ...formData.psychology,
      motivations: formData.psychology?.motivations?.filter(
        (_, i) => i !== index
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
            variant={activeSection === "physical" ? "default" : "ghost"}
            onClick={() => setActiveSection("physical")}
          >
            <Palette className="w-4 h-4 mr-2" />
            Physique
          </Button>
          <Button
            size="sm"
            variant={activeSection === "photos" ? "default" : "ghost"}
            onClick={() => setActiveSection("photos")}
          >
            <ImageIcon className="w-4 h-4 mr-2" />
            Photos
          </Button>
          <Button
            size="sm"
            variant={activeSection === "psychology" ? "default" : "ghost"}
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
                  <label className="block text-sm font-medium mb-2">
                    Nom du personnage *
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    placeholder="Ex: Jean Dupont"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium mb-2">Genre</label>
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
                    <label className="block text-sm font-medium mb-2">Âge</label>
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
                  <label className="block text-sm font-medium mb-2">
                    Ethnicité
                  </label>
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
                  <label className="block text-sm font-medium mb-2">
                    Description
                  </label>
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
                  <label className="block text-sm font-medium mb-2">
                    Type de cheveux
                  </label>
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
                  <label className="block text-sm font-medium mb-2">
                    Couleur
                  </label>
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
                  <label className="block text-sm font-medium mb-2">
                    Longueur
                  </label>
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
                  <label className="block text-sm font-medium mb-2">
                    Coupe/Style
                  </label>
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
                  <label className="block text-sm font-medium">
                    Portrait (Headshot)
                  </label>
                  {formData.photos?.headshot ? (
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
                          onClick={() => {
                            updatePhoto("headshot", "");
                            updatePhotoId("headshot", undefined);
                          }}
                        >
                          Supprimer
                        </Button>
                      </div>
                      <img
                        src={formData.photos.headshot}
                        alt="Portrait"
                        className="w-full h-48 object-cover cursor-pointer"
                        onClick={() => {
                          setViewerImageUrl(formData.photos!.headshot!);
                          setViewerImageName("Portrait (Headshot)");
                          setViewerOpen(true);
                        }}
                      />
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full h-32 border-dashed"
                      onClick={() => openImagePicker("headshot")}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="w-6 h-6" />
                        <span className="text-sm">Ajouter une photo</span>
                      </div>
                    </Button>
                  )}
                </div>

                {/* Headshot Profile */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium">
                    Portrait de profil
                  </label>
                  {formData.photos?.headShootProfile ? (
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
                          onClick={() => {
                            updatePhoto("headShootProfile", "");
                            updatePhotoId("headShootProfile", undefined);
                          }}
                        >
                          Supprimer
                        </Button>
                      </div>
                      <img
                        src={formData.photos.headShootProfile}
                        alt="Portrait de profil"
                        className="w-full h-48 object-cover cursor-pointer"
                        onClick={() => {
                          setViewerImageUrl(formData.photos!.headShootProfile!);
                          setViewerImageName("Portrait de profil");
                          setViewerOpen(true);
                        }}
                      />
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full h-32 border-dashed"
                      onClick={() => openImagePicker("headShootProfile")}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="w-6 h-6" />
                        <span className="text-sm">Ajouter une photo</span>
                      </div>
                    </Button>
                  )}
                </div>

                {/* Full Body */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium">
                    Corps entier (face)
                  </label>
                  {formData.photos?.fullBody ? (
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
                          onClick={() => {
                            updatePhoto("fullBody", "");
                            updatePhotoId("fullBody", undefined);
                          }}
                        >
                          Supprimer
                        </Button>
                      </div>
                      <img
                        src={formData.photos.fullBody}
                        alt="Corps entier"
                        className="w-full h-48 object-cover cursor-pointer"
                        onClick={() => {
                          setViewerImageUrl(formData.photos!.fullBody!);
                          setViewerImageName("Corps entier (face)");
                          setViewerOpen(true);
                        }}
                      />
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full h-32 border-dashed"
                      onClick={() => openImagePicker("fullBody")}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="w-6 h-6" />
                        <span className="text-sm">Ajouter une photo</span>
                      </div>
                    </Button>
                  )}
                </div>

                {/* Full Back */}
                <div className="space-y-2">
                  <label className="block text-sm font-medium">
                    Corps entier (dos)
                  </label>
                  {formData.photos?.fullBack ? (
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
                          onClick={() => {
                            updatePhoto("fullBack", "");
                            updatePhotoId("fullBack", undefined);
                          }}
                        >
                          Supprimer
                        </Button>
                      </div>
                      <img
                        src={formData.photos.fullBack}
                        alt="Vue de dos"
                        className="w-full h-48 object-cover cursor-pointer"
                        onClick={() => {
                          setViewerImageUrl(formData.photos!.fullBack!);
                          setViewerImageName("Corps entier (dos)");
                          setViewerOpen(true);
                        }}
                      />
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full h-32 border-dashed"
                      onClick={() => openImagePicker("fullBack")}
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Upload className="w-6 h-6" />
                        <span className="text-sm">Ajouter une photo</span>
                      </div>
                    </Button>
                  )}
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

                {formData.photos?.others && formData.photos.others.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {formData.photos.others.map((url, index) => (
                      <div
                        key={index}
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
                        <img
                          src={url}
                          alt={`Autre photo ${index + 1}`}
                          className="w-full h-32 object-cover cursor-pointer"
                          onClick={() => {
                            setViewerImageUrl(url);
                            setViewerImageName(`Autre photo ${index + 1}`);
                            setViewerOpen(true);
                          }}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                    <ImageIcon className="w-12 h-12 mx-auto mb-2 text-foreground-tertiary" />
                    <p className="text-sm text-foreground-secondary mb-3">
                      Aucune autre photo
                    </p>
                    <Button onClick={addOtherPhoto} size="sm" variant="outline">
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
                <label className="block text-sm font-medium mb-2">
                  Traits de personnalité
                </label>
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
                  {formData.psychology?.personality?.map((trait, index) => (
                    <div
                      key={index}
                      className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm">{trait}</span>
                      <button
                        onClick={() => removePersonalityTrait(index)}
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
                <label className="block text-sm font-medium mb-2">
                  Défauts
                </label>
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
                  {formData.psychology?.flaws?.map((flaw, index) => (
                    <div
                      key={index}
                      className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm">{flaw}</span>
                      <button
                        onClick={() => removeFlaw(index)}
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
                <label className="block text-sm font-medium mb-2">
                  Motivations
                </label>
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
                  {formData.psychology?.motivations?.map((motivation, index) => (
                    <div
                      key={index}
                      className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm">{motivation}</span>
                      <button
                        onClick={() => removeMotivation(index)}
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
      {imagePickerOpen && (
        <ImagePicker
          value={
            currentPhotoField && currentOtherPhotoIndex !== null
              ? ((formData.photos?.others as string[]) || [])[
                  currentOtherPhotoIndex
                ]
              : currentPhotoField
              ? (formData.photos?.[currentPhotoField] as string)
              : undefined
          }
          onChange={handleImageSelected}
          onClose={() => {
            setImagePickerOpen(false);
            setCurrentPhotoField(null);
            setCurrentOtherPhotoIndex(null);
          }}
        />
      )}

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
