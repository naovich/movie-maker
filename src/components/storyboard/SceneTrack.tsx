import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Edit,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "../ui";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import type { Scene } from "../../../type/scene";
import type { Shot } from "../../../type/shot";

interface SceneTrackProps {
  scene: Scene;
  onUpdate: (scene: Scene) => void;
  onDelete: () => void;
}

/**
 * SceneTrack - Ligne de timeline horizontale
 *
 * Affiche une scène comme une ligne horizontale avec:
 * - Shots enchaînés horizontalement
 * - Drag & drop pour ajouter des shots
 * - Scroll horizontal infini
 */
export default function SceneTrack({
  scene,
  onUpdate,
  onDelete,
}: SceneTrackProps) {
  const { getShotById, addShot, setSelectedShotId } = useShotLibraryStore();
  const [selectedShotIndex, setSelectedShotIndex] = useState<number | null>(null);

  // Charger les shots à partir des IDs
  const shots = scene.shotIds.map(id => getShotById(id)).filter(Boolean) as Shot[];

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    e.stopPropagation();

    const shotId = e.dataTransfer.getData("shotId");
    if (!shotId) return;

    const shot = getShotById(shotId);
    if (!shot) return;

    const newShotIds = [...scene.shotIds];
    newShotIds.splice(targetIndex, 0, shotId);

    onUpdate({
      ...scene,
      shotIds: newShotIds,
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const removeShot = (index: number) => {
    const newShotIds = scene.shotIds.filter((_, i) => i !== index);
    onUpdate({
      ...scene,
      shotIds: newShotIds,
    });

    if (selectedShotIndex === index) {
      setSelectedShotIndex(null);
    }
  };

  const handleCreateShot = () => {
    // Créer un nouveau shot avec des valeurs par défaut
    const newShot: Shot = {
      id: `shot_${Date.now()}`,
      title: `Shot ${scene.shotIds.length + 1}`,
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
    };

    // Ajouter à la bibliothèque
    addShot(newShot);

    // Ajouter à la fin de la scène
    onUpdate({
      ...scene,
      shotIds: [...scene.shotIds, newShot.id],
    });

    // Ouvrir dans le panneau d'édition
    setSelectedShotId(newShot.id);
  };

  const handleSelectShot = (shot: Shot, index: number) => {
    setSelectedShotIndex(index);
    setSelectedShotId(shot.id);
  };

  return (
    <div>
      {/* Timeline horizontale */}
      {shots.length === 0 ? (
        <div
          onDrop={(e) => handleDrop(e, 0)}
          onDragOver={handleDragOver}
          className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary/50 hover:bg-primary/5 transition-colors"
        >
          <Plus className="w-8 h-8 text-foreground-secondary mx-auto mb-2 opacity-30" />
          <p className="text-sm text-foreground-secondary mb-2">
            Aucun shot dans cette scène
          </p>
          <p className="text-xs text-foreground-secondary mb-3">
            Glissez-déposez des shots depuis la bibliothèque
          </p>
          <Button size="sm" onClick={handleCreateShot}>
            <Plus className="w-4 h-4 mr-2" />
            Créer un shot
          </Button>
        </div>
      ) : (
        <div className="overflow-x-auto overflow-y-hidden bg-background-secondary/20 rounded-lg">
          {/* Timeline track - scroll horizontal */}
          <div
            className="flex items-center gap-1 p-3"
            style={{ minHeight: "160px", minWidth: "100%" }}
          >
            {shots.map((shot, index) => (
              <React.Fragment key={`${shot.id}-${index}`}>
                {/* Zone de drop */}
                <div
                  onDrop={(e) => handleDrop(e, index)}
                  onDragOver={handleDragOver}
                  className="w-1 h-32 flex-shrink-0 border-2 border-dashed border-transparent hover:border-primary hover:w-2 transition-all"
                />

                {/* Clip de shot - style timeline */}
                <div
                  onClick={() => handleSelectShot(shot, index)}
                  className={`
                    group flex-shrink-0 w-36 h-32 rounded overflow-hidden transition-all cursor-pointer relative
                    border-2
                    ${
                      selectedShotIndex === index
                        ? "border-primary shadow-lg shadow-primary/20"
                        : "border-border hover:border-primary/50"
                    }
                  `}
                >
                  {/* Thumbnail */}
                  <div className="h-full bg-gradient-to-br from-background to-background-secondary flex items-center justify-center relative">
                    {shot.startImageUrl ? (
                      <img
                        src={shot.startImageUrl}
                        alt={shot.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-10 h-10 text-foreground-secondary/30" />
                    )}

                    {/* Header overlay */}
                    <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/70 to-transparent px-2 py-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white">
                          {index + 1}
                        </span>
                        <span
                          className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            shot.generation?.imageOnly
                              ? "bg-blue-500 text-white"
                              : "bg-green-500 text-white"
                          }`}
                        >
                          {shot.generation?.imageOnly ? "IMG" : "VID"}
                        </span>
                      </div>
                    </div>

                    {/* Bottom title bar */}
                    <div className="absolute bottom-0 left-0 right-0 bg-black/80 px-2 py-1">
                      <p className="text-[10px] font-medium text-white line-clamp-1">
                        {shot.title}
                      </p>
                    </div>

                    {/* Actions au hover/select */}
                    {selectedShotIndex === index && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm("Retirer ce shot de la scène ?")) {
                              removeShot(index);
                            }
                          }}
                          className="p-2 bg-red-500/90 hover:bg-red-500 rounded-full transition-colors"
                          title="Retirer"
                        >
                          <Trash2 className="w-4 h-4 text-white" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </React.Fragment>
            ))}

            {/* Zone de drop finale */}
            <div
              onDrop={(e) => handleDrop(e, shots.length)}
              onDragOver={handleDragOver}
              className="flex-shrink-0 w-24 h-32 border-2 border-dashed border-border hover:border-primary/50 rounded transition-colors flex flex-col items-center justify-center gap-2 bg-background/30 cursor-pointer"
              onClick={handleCreateShot}
              title="Créer un nouveau shot"
            >
              <Plus className="w-6 h-6 text-foreground-secondary/40" />
              <span className="text-[10px] text-foreground-secondary/60 font-medium">
                Nouveau shot
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
