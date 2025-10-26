import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  MapPin,
  Plus,
  X,
  Image as ImageIcon,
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
} from "../components/ui";
import { useStoryboardStore } from "../stores/storyboardStore";
import { useShotLibraryStore } from "../stores/shotLibraryStore";
import type { Location } from "../../type/location";
import PhotosSection from "../components/forms/PhotosSection";

const getEmptyLocation = (): Omit<Location, "id"> => ({
  name: "",
  description: "",
  type: "interior",
  photos: {
    main: undefined,
    others: [],
  },
  tags: [],
});

export default function LocationFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { locations, addLocation, updateLocation, deleteLocation } = useStoryboardStore();
  const [formData, setFormData] =
    useState<Omit<Location, "id">>(getEmptyLocation());
  const [activeSection, setActiveSection] = useState<"basic" | "photos">(
    "basic",
  );
  const [newTag, setNewTag] = useState("");

  const isEdit = id !== "new" && id !== undefined;
  const existingLocation = isEdit ? locations.find((l) => l.id === id) : null;

  const handleDelete = () => {
    if (!existingLocation) return;

    const { shots } = useShotLibraryStore.getState();
    const usedInShots = shots.filter(shot =>
      shot.locationId === existingLocation.id
    );

    if (usedInShots.length > 0) {
      alert(
        `Impossible de supprimer "${existingLocation.name}".\n\n` +
        `Ce lieu est utilisé dans ${usedInShots.length} shot(s).\n` +
        `Veuillez d'abord le retirer de tous les shots avant de pouvoir le supprimer.`
      );
      return;
    }

    if (confirm(`Voulez-vous vraiment supprimer le lieu "${existingLocation.name}" ?\n\nCette action est irréversible.`)) {
      deleteLocation(existingLocation.id);
      navigate("/storyboard?tab=locations");
    }
  };

  console.log("=== LocationFormPage render ===");
  console.log("id from useParams:", id);
  console.log("isEdit:", isEdit);
  console.log("existingLocation:", existingLocation);

  useEffect(() => {
    if (existingLocation) {
      const { id: _, ...rest } = existingLocation;
      // Assurer la compatibilité avec l'ancien format
      const formattedData = {
        ...rest,
        photos: rest.photos || {
          main: rest.imageUrl,
          others: [],
        },
      };
      setFormData(formattedData);
    }
  }, [existingLocation]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Le nom est obligatoire");
      return;
    }

    const locationToSave: Location = {
      id: existingLocation?.id || `loc_${Date.now()}`,
      ...formData,
      // Maintenir la rétrocompatibilité avec imageUrl
      imageUrl: formData.photos?.main,
    };

    console.log("=== LocationFormPage handleSave ===");
    console.log("isEdit:", isEdit);
    console.log("id from params:", id);
    console.log("existingLocation:", existingLocation);
    console.log("locationToSave:", locationToSave);

    if (isEdit) {
      console.log("Calling updateLocation");
      updateLocation(locationToSave.id, locationToSave);
    } else {
      console.log("Calling addLocation");
      addLocation(locationToSave);
    }

    navigate("/storyboard?tab=locations");
  };

  const updateField = <K extends keyof Omit<Location, "id">>(
    field: K,
    value: Omit<Location, "id">[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updatePhoto = (field: string, value: string | string[]) => {
    setFormData((prev) => ({
      ...prev,
      photos: { ...prev.photos, [field]: value },
    }));
  };

  const addTag = () => {
    if (!newTag.trim()) return;
    if (formData.tags?.includes(newTag.trim())) return;

    updateField("tags", [...(formData.tags || []), newTag.trim()]);
    setNewTag("");
  };

  const removeTag = (tagToRemove: string) => {
    updateField(
      "tags",
      formData.tags?.filter((tag) => tag !== tagToRemove) || [],
    );
  };

  const sections = [
    { id: "basic" as const, label: "Informations de base", icon: MapPin },
    { id: "photos" as const, label: "Photos", icon: ImageIcon },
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
              <MapPin className="w-8 h-8" />
              {isEdit ? "Modifier le lieu" : "Nouveau lieu"}
            </h2>
            <p className="text-foreground-secondary mt-2">
              {isEdit
                ? `Modification de ${existingLocation?.name}`
                : "Créez un nouveau lieu pour votre bibliothèque"}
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
              placeholder="Ex: Appartement du détective"
            />

            <div className="form-group">
              <label className="form-label">Type de lieu *</label>
              <Select
                value={formData.type}
                onValueChange={(v) =>
                  updateField("type", v as Location["type"])
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="interior">
                    <span className="flex items-center gap-2">
                      🏠 Intérieur
                    </span>
                  </SelectItem>
                  <SelectItem value="exterior">
                    <span className="flex items-center gap-2">
                      🌳 Extérieur
                    </span>
                  </SelectItem>
                  <SelectItem value="urban">
                    <span className="flex items-center gap-2">🏙️ Urbain</span>
                  </SelectItem>
                  <SelectItem value="nature">
                    <span className="flex items-center gap-2">🌲 Nature</span>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Textarea
              label="Description"
              value={formData.description || ""}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Décrivez le lieu, son atmosphère, ses caractéristiques..."
              className="min-h-[100px]"
            />

            {/* Tags */}
            <div>
              <label className="form-label mb-2 block">Tags</label>

              {/* Liste des tags existants */}
              {formData.tags && formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="hover:bg-primary/20 rounded-full p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Ajouter un tag */}
              <div className="flex gap-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Ajouter un tag..."
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addTag();
                    }
                  }}
                />
                <Button onClick={addTag} variant="secondary">
                  <Plus className="w-4 h-4" />
                  Ajouter
                </Button>
              </div>
              <span className="form-hint">
                Les tags aident à catégoriser et rechercher vos lieux (ex:
                sombre, moderne, historique...)
              </span>
            </div>
          </div>
        )}

        {/* Section: Photos */}
        {activeSection === "photos" && (
          <PhotosSection
            mainPhoto={formData.photos?.main}
            otherPhotos={formData.photos?.others || []}
            onPhotoUpdate={updatePhoto}
            entityId={existingLocation?.id}
            entityType="location"
          />
        )}
      </div>
    </div>
  );
}
