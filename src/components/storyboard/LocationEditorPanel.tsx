import { useState, useEffect } from "react";
import {
  Save,
  MapPin,
  Plus,
  X,
  Trash2,
  Image as ImageIcon,
  Upload,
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
} from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useProjectStore } from "../../stores/projectStore";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import ImagePicker from "../library/ImagePicker";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import type { Location } from "../../../type/location";

const getEmptyLocation = (): Omit<Location, "id"> => ({
  name: "",
  description: "",
  type: "interior",
  mainPhotoId: undefined,
  otherPhotoIds: [],
  tags: [],
});

interface LocationEditorPanelProps {
  locationId: string | null;
  onClose: () => void;
}

export default function LocationEditorPanel({
  locationId,
  onClose,
}: Readonly<LocationEditorPanelProps>) {
  const { locations, addLocation, updateLocation, deleteLocation } =
    useStoryboardStore();
  const { currentProject } = useProjectStore();
  const { resolveImageUrl } = useMediaUrl();
  const [formData, setFormData] =
    useState<Omit<Location, "id">>(getEmptyLocation());
  const [activeSection, setActiveSection] = useState<"basic" | "photos">(
    "basic"
  );
  const [newTag, setNewTag] = useState("");
  const [imagePickerOpen, setImagePickerOpen] = useState(false);

  const isEdit = locationId !== "new" && locationId !== null;
  const existingLocation = isEdit
    ? locations.find((l) => l.id === locationId)
    : null;

  useEffect(() => {
    if (existingLocation) {
      const { id: _, ...rest } = existingLocation;
      // Migration: si l'ancien format photos existe, convertir vers le nouveau format
      const formattedData = {
        ...rest,
        mainPhotoId: rest.mainPhotoId || undefined,
        otherPhotoIds: rest.otherPhotoIds || [],
      };
      setFormData(formattedData);
    } else {
      setFormData(getEmptyLocation());
    }
  }, [existingLocation]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Le nom est obligatoire");
      return;
    }

    const locationToSave: Location = {
      id: existingLocation?.id || `location_${Date.now()}`,
      ...formData,
      projectId: currentProject?.id,
    };

    if (existingLocation) {
      updateLocation(existingLocation.id, locationToSave);
    } else {
      addLocation(locationToSave);
    }

    onClose();
  };

  const handleDelete = () => {
    if (!existingLocation) return;

    const { shots } = useShotLibraryStore.getState();
    const usedInShots = shots.filter(
      (shot) => shot.locationId === existingLocation.id
    );

    if (usedInShots.length > 0) {
      alert(
        `Impossible de supprimer "${existingLocation.name}".\n\n` +
          `Ce lieu est utilisé dans ${usedInShots.length} shot(s).\n` +
          `Veuillez d'abord le retirer de tous les shots avant de pouvoir le supprimer.`
      );
      return;
    }

    if (
      confirm(
        `Voulez-vous vraiment supprimer le lieu "${existingLocation.name}" ?\n\nCette action est irréversible.`
      )
    ) {
      deleteLocation(existingLocation.id);
      onClose();
    }
  };

  const updateField = <K extends keyof Omit<Location, "id">>(
    field: K,
    value: Omit<Location, "id">[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const addTag = () => {
    if (newTag.trim() && !formData.tags?.includes(newTag.trim())) {
      updateField("tags", [...(formData.tags || []), newTag.trim()]);
      setNewTag("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    updateField(
      "tags",
      formData.tags?.filter((tag) => tag !== tagToRemove)
    );
  };

  if (!locationId) {
    return (
      <div className="h-full flex flex-col bg-background-secondary rounded-lg border border-border">
        <div className="flex-1 flex items-center justify-center p-8">
          <div className="text-center">
            <MapPin className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
            <h4 className="text-lg font-semibold mb-2">
              Aucun lieu sélectionné
            </h4>
            <p className="text-foreground-secondary">
              Sélectionnez un lieu pour voir ses détails ou créez-en un nouveau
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
              {isEdit ? `Modifier ${existingLocation?.name}` : "Nouveau Lieu"}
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
        <div className="flex gap-2">
          <Button
            size="sm"
            variant={activeSection === "basic" ? "primary" : "ghost"}
            onClick={() => setActiveSection("basic")}
          >
            <MapPin className="w-4 h-4 mr-2" />
            Basique
          </Button>
          <Button
            size="sm"
            variant={activeSection === "photos" ? "primary" : "ghost"}
            onClick={() => setActiveSection("photos")}
          >
            <ImageIcon className="w-4 h-4 mr-2" />
            Photos
          </Button>
        </div>
      </div>

      {/* Contenu scrollable */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-6">
          {/* Section Basique */}
          {activeSection === "basic" && (
            <div className="space-y-4">
              <div>
                <div className="block text-sm font-medium mb-2">
                  Nom du lieu *
                </div>
                <Input
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="Ex: Bureau du détective"
                />
              </div>

              <div>
                <div className="block text-sm font-medium mb-2">Type</div>
                <Select
                  value={formData.type}
                  onValueChange={(value) => updateField("type", value as Location["type"])}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="interior">🏠 Intérieur</SelectItem>
                    <SelectItem value="exterior">🌳 Extérieur</SelectItem>
                    <SelectItem value="urban">🏙️ Urbain</SelectItem>
                    <SelectItem value="nature">🌲 Nature</SelectItem>
                    <SelectItem value="other">📍 Autre</SelectItem>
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
                  placeholder="Description du lieu..."
                  rows={4}
                />
              </div>

              <div>
                <div className="block text-sm font-medium mb-2">Tags</div>
                <div className="flex gap-2 mb-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    placeholder="Ajouter un tag..."
                    onKeyDown={(e) => e.key === "Enter" && addTag()}
                  />
                  <Button onClick={addTag}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {formData.tags?.map((tag) => (
                    <div
                      key={tag}
                      className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
                    >
                      <span className="text-sm">{tag}</span>
                      <button
                        onClick={() => removeTag(tag)}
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

          {/* Section Photos */}
          {activeSection === "photos" && (
            <div className="space-y-6">
              {/* Photo principale */}
              <div>
                <div className="block text-sm font-medium mb-2">
                  Photo principale
                </div>
                {(() => {
                  const mainPhotoUrl = resolveImageUrl(formData.mainPhotoId);
                  return mainPhotoUrl ? (
                    <div className="relative rounded-lg overflow-hidden border border-border">
                      <img
                        src={mainPhotoUrl}
                        alt="Lieu"
                        className="w-full aspect-video object-cover"
                      />
                      <div className="absolute top-2 right-2 flex gap-2">
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setImagePickerOpen(true)}
                        >
                          <Upload className="w-3 h-3 mr-1" />
                          Changer
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            updateField("mainPhotoId", undefined);
                          }}
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setImagePickerOpen(true)}
                      className="w-full"
                    >
                      <ImageIcon className="w-4 h-4 mr-2" />
                      Ajouter une photo
                    </Button>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Picker Modal */}
      {imagePickerOpen && (
        <ImagePicker
          value={resolveImageUrl(formData.mainPhotoId)}
          onChange={(_url, itemId) => {
            updateField("mainPhotoId", itemId);
            setImagePickerOpen(false);
          }}
          onClose={() => setImagePickerOpen(false)}
          locationId={existingLocation?.id}
        />
      )}
    </div>
  );
}
