import { useState, useEffect } from "react";
import { X, Save, Image as ImageIcon, Film, Users, MapPin, Upload } from "lucide-react";
import { Button, Input, Textarea, ModalContainer } from "../ui";
import ImagePicker from "../library/ImagePicker";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import type { Shot } from "../../../type/shot";

interface ShotEditorModalProps {
  readonly isOpen: boolean;
  readonly onClose: () => void;
  readonly onSave: (shot: Shot) => void;
  readonly shot?: Shot | null;
}

/**
 * Modal d'édition complète d'un shot
 *
 * Affiche:
 * - Infos de base: titre, description
 * - Images: début, fin
 * - Personnages
 * - Lieu
 * - Paramètres caméra, environnement, etc.
 */
export default function ShotEditorModal({
  isOpen,
  onClose,
  onSave,
  shot,
}: ShotEditorModalProps) {
  const { resolveImageUrl } = useMediaUrl();
  const [imagePickerOpen, setImagePickerOpen] = useState(false);
  const [imagePickerTarget, setImagePickerTarget] = useState<'start' | 'end' | null>(null);

  const [formData, setFormData] = useState<Partial<Shot>>({
    id: shot?.id || `shot_${Date.now()}`,
    title: "",
    description: "",
    location: "urban",
    environment: {
      weather: "sunny",
      atmosphere: "clear",
    },
    time: "afternoon",
    figuresCount: "one",
    characters: [],
    camera: {
      cameraAngle: "eye_level",
      cameraType: "cinema_camera",
      cameraStyle: "static",
      colorGrading: "unspecified",
      movement: "static",
    },
    sound: {
      id: `sound_${Date.now()}`,
      type: "ambient",
      description: "",
    },
    dialogue: [],
    generation: {
      imageOnly: true,
    },
  });

  useEffect(() => {
    if (shot) {
      setFormData(shot);
    } else {
      // Reset pour nouveau shot
      setFormData({
        id: `shot_${Date.now()}`,
        title: "",
        description: "",
        location: "urban",
        environment: {
          weather: "sunny",
          atmosphere: "clear",
        },
        time: "afternoon",
        figuresCount: "one",
        characters: [],
        camera: {
          cameraAngle: "eye_level",
          cameraType: "cinema_camera",
          cameraStyle: "static",
          colorGrading: "unspecified",
          movement: "static",
        },
        sound: {
          id: `sound_${Date.now()}`,
          type: "ambient",
          description: "",
        },
        dialogue: [],
        generation: {
          imageOnly: true,
        },
      });
    }
  }, [shot, isOpen]);

  const handleSave = () => {
    if (!formData.title?.trim()) {
      alert("Le titre est obligatoire");
      return;
    }
    onSave(formData as Shot);
    onClose();
  };

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose} size="large">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
          <Film className="w-6 h-6 text-primary" />
          {shot ? "Modifier le shot" : "Nouveau shot"}
        </h3>
        <button
          onClick={onClose}
          className="p-2 hover:bg-background-secondary rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto">
        {/* Informations de base */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Informations de base</h4>

          <div>
            <div className="block text-sm font-medium text-foreground mb-2">
              Titre *
            </div>
            <Input
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Nom du shot"
            />
          </div>

          <div>
            <div className="block text-sm font-medium text-foreground mb-2">
              Description
            </div>
            <Textarea
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Description courte du shot"
              rows={3}
            />
          </div>
        </div>

        {/* Images */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <ImageIcon className="w-5 h-5" />
            Images
          </h4>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="block text-sm font-medium text-foreground mb-2">
                Image de début
              </div>
              {(() => {
                const startImageUrl = resolveImageUrl(formData.startImageId);
                return startImageUrl ? (
                  <div className="relative h-32 border-2 border-border rounded-lg overflow-hidden">
                    <img
                      src={startImageUrl}
                      alt="Début"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1 right-1 flex gap-1">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setImagePickerTarget('start');
                          setImagePickerOpen(true);
                        }}
                      >
                        <Upload className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setFormData({ ...formData, startImageId: undefined })}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="secondary"
                    className="w-full h-32 border-2 border-dashed"
                    onClick={() => {
                      setImagePickerTarget('start');
                      setImagePickerOpen(true);
                    }}
                  >
                    <ImageIcon className="w-8 h-8 text-foreground-secondary/30" />
                  </Button>
                );
              })()}
            </div>

            <div>
              <div className="block text-sm font-medium text-foreground mb-2">
                Image de fin
              </div>
              {(() => {
                const endImageUrl = resolveImageUrl(formData.endImageId);
                return endImageUrl ? (
                  <div className="relative h-32 border-2 border-border rounded-lg overflow-hidden">
                    <img
                      src={endImageUrl}
                      alt="Fin"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-1 right-1 flex gap-1">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => {
                          setImagePickerTarget('end');
                          setImagePickerOpen(true);
                        }}
                      >
                        <Upload className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => setFormData({ ...formData, endImageId: undefined })}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ) : (
                  <Button
                    variant="secondary"
                    className="w-full h-32 border-2 border-dashed"
                    onClick={() => {
                      setImagePickerTarget('end');
                      setImagePickerOpen(true);
                    }}
                  >
                    <ImageIcon className="w-8 h-8 text-foreground-secondary/30" />
                  </Button>
                );
              })()}
            </div>
          </div>
        </div>

        {/* Personnages */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <Users className="w-5 h-5" />
            Personnages
          </h4>
          <p className="text-sm text-foreground-secondary">
            Personnages présents dans ce shot (à implémenter)
          </p>
        </div>

        {/* Lieu */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Lieu
          </h4>
          <Input
            value={formData.location || ""}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value as Shot["location"] })
            }
            placeholder="Type de lieu (urban, nature, etc.)"
          />
        </div>

        {/* Type de génération */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Type de média</h4>
          <div className="flex gap-4">
            <div className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={formData.generation?.imageOnly === true}
                onChange={() =>
                  setFormData({
                    ...formData,
                    generation: { imageOnly: true },
                  })
                }
                className="w-4 h-4"
              />
              <span className="text-sm">Image</span>
            </div>
            <div className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                checked={formData.generation?.imageOnly === false}
                onChange={() =>
                  setFormData({
                    ...formData,
                    generation: { imageOnly: false },
                  })
                }
                className="w-4 h-4"
              />
              <span className="text-sm">Vidéo</span>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
        <Button variant="ghost" onClick={onClose}>
          Annuler
        </Button>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          {shot ? "Mettre à jour" : "Créer"}
        </Button>
      </div>

      {/* Image Picker Modal */}
      {imagePickerOpen && imagePickerTarget && (
        <ImagePicker
          value={resolveImageUrl(
            imagePickerTarget === 'start' ? formData.startImageId : formData.endImageId
          )}
          onChange={(_url, itemId) => {
            if (imagePickerTarget === 'start') {
              setFormData({ ...formData, startImageId: itemId });
            } else {
              setFormData({ ...formData, endImageId: itemId });
            }
            setImagePickerOpen(false);
            setImagePickerTarget(null);
          }}
          onClose={() => {
            setImagePickerOpen(false);
            setImagePickerTarget(null);
          }}
        />
      )}
    </ModalContainer>
  );
}
