import { useState, useEffect } from "react";
import { X, Save, MapPin, Plus, Upload, Image as ImageIcon } from "lucide-react";
import {
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Modal,
} from "../ui";
import ImagePicker from "../library/ImagePicker";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import type { Location } from "../../../type/location";

interface LocationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (location: Location) => void;
  location?: Location | null;
}

const getEmptyLocation = (): Omit<Location, "id"> => ({
  name: "",
  description: "",
  type: "interior",
  imageUrl: "",
  tags: [],
});

export default function LocationFormModal({
  isOpen,
  onClose,
  onSave,
  location,
}: LocationFormModalProps) {
  const { resolveImageUrl } = useMediaUrl();
  const [formData, setFormData] =
    useState<Omit<Location, "id">>(getEmptyLocation());
  const [newTag, setNewTag] = useState("");
  const [imagePickerOpen, setImagePickerOpen] = useState(false);

  useEffect(() => {
    if (location) {
      const { id, ...rest } = location;
      setFormData(rest);
    } else {
      setFormData(getEmptyLocation());
    }
  }, [location, isOpen]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Le nom est obligatoire");
      return;
    }

    const locationToSave: Location = {
      id: location?.id || `loc_${Date.now()}`,
      ...formData,
    };

    onSave(locationToSave);
    onClose();
  };

  const updateField = <K extends keyof Omit<Location, "id">>(
    field: K,
    value: any,
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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

  const getTypeIcon = (type: string) => {
    const icons: Record<string, string> = {
      interior: "🏠",
      exterior: "🌳",
      urban: "🏙️",
      nature: "🌲",
    };
    return icons[type] || "📍";
  };

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className="p-4 bg-background rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
            <MapPin className="w-6 h-6 text-sky-500" />
            {location ? "Modifier le lieu" : "Nouveau lieu"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-background-secondary rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto p-6">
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

            {/* Image principale */}
            <div className="space-y-2">
              <label className="form-label">Photo du lieu</label>
              {(() => {
                const mainPhotoUrl = resolveImageUrl(
                  formData.mainPhotoId,
                  formData.photos?.main || formData.imageUrl
                );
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
                          updateField("imageUrl", undefined);
                          updateField("photos", { ...formData.photos, main: undefined });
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
                    className="w-full justify-start h-32 border-2 border-dashed"
                  >
                    <div className="flex flex-col items-center gap-2">
                      <ImageIcon className="w-8 h-8" />
                      <span>Ajouter une photo</span>
                    </div>
                  </Button>
                );
              })()}
            </div>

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
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
          <Button variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button onClick={handleSave}>
            <Save className="w-4 h-4" />
            {location ? "Mettre à jour" : "Créer"}
          </Button>
        </div>
        </div>
      </Modal>

      {/* Image Picker Modal */}
      {imagePickerOpen && (
        <ImagePicker
          value={resolveImageUrl(formData.mainPhotoId, formData.photos?.main || formData.imageUrl)}
          onChange={(url, itemId) => {
            updateField("mainPhotoId", itemId);
            updateField("imageUrl", url); // Garder pour compatibilité
            updateField("photos", { ...formData.photos, main: url });
            setImagePickerOpen(false);
          }}
          onClose={() => setImagePickerOpen(false)}
        />
      )}
    </>
  );
}
