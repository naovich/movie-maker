import { useState, useEffect } from "react";
import { X, Save, Image as ImageIcon, Film, Users, MapPin } from "lucide-react";
import { Button, Input, Textarea, ModalContainer } from "../ui";
import type { Video } from "../../../type/video";

interface SceneEditorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (scene: Video) => void;
  scene?: Video | null;
}

/**
 * Modal d'édition complète d'une scène
 *
 * Affiche:
 * - Infos de base: titre, description
 * - Images: début, fin
 * - Personnages
 * - Lieu
 * - Paramètres caméra, environnement, etc.
 */
export default function SceneEditorModal({
  isOpen,
  onClose,
  onSave,
  scene,
}: SceneEditorModalProps) {
  const [formData, setFormData] = useState<Partial<Video>>({
    id: scene?.id || `scene_${Date.now()}`,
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
      cameraStyle: "cinematic",
      colorGrading: "natural",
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
    if (scene) {
      setFormData(scene);
    } else {
      // Reset pour nouvelle scène
      setFormData({
        id: `scene_${Date.now()}`,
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
          cameraStyle: "cinematic",
          colorGrading: "natural",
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
  }, [scene, isOpen]);

  const handleSave = () => {
    if (!formData.title?.trim()) {
      alert("Le titre est obligatoire");
      return;
    }
    onSave(formData as Video);
    onClose();
  };

  return (
    <ModalContainer isOpen={isOpen} onClose={onClose} size="large">
      <div className="flex items-center justify-between p-6 border-b border-border">
        <h3 className="text-xl font-semibold text-foreground flex items-center gap-2">
          <Film className="w-6 h-6 text-primary" />
          {scene ? "Modifier la scène" : "Nouvelle scène"}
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
            <label className="block text-sm font-medium text-foreground mb-2">
              Titre *
            </label>
            <Input
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Nom de la scène"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Description
            </label>
            <Textarea
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Description courte de la scène"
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
              <label className="block text-sm font-medium text-foreground mb-2">
                Image de début
              </label>
              <div className="h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-background-secondary/30">
                {formData.startImageUrl ? (
                  <img
                    src={formData.startImageUrl}
                    alt="Début"
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-foreground-secondary/30" />
                )}
              </div>
              <Input
                type="text"
                value={formData.startImageUrl || ""}
                onChange={(e) =>
                  setFormData({ ...formData, startImageUrl: e.target.value })
                }
                placeholder="URL de l'image de début"
                className="mt-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Image de fin
              </label>
              <div className="h-32 border-2 border-dashed border-border rounded-lg flex items-center justify-center bg-background-secondary/30">
                {formData.endImageUrl ? (
                  <img
                    src={formData.endImageUrl}
                    alt="Fin"
                    className="w-full h-full object-cover rounded-lg"
                  />
                ) : (
                  <ImageIcon className="w-8 h-8 text-foreground-secondary/30" />
                )}
              </div>
              <Input
                type="text"
                value={formData.endImageUrl || ""}
                onChange={(e) =>
                  setFormData({ ...formData, endImageUrl: e.target.value })
                }
                placeholder="URL de l'image de fin"
                className="mt-2"
              />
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
            Personnages présents dans cette scène (à implémenter)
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
              setFormData({ ...formData, location: e.target.value as any })
            }
            placeholder="Type de lieu (urban, nature, etc.)"
          />
        </div>

        {/* Type de génération */}
        <div className="space-y-4">
          <h4 className="font-semibold text-foreground">Type de média</h4>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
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
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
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
            </label>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
        <Button variant="ghost" onClick={onClose}>
          Annuler
        </Button>
        <Button onClick={handleSave}>
          <Save className="w-4 h-4 mr-2" />
          {scene ? "Mettre à jour" : "Créer"}
        </Button>
      </div>
    </ModalContainer>
  );
}
