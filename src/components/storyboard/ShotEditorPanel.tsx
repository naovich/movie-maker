import { useEffect, useState } from "react";
import { Save, X, Image as ImageIcon, Film, Maximize2, Minimize2, Upload } from "lucide-react";
import { Button, Input, Textarea, Card } from "../ui";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { useStoryboardStore } from "../../stores/storyboardStore";
import ImagePicker from "../library/ImagePicker";
import VideoPicker from "../library/VideoPicker";
import CharacterSelector from "./CharacterSelector";
import LocationSelector from "./LocationSelector";
import DialogueSection from "../sections/DialogueSection";
import type { Shot, DialogueLine } from "../../../type/shot";
import type { CharacterInScene } from "../../../type/image";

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
  const { characters } = useStoryboardStore();
  const [formData, setFormData] = useState<Partial<Shot> | null>(null);
  const [imagePickerOpen, setImagePickerOpen] = useState(false);
  const [currentImageField, setCurrentImageField] = useState<'start' | 'end' | null>(null);
  const [videoPickerOpen, setVideoPickerOpen] = useState(false);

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
        characterIds: [],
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

  // Auto-save: Sauvegarder automatiquement les changements dans le store
  useEffect(() => {
    if (formData && formData.id && formData.title?.trim()) {
      // Sauvegarder uniquement si le shot a un titre (évite de sauvegarder des shots vides)
      const shotToSave = formData as Shot;

      // Vérifier si le shot existe déjà dans le store
      const existingShot = getShotById(formData.id);

      if (existingShot) {
        // Mise à jour d'un shot existant
        updateShot(shotToSave.id, shotToSave);
      } else if (shotId) {
        // C'est un nouveau shot qui a un shotId, l'ajouter au store
        addShot(shotToSave);
      }
    }
  }, [formData, shotId, getShotById, updateShot, addShot]);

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

  // Dialogue handlers
  const handleAddDialogue = () => {
    if (!formData) return;

    const newDialogue: DialogueLine = {
      id: `dialogue_${Date.now()}`,
      speakerId: "",
      startTime: 0,
      duration: 3,
      text: "",
    };

    setFormData({
      ...formData,
      dialogue: [...(formData.dialogue || []), newDialogue],
    });
  };

  const handleRemoveDialogue = (index: number) => {
    if (!formData) return;

    setFormData({
      ...formData,
      dialogue: (formData.dialogue || []).filter((_, i) => i !== index),
    });
  };

  const handleUpdateDialogue = (index: number, field: keyof DialogueLine, value: any) => {
    if (!formData) return;

    setFormData({
      ...formData,
      dialogue: (formData.dialogue || []).map((d, i) =>
        i === index ? { ...d, [field]: value } : d
      ),
    });
  };

  // Adapter: Convertir characterIds en CharacterInScene[] pour DialogueSection
  const characterInScene: CharacterInScene[] = (formData?.characterIds || [])
    .map((id) => {
      const character = characters.find((c) => c.id === id);
      if (!character) return null;
      return {
        characterId: character.id,
        description: character.name,
      } as CharacterInScene;
    })
    .filter((c) => c !== null) as CharacterInScene[];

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
        <div className="space-y-2">
          {/* Image de début */}
          {formData.startImageUrl ? (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-foreground">
                Image de début
              </label>
              <div className="relative rounded-lg overflow-hidden border border-border">
                <img
                  src={formData.startImageUrl}
                  alt="Début"
                  className="w-full aspect-video object-cover object-top"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setCurrentImageField('start');
                      setImagePickerOpen(true);
                    }}
                  >
                    <Upload className="w-3 h-3 mr-1" />
                    Changer
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setFormData({ ...formData, startImageUrl: undefined })}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setCurrentImageField('start');
                setImagePickerOpen(true);
              }}
              className="w-full justify-start"
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Ajouter une image de début
            </Button>
          )}

          {/* Image de fin */}
          {formData.endImageUrl ? (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-foreground">
                Image de fin
              </label>
              <div className="relative rounded-lg overflow-hidden border border-border">
                <img
                  src={formData.endImageUrl}
                  alt="Fin"
                  className="w-full aspect-video object-cover object-top"
                />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => {
                      setCurrentImageField('end');
                      setImagePickerOpen(true);
                    }}
                  >
                    <Upload className="w-3 h-3 mr-1" />
                    Changer
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setFormData({ ...formData, endImageUrl: undefined })}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setCurrentImageField('end');
                setImagePickerOpen(true);
              }}
              className="w-full justify-start"
            >
              <ImageIcon className="w-4 h-4 mr-2" />
              Ajouter une image de fin
            </Button>
          )}
        </div>

        {/* Vidéo */}
        {formData.generatedVideoUrl ? (
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Film className="w-4 h-4" />
              Vidéo
            </h4>

            <div>
              <label className="block text-xs font-medium text-foreground mb-1.5">
                Vidéo générée ou importée
              </label>
              <div className="relative rounded-lg overflow-hidden border border-border mb-2">
                {formData.generatedVideoUrl.includes('youtube.com/embed/') ? (
                  <iframe
                    src={formData.generatedVideoUrl}
                    className="w-full aspect-video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title="YouTube video"
                  />
                ) : (
                  <video
                    src={formData.generatedVideoUrl}
                    className="w-full aspect-video object-cover object-top"
                    controls
                  />
                )}
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => setVideoPickerOpen(true)}
                  >
                    <Upload className="w-3 h-3 mr-1" />
                    Changer
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setFormData({ ...formData, generatedVideoUrl: undefined })}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setVideoPickerOpen(true)}
            className="w-full justify-start"
          >
            <Film className="w-4 h-4 mr-2" />
            Ajouter une vidéo
          </Button>
        )}

        {/* Personnages */}
        <CharacterSelector
          selectedCharacterIds={formData.characterIds || []}
          onChange={(characterIds) => setFormData({ ...formData, characterIds })}
        />

        {/* Lieu */}
        <LocationSelector
          locationId={formData.locationId}
          onChange={(locationId) => setFormData({ ...formData, locationId })}
        />

   

        {/* Dialogues */}
        <DialogueSection
          dialogues={formData.dialogue || []}
          characters={characterInScene}
          onAddDialogue={handleAddDialogue}
          onRemoveDialogue={handleRemoveDialogue}
          onUpdateDialogue={handleUpdateDialogue}
        />
      </div>

      {/* Footer avec boutons */}
      <div className="p-4 border-t border-border">
        <Button onClick={handleSave} className="w-full">
          <Save className="w-4 h-4 mr-2" />
          {shotId ? "Enregistrer" : "Créer"}
        </Button>
      </div>

      {/* Image Picker Modal */}
      {imagePickerOpen && currentImageField && (
        <ImagePicker
          value={currentImageField === 'start' ? formData.startImageUrl : formData.endImageUrl}
          onChange={(url) => {
            if (currentImageField === 'start') {
              setFormData({ ...formData, startImageUrl: url });
            } else {
              setFormData({ ...formData, endImageUrl: url });
            }
            setImagePickerOpen(false);
            setCurrentImageField(null);
          }}
          onClose={() => {
            setImagePickerOpen(false);
            setCurrentImageField(null);
          }}
        />
      )}

      {/* Video Picker Modal */}
      {videoPickerOpen && (
        <VideoPicker
          value={formData.generatedVideoUrl}
          onChange={(url) => {
            setFormData({ ...formData, generatedVideoUrl: url });
            setVideoPickerOpen(false);
          }}
          onClose={() => setVideoPickerOpen(false)}
        />
      )}
    </Card>
  );
}
