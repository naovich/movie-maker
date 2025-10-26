import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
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
} from "../components/ui";
import { useStoryboardStore } from "../stores/storyboardStore";
import { useShotLibraryStore } from "../stores/shotLibraryStore";
import ImagePicker from "../components/library/ImagePicker";
import type {
  Character,
  GenderType,
  AgeExact,
  EthnicityType,
  HairColor,
  HairLength,
  HairStyle,
  HairType,
} from "../../type/personne";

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

export default function CharacterFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { characters, addCharacter, updateCharacter, deleteCharacter } = useStoryboardStore();
  const [formData, setFormData] =
    useState<Omit<Character, "id">>(getEmptyCharacter());
  const [activeSection, setActiveSection] = useState<
    "basic" | "physical" | "photos" | "psychology" | "clothes"
  >("basic");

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

  const isEdit = id !== "new" && id !== undefined;
  const existingCharacter = isEdit ? characters.find((c) => c.id === id) : null;

  console.log("=== CharacterFormPage render ===");
  console.log("id from useParams:", id);
  console.log("isEdit:", isEdit);
  console.log("existingCharacter:", existingCharacter);

  useEffect(() => {
    if (existingCharacter) {
      const { id: _, ...rest } = existingCharacter;
      setFormData(rest);
    }
  }, [existingCharacter]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Le nom est obligatoire");
      return;
    }

    const characterToSave: Character = {
      id: existingCharacter?.id || `char_${Date.now()}`,
      ...formData,
    };

    console.log("=== CharacterFormPage handleSave ===");
    console.log("isEdit:", isEdit);
    console.log("id from params:", id);
    console.log("existingCharacter:", existingCharacter);
    console.log("characterToSave:", characterToSave);

    if (isEdit) {
      console.log("Calling updateCharacter");
      updateCharacter(characterToSave.id, characterToSave);
    } else {
      console.log("Calling addCharacter");
      addCharacter(characterToSave);
    }

    navigate("/storyboard?tab=characters");
  };

  const handleDelete = () => {
    if (!existingCharacter) return;

    // Vérifier si le personnage est utilisé dans des shots
    const { shots } = useShotLibraryStore.getState();
    const usedInShots = shots.filter(shot =>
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

    if (confirm(`Voulez-vous vraiment supprimer le personnage "${existingCharacter.name}" ?\n\nCette action est irréversible.`)) {
      deleteCharacter(existingCharacter.id);
      navigate("/storyboard?tab=characters");
    }
  };

  const updateField = <K extends keyof Omit<Character, "id">>(
    field: K,
    value: any,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateHair = <K extends keyof NonNullable<Character["hair"]>>(
    field: K,
    value: any,
  ) => {
    setFormData((prev) => ({
      ...prev,
      hair: { ...prev.hair, [field]: value },
    }));
  };

  const updatePhoto = <K extends keyof NonNullable<Character["photos"]>>(
    field: K,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      photos: { ...prev.photos, [field]: value },
    }));
  };

  const updatePhotoId = <K extends keyof NonNullable<Character["photoIds"]>>(
    field: K,
    value: string | string[] | undefined,
  ) => {
    setFormData((prev) => ({
      ...prev,
      photoIds: { ...prev.photoIds, [field]: value },
    }));
  };

  const handleOpenImagePicker = (
    field: keyof NonNullable<Character["photos"]>,
  ) => {
    setCurrentPhotoField(field);
    setImagePickerOpen(true);
  };

  const handleImageSelected = (url: string, itemId?: string) => {
    if (currentPhotoField) {
      if (currentPhotoField === "others" && currentOtherPhotoIndex !== null) {
        const currentOthers = formData.photos?.others || [];
        const currentOtherIds = formData.photoIds?.others || [];

        // Mettre à jour ou ajouter une photo "autres"
        const newOthers = [...currentOthers];
        const newOtherIds = [...currentOtherIds];
        newOthers[currentOtherPhotoIndex] = url;
        if (itemId) {
          newOtherIds[currentOtherPhotoIndex] = itemId;
        }
        updatePhoto("others", newOthers as any);
        updatePhotoId("others", newOtherIds);
        setCurrentOtherPhotoIndex(null);
      } else if (currentPhotoField !== "others") {
        updatePhoto(currentPhotoField, url);
        if (itemId) {
          updatePhotoId(currentPhotoField, itemId);
        }
      }
    }
  };

  const handleMultipleImagesSelected = (urls: string[], itemIds?: string[]) => {
    if (currentPhotoField === "others") {
      const currentOthers = formData.photos?.others || [];
      const currentOtherIds = formData.photoIds?.others || [];
      const newOthers = [...currentOthers, ...urls];
      const newOtherIds = [...currentOtherIds, ...(itemIds || [])];
      updatePhoto("others", newOthers as any);
      updatePhotoId("others", newOtherIds);
    }
  };

  const handleViewImage = (url: string, name: string) => {
    setViewerImageUrl(url);
    setViewerImageName(name);
    setViewerOpen(true);
  };

  const addOtherPhoto = () => {
    setCurrentPhotoField("others");
    setCurrentOtherPhotoIndex((formData.photos?.others || []).length); // Nouvel index
    setImagePickerOpen(true);
  };

  const editOtherPhoto = (index: number) => {
    setCurrentPhotoField("others");
    setCurrentOtherPhotoIndex(index);
    setImagePickerOpen(true);
  };

  const removeOtherPhoto = (index: number) => {
    const newOthers = (formData.photos?.others || []).filter(
      (_, i) => i !== index,
    );
    updatePhoto("others", newOthers as any);
  };

  const updatePsychology = <K extends keyof Character["psychology"]>(
    field: K,
    value: any,
  ) => {
    setFormData((prev) => ({
      ...prev,
      psychology: { ...prev.psychology, [field]: value },
    }));
  };

  const addArrayItem = (
    field: "personality" | "flaws" | "motivations",
    value: string,
  ) => {
    if (!value.trim()) return;
    updatePsychology(field, [...(formData.psychology[field] || []), value]);
  };

  const removeArrayItem = (
    field: "personality" | "flaws" | "motivations",
    index: number,
  ) => {
    updatePsychology(
      field,
      formData.psychology[field]?.filter((_, i) => i !== index) || [],
    );
  };

  const sections = [
    { id: "basic" as const, label: "Informations de base", icon: User },
    { id: "physical" as const, label: "Apparence physique", icon: Palette },
    { id: "photos" as const, label: "Photos", icon: ImageIcon },
    { id: "psychology" as const, label: "Psychologie", icon: Brain },
    { id: "clothes" as const, label: "Tenues", icon: Shirt },
  ];

  return (
    <div className="max-w-5xl mx-auto pb-8">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate("/storyboard")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour
        </Button>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <User className="w-8 h-8" />
              {isEdit ? "Modifier le personnage" : "Nouveau personnage"}
            </h2>
            <p className="text-foreground-secondary mt-2">
              {isEdit
                ? `Modification de ${existingCharacter?.name}`
                : "Créez un nouveau personnage pour votre bibliothèque"}
            </p>
          </div>
          <div className="flex gap-3">
            {isEdit && (
              <Button variant="destructive" onClick={handleDelete}>
                <Trash2 className="w-4 h-4" />
                Supprimer
              </Button>
            )}
            <Button variant="ghost" onClick={() => navigate("/storyboard")}>
              Annuler
            </Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4" />
              {isEdit ? "Mettre à jour" : "Créer"}
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation des sections */}
      <div className="flex gap-2 mb-6 border-b border-border overflow-x-auto pb-1">
        {sections.map((section) => {
          const Icon = section.icon;
          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-t-md text-sm font-medium whitespace-nowrap
                transition-colors border-b-2 -mb-[1px]
                ${
                  activeSection === section.id
                    ? "border-primary text-primary"
                    : "border-transparent text-foreground-secondary hover:text-foreground"
                }
              `}
            >
              <Icon className="w-4 h-4" />
              {section.label}
            </button>
          );
        })}
      </div>

      {/* Contenu */}
      <div className="bg-background-elevated rounded-lg p-6 min-h-[500px]">
        {/* Section: Informations de base */}
        {activeSection === "basic" && (
          <div className="space-y-4">
            <Input
              label="Nom *"
              value={formData.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="Ex: Jean Dupont"
            />

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Genre</label>
                <Select
                  value={formData.gender || "unspecified"}
                  onValueChange={(v) => updateField("gender", v as GenderType)}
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

              <div className="form-group">
                <label className="form-label">Âge</label>
                <Select
                  value={formData.age || "unspecified"}
                  onValueChange={(v) => updateField("age", v as AgeExact)}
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

            <div className="form-group">
              <label className="form-label">Ethnicité</label>
              <Select
                value={formData.ethnicity || "unspecified"}
                onValueChange={(v) =>
                  updateField("ethnicity", v as EthnicityType)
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

            <Textarea
              label="Description générale"
              value={formData.description || ""}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Description physique et générale du personnage..."
              className="min-h-[100px]"
            />
          </div>
        )}

        {/* Section: Apparence physique */}
        {activeSection === "physical" && (
          <div className="space-y-4">
            <h3 className="font-semibold text-lg mb-4">Cheveux</h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Type de cheveux</label>
                <Select
                  value={formData.hair?.type || "unspecified"}
                  onValueChange={(v) => updateHair("type", v as HairType)}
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

              <div className="form-group">
                <label className="form-label">Couleur</label>
                <Select
                  value={formData.hair?.color || "unspecified"}
                  onValueChange={(v) => updateHair("color", v as HairColor)}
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

              <div className="form-group">
                <label className="form-label">Longueur</label>
                <Select
                  value={formData.hair?.length || "unspecified"}
                  onValueChange={(v) => updateHair("length", v as HairLength)}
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

              <div className="form-group">
                <label className="form-label">Coupe/Style</label>
                <Select
                  value={formData.hair?.styleCut || "unspecified"}
                  onValueChange={(v) => updateHair("styleCut", v as HairStyle)}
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
        )}

        {/* Section: Photos */}
        {activeSection === "photos" && (
          <div className="space-y-6">
            <div className="mb-4">
              <h3 className="font-semibold text-lg mb-2">
                Photos du personnage
              </h3>
              <p className="text-sm text-foreground-secondary">
                Sélectionnez des images depuis votre bibliothèque ou ajoutez-en
                de nouvelles
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Headshot */}
              <div className="space-y-2">
                <label className="form-label">Portrait (Headshot)</label>
                {formData.photos?.headshot ? (
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    {/* Boutons en haut à droite */}
                    <div className="absolute top-2 right-2 z-10 flex gap-2">
                      <Button
                        size="sm"
                        className="bg-black/70 hover:bg-black/90"
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log("Bouton Changer cliqué");
                          handleOpenImagePicker("headshot");
                        }}
                      >
                        <Upload className="w-4 h-4" />
                        Changer
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          console.log("Bouton Supprimer cliqué");
                          updatePhoto("headshot", "");
                        }}
                      >
                        Supprimer
                      </Button>
                    </div>
                    {/* Image cliquable */}
                    <img
                      src={formData.photos.headshot}
                      alt="Portrait"
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() => {
                        console.log(
                          "Image Portrait cliquée - ouverture viewer",
                        );
                        handleViewImage(
                          formData.photos!.headshot!,
                          "Portrait (Headshot)",
                        );
                      }}
                    />
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full h-32 border-dashed"
                    onClick={() => handleOpenImagePicker("headshot")}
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
                <label className="form-label">Portrait de profil</label>
                {formData.photos?.headShootProfile ? (
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    <div className="absolute top-2 right-2 z-10 flex gap-2">
                      <Button
                        size="sm"
                        className="bg-black/70 hover:bg-black/90"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenImagePicker("headShootProfile");
                        }}
                      >
                        <Upload className="w-4 h-4" />
                        Changer
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          updatePhoto("headShootProfile", "");
                        }}
                      >
                        Supprimer
                      </Button>
                    </div>
                    <img
                      src={formData.photos.headShootProfile}
                      alt="Portrait de profil"
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() =>
                        handleViewImage(
                          formData.photos!.headShootProfile!,
                          "Portrait de profil",
                        )
                      }
                    />
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full h-32 border-dashed"
                    onClick={() => handleOpenImagePicker("headShootProfile")}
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
                <label className="form-label">Corps entier (face)</label>
                {formData.photos?.fullBody ? (
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    <div className="absolute top-2 right-2 z-10 flex gap-2">
                      <Button
                        size="sm"
                        className="bg-black/70 hover:bg-black/90"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenImagePicker("fullBody");
                        }}
                      >
                        <Upload className="w-4 h-4" />
                        Changer
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          updatePhoto("fullBody", "");
                        }}
                      >
                        Supprimer
                      </Button>
                    </div>
                    <img
                      src={formData.photos.fullBody}
                      alt="Corps entier"
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() =>
                        handleViewImage(
                          formData.photos!.fullBody!,
                          "Corps entier (face)",
                        )
                      }
                    />
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full h-32 border-dashed"
                    onClick={() => handleOpenImagePicker("fullBody")}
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
                <label className="form-label">Corps entier (dos)</label>
                {formData.photos?.fullBack ? (
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    <div className="absolute top-2 right-2 z-10 flex gap-2">
                      <Button
                        size="sm"
                        className="bg-black/70 hover:bg-black/90"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenImagePicker("fullBack");
                        }}
                      >
                        <Upload className="w-4 h-4" />
                        Changer
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={(e) => {
                          e.stopPropagation();
                          updatePhoto("fullBack", "");
                        }}
                      >
                        Supprimer
                      </Button>
                    </div>
                    <img
                      src={formData.photos.fullBack}
                      alt="Vue de dos"
                      className="w-full h-48 object-cover cursor-pointer"
                      onClick={() =>
                        handleViewImage(
                          formData.photos!.fullBack!,
                          "Corps entier (dos)",
                        )
                      }
                    />
                  </div>
                ) : (
                  <Button
                    variant="outline"
                    className="w-full h-32 border-dashed"
                    onClick={() => handleOpenImagePicker("fullBack")}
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
                          onClick={(e) => {
                            e.stopPropagation();
                            editOtherPhoto(index);
                          }}
                        >
                          <Upload className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeOtherPhoto(index);
                          }}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                      <img
                        src={url}
                        alt={`Autre photo ${index + 1}`}
                        className="w-full h-32 object-cover cursor-pointer"
                        onClick={() => {
                          console.log(
                            `Autre photo ${index + 1} cliquée - ouverture viewer`,
                          );
                          handleViewImage(url, `Autre photo ${index + 1}`);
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

        {/* Section: Psychologie */}
        {activeSection === "psychology" && (
          <div className="space-y-6">
            {/* Personnalité */}
            <div>
              <label className="form-label mb-2 block">
                Traits de personnalité
              </label>
              <div className="space-y-2">
                {formData.psychology.personality.map((trait, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input value={trait} disabled className="flex-1" />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeArrayItem("personality", index)}
                    >
                      ✕
                    </Button>
                  </div>
                ))}
                <div className="flex gap-2">
                  <Input
                    placeholder="Ajouter un trait..."
                    value={personalityInput}
                    onChange={(e) => setPersonalityInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("personality", personalityInput);
                        setPersonalityInput("");
                      }
                    }}
                  />
                  <Button
                    onClick={() => {
                      addArrayItem("personality", personalityInput);
                      setPersonalityInput("");
                    }}
                  >
                    Ajouter
                  </Button>
                </div>
              </div>
            </div>

            {/* Défauts */}
            <div>
              <label className="form-label mb-2 block">Défauts</label>
              <div className="space-y-2">
                {(formData.psychology.flaws || []).map((flaw, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Input value={flaw} disabled className="flex-1" />
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeArrayItem("flaws", index)}
                    >
                      ✕
                    </Button>
                  </div>
                ))}
                <div className="flex gap-2">
                  <Input
                    placeholder="Ajouter un défaut..."
                    value={flawsInput}
                    onChange={(e) => setFlawsInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("flaws", flawsInput);
                        setFlawsInput("");
                      }
                    }}
                  />
                  <Button
                    onClick={() => {
                      addArrayItem("flaws", flawsInput);
                      setFlawsInput("");
                    }}
                  >
                    Ajouter
                  </Button>
                </div>
              </div>
            </div>

            {/* Motivations */}
            <div>
              <label className="form-label mb-2 block">Motivations</label>
              <div className="space-y-2">
                {(formData.psychology.motivations || []).map(
                  (motivation, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <Input value={motivation} disabled className="flex-1" />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeArrayItem("motivations", index)}
                      >
                        ✕
                      </Button>
                    </div>
                  ),
                )}
                <div className="flex gap-2">
                  <Input
                    placeholder="Ajouter une motivation..."
                    value={motivationsInput}
                    onChange={(e) => setMotivationsInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        addArrayItem("motivations", motivationsInput);
                        setMotivationsInput("");
                      }
                    }}
                  />
                  <Button
                    onClick={() => {
                      addArrayItem("motivations", motivationsInput);
                      setMotivationsInput("");
                    }}
                  >
                    Ajouter
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Section: Tenues */}
        {activeSection === "clothes" && (
          <div className="text-center py-12">
            <Shirt className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
            <p className="text-foreground-secondary">
              La gestion des tenues sera implémentée prochainement
            </p>
          </div>
        )}
      </div>

      {/* Image Picker Modal */}
      {imagePickerOpen && currentPhotoField && (
        <ImagePicker
          value={formData.photos?.[currentPhotoField]}
          onChange={handleImageSelected}
          onClose={() => {
            setImagePickerOpen(false);
            setCurrentOtherPhotoIndex(null);
          }}
          characterId={existingCharacter?.id}
          excludedUrls={
            currentPhotoField === "others"
              ? (formData.photos?.others || []).filter(
                  (_, index) => index !== currentOtherPhotoIndex,
                )
              : []
          }
          multiple={
            currentPhotoField === "others" &&
            currentOtherPhotoIndex === (formData.photos?.others || []).length
          }
          onMultipleChange={handleMultipleImagesSelected}
        />
      )}

      {/* Image Viewer Modal */}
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
