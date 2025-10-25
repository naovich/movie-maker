import { useEffect, useState } from "react";
import { Save, X, Image as ImageIcon, Film, Users, MapPin, Maximize2, Minimize2 } from "lucide-react";
import { Button, Input, Textarea, Card } from "../ui";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import type { Shot } from "../../../type/shot";

interface ShotEditorPanelProps {
  shotId: string | null;
  onClose?: () => void;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
}

/**
 * ShotEditorPanel - Panneau permanent d'édition de shot
 *
 * Affiche à droite du storyboard pour éditer le shot sélectionné.
 * Peut être masqué quand aucun shot n'est sélectionné.
 */
export default function ShotEditorPanel({ shotId, onClose, isExpanded, onToggleExpand }: ShotEditorPanelProps) {
  const { getShotById, updateShot, addShot, setSelectedShotId } = useShotLibraryStore();
  const [formData, setFormData] = useState<Partial<Shot> | null>(null);

  // Charger le shot sélectionné
  useEffect(() => {
    if (shotId) {
      const shot = getShotById(shotId);
      if (shot) {
        setFormData(shot);
      }
    } else {
      // Nouveau shot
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
  }, [shotId, getShotById]);

  const handleSave = () => {
    if (!formData || !formData.title?.trim()) {
      alert("Le titre est obligatoire");
      return;
    }

    const shotToSave = formData as Shot;

    if (shotId) {
      // Mise à jour d'un shot existant
      updateShot(shotToSave.id, shotToSave);
    } else {
      // Création d'un nouveau shot
      addShot(shotToSave);
      // Après création, sélectionner le nouveau shot pour continuer l'édition
      setSelectedShotId(shotToSave.id);
    }

    // Note: On ne ferme pas automatiquement le panneau pour permettre de continuer l'édition
  };

  if (!formData) {
    return (
      <Card className="h-full flex items-center justify-center p-8">
        <div className="text-center">
          <Film className="w-12 h-12 text-foreground-secondary mx-auto mb-3 opacity-30" />
          <p className="text-sm text-foreground-secondary">
            Sélectionnez un shot pour l'éditer
          </p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="h-full flex flex-col">
      {/* Header */}
      <div className="border-b border-border">
        {/* Boutons en haut */}
        <div className="flex items-center justify-between pb-2">
          {onToggleExpand && (
            <button
              onClick={onToggleExpand}
              className="p-1.5 hover:bg-background-secondary rounded transition-colors"
              title={isExpanded ? "Réduire le panneau" : "Étendre le panneau (50/50)"}
            >
              {isExpanded ? (
                <Minimize2 className="w-4 h-4 text-foreground" />
              ) : (
                <Maximize2 className="w-4 h-4 text-foreground" />
              )}
            </button>
          )}
          {!onToggleExpand && <div />}
          {onClose && (
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-background-secondary rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Titre en dessous */}
        <div className="px-4 pb-4">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Film className="w-5 h-5 text-primary" />
            {shotId ? "Éditer le shot" : "Nouveau shot"}
          </h3>
        </div>
      </div>

      {/* Formulaire scrollable */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Informations de base */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Informations de base</h4>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Titre *
            </label>
            <Input
              value={formData.title || ""}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Nom du shot"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Description
            </label>
            <Textarea
              value={formData.description || ""}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Description courte du shot"
              rows={2}
            />
          </div>
        </div>

        {/* Images */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <ImageIcon className="w-4 h-4" />
            Images
          </h4>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Image de début
            </label>
            <div className="h-24 border-2 border-dashed border-border rounded flex items-center justify-center bg-background-secondary/30 mb-2">
              {formData.startImageUrl ? (
                <img
                  src={formData.startImageUrl}
                  alt="Début"
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <ImageIcon className="w-6 h-6 text-foreground-secondary/30" />
              )}
            </div>
            <Input
              type="text"
              value={formData.startImageUrl || ""}
              onChange={(e) =>
                setFormData({ ...formData, startImageUrl: e.target.value })
              }
              placeholder="URL de l'image"
              className="text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-foreground mb-1.5">
              Image de fin
            </label>
            <div className="h-24 border-2 border-dashed border-border rounded flex items-center justify-center bg-background-secondary/30 mb-2">
              {formData.endImageUrl ? (
                <img
                  src={formData.endImageUrl}
                  alt="Fin"
                  className="w-full h-full object-cover rounded"
                />
              ) : (
                <ImageIcon className="w-6 h-6 text-foreground-secondary/30" />
              )}
            </div>
            <Input
              type="text"
              value={formData.endImageUrl || ""}
              onChange={(e) =>
                setFormData({ ...formData, endImageUrl: e.target.value })
              }
              placeholder="URL de l'image"
              className="text-xs"
            />
          </div>
        </div>

        {/* Personnages */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <Users className="w-4 h-4" />
            Personnages
          </h4>
          <p className="text-xs text-foreground-secondary">
            Personnages présents dans ce shot (à implémenter)
          </p>
        </div>

        {/* Lieu */}
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <MapPin className="w-4 h-4" />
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
        <div className="space-y-3">
          <h4 className="text-sm font-semibold text-foreground">Type de média</h4>
          <div className="flex gap-3">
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

      {/* Footer avec boutons */}
      <div className="p-4 border-t border-border">
        <Button onClick={handleSave} className="w-full">
          <Save className="w-4 h-4 mr-2" />
          {shotId ? "Enregistrer" : "Créer"}
        </Button>
      </div>
    </Card>
  );
}
