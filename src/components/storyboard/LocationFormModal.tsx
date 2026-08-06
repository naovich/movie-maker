import { useState, useEffect } from "react";
import { X, Save, MapPin, Plus, Upload, Image as ImageIcon } from "lucide-react";
import {
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  OptionItems,
  SelectTrigger,
  SelectValue,
  Modal,
} from "../ui";
import ImagePicker from "../library/ImagePicker";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import type { Location } from "../../../type/location";
import { createEmptyLocation, createEntityId } from "../../domain/factories";
import { PLACE_TYPE_OPTIONS } from "../../data/domainOptions";
import { useToastStore } from "../../stores/toastStore";

interface LocationFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (location: Location) => void;
  location?: Location | null;
}

export default function LocationFormModal({
  isOpen,
  onClose,
  onSave,
  location,
}: Readonly<LocationFormModalProps>) {
  const { resolveImageUrl } = useMediaUrl();
  const addToast = useToastStore((state) => state.addToast);
  const [formData, setFormData] =
    useState<Omit<Location, "id">>(createEmptyLocation());
  const [newTag, setNewTag] = useState("");
  const [imagePickerOpen, setImagePickerOpen] = useState(false);

  useEffect(() => {
    if (location) {
      const { id: _id, ...rest } = location;
      setFormData(rest);
    } else {
      setFormData(createEmptyLocation());
    }
  }, [location, isOpen]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      addToast({ type: "warning", message: "Le nom du lieu est obligatoire." });
      return;
    }

    const locationToSave: Location = {
      id: location?.id || createEntityId("location"),
      ...formData,
    };

    onSave(locationToSave);
    onClose();
  };

  const updateField = <K extends keyof Omit<Location, "id">>(
    field: K,
    value: Omit<Location, "id">[K],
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
            aria-label="Fermer"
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
              <div className="form-label">Type de lieu *</div>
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
                  <OptionItems options={PLACE_TYPE_OPTIONS} />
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
              <div className="form-label">Photo du lieu</div>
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
                        aria-label="Retirer la photo principale"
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
              <div className="form-label mb-2 block">Tags</div>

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
                        aria-label={`Retirer le tag ${tag}`}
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
          value={resolveImageUrl(formData.mainPhotoId)}
          onChange={(_url, itemId) => {
            updateField("mainPhotoId", itemId);
            setImagePickerOpen(false);
          }}
          onClose={() => setImagePickerOpen(false)}
          locationId={location?.id}
        />
      )}
    </>
  );
}
