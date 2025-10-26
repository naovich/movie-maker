import React, { useState } from "react";
import {
  Plus,
  Trash2,
  Image as ImageIcon,
  ChevronDown,
  ChevronUp,
  Film,
  Clock,
  X,
  Upload,
} from "lucide-react";
import { Button, Textarea } from "../ui";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { useProjectStore } from "../../stores/projectStore";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import VideoPicker from "../library/VideoPicker";
import type { Scene } from "../../../type/scene";
import type { Shot } from "../../../type/shot";

interface SceneTrackProps {
  scene: Scene;
  onUpdate: (scene: Scene) => void;
  onDelete: () => void;
}

export default function SceneTrack({
  scene,
  onUpdate,
}: Readonly<SceneTrackProps>) {
  const { getShotById, addShot, setSelectedShotId } = useShotLibraryStore();
  const { currentProject } = useProjectStore();
  const { resolveImageUrl } = useMediaUrl();
  const [selectedShotIndex, setSelectedShotIndex] = useState<number | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const [videoPickerOpen, setVideoPickerOpen] = useState(false);
  const [draggedShotIndex, setDraggedShotIndex] = useState<number | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);

  // Charger les shots à partir des IDs
  const shots = scene.shotIds.map(id => getShotById(id)).filter(Boolean) as Shot[];

  // Calculer la durée totale de la scène (somme des durées des shots)
  const totalDuration = shots.reduce((total, shot) => {
    return total + (shot?.generation?.duration || 3); // 3s par défaut si pas de durée
  }, 0);

  // Début du drag d'un shot de la scène
  const handleShotDragStart = (e: React.DragEvent, index: number) => {
    setDraggedShotIndex(index);
    e.dataTransfer.setData("sceneShotIndex", index.toString());
    e.dataTransfer.setData("sceneId", scene.id);
    e.dataTransfer.effectAllowed = "move";
  };

  // Fin du drag
  const handleShotDragEnd = () => {
    setDraggedShotIndex(null);
    setDropTargetIndex(null);
  };

  // Survol d'une zone de drop
  const handleShotDragEnter = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setDropTargetIndex(index);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    e.stopPropagation();

    const sceneShotIndex = e.dataTransfer.getData("sceneShotIndex");
    const draggedSceneId = e.dataTransfer.getData("sceneId");
    const shotId = e.dataTransfer.getData("shotId");

    // Cas 1 : Réorganisation interne (shot déplacé dans la même scène)
    if (sceneShotIndex && draggedSceneId === scene.id) {
      const fromIndex = Number.parseInt(sceneShotIndex, 10);
      if (fromIndex === targetIndex) return; // Même position

      const newShotIds = [...scene.shotIds];
      const [movedShotId] = newShotIds.splice(fromIndex, 1);

      // Ajuster l'index cible si on déplace vers la droite
      const adjustedTargetIndex = fromIndex < targetIndex ? targetIndex - 1 : targetIndex;
      newShotIds.splice(adjustedTargetIndex, 0, movedShotId);

      onUpdate({
        ...scene,
        shotIds: newShotIds,
      });
    }
    // Cas 2 : Ajout depuis la bibliothèque
    else if (shotId) {
      const shot = getShotById(shotId);
      if (!shot) return;

      const newShotIds = [...scene.shotIds];
      newShotIds.splice(targetIndex, 0, shotId);

      onUpdate({
        ...scene,
        shotIds: newShotIds,
      });
    }

    setDraggedShotIndex(null);
    setDropTargetIndex(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    e.dataTransfer.dropEffect = "move";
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
      projectId: currentProject?.id,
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
    <div className="space-y-2">
      {/* Header de la scène - Cliquable pour déployer */}
      <button
        type="button"
        className="w-full text-left flex items-center gap-2 p-2 bg-background-secondary/30 rounded-lg hover:bg-background-secondary/50 cursor-pointer transition-colors border-0"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span className="p-1">
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
        </span>
        <div className="flex-1 flex items-center gap-3">
          <span className="text-sm font-medium">{scene.title}</span>
          <div className="flex items-center gap-2 text-xs text-foreground-secondary">
            <span className="flex items-center gap-1">
              <ImageIcon className="w-3 h-3" />
              {shots.length} shot{shots.length > 1 ? 's' : ''}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {totalDuration.toFixed(1)}s
            </span>
          </div>
        </div>
      </button>

      {/* Section déployable avec description et vidéo */}
      {isExpanded && (
        <div className="p-4 bg-background-secondary/20 rounded-lg space-y-3 border border-border">
          {/* Description */}
          <div className="space-y-2">
            <div className="block text-sm font-medium text-foreground">
              Description
            </div>
            <Textarea
              value={scene.description || ""}
              onChange={(e) =>
                onUpdate({ ...scene, description: e.target.value })
              }
              placeholder="Description de la scène..."
              className="min-h-[60px]"
            />
          </div>

          {/* Informations */}
          <div className="p-3 bg-background rounded-lg space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground-secondary">Nombre de shots:</span>
              <span className="font-medium">{shots.length}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-foreground-secondary">Durée totale:</span>
              <span className="font-medium">{totalDuration.toFixed(1)}s</span>
            </div>
          </div>

          {/* Vidéo finale */}
          {(() => {
            const videoUrl = resolveImageUrl(scene.generatedVideoId);
            return videoUrl ? (
              <div className="space-y-2">
                <div className="block text-sm font-medium text-foreground">
                  Vidéo finale de la scène
                </div>
                <div className="relative rounded-lg overflow-hidden border border-border">
                  {videoUrl.includes('youtube.com/embed/') || videoUrl.includes('drive.google.com/file/d/') ? (
                    <iframe
                      src={videoUrl}
                      className="w-full aspect-video"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title="Video"
                    />
                  ) : (
                    <video
                      src={videoUrl}
                      className="w-full aspect-video object-cover object-top"
                      controls
                    >
                      <track kind="captions" />
                    </video>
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
                      onClick={() =>
                        onUpdate({
                          ...scene,
                          generatedVideoId: undefined,
                        })
                      }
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
                onClick={() => setVideoPickerOpen(true)}
                className="w-full justify-start"
              >
                <Film className="w-4 h-4 mr-2" />
                Ajouter une vidéo finale
              </Button>
            );
          })()}
        </div>
      )}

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
                  onDragEnter={(e) => handleShotDragEnter(e, index)}
                  className={(() => {
                    const baseClasses = "h-32 flex-shrink-0 border-2 border-dashed transition-all";
                    if (dropTargetIndex === index) {
                      return `${baseClasses} border-primary w-8 bg-primary/10`;
                    }
                    if (draggedShotIndex !== null) {
                      return `${baseClasses} border-transparent w-4`;
                    }
                    return `${baseClasses} border-transparent w-1`;
                  })()}
                />

                {/* Clip de shot - style timeline */}
                <button
                  type="button"
                  draggable
                  onDragStart={(e) => handleShotDragStart(e, index)}
                  onDragEnd={handleShotDragEnd}
                  onClick={() => handleSelectShot(shot, index)}
                  className={`
                    group flex-shrink-0 w-36 h-32 rounded overflow-hidden transition-all relative
                    border-2 p-0 bg-transparent
                    ${
                      draggedShotIndex === index
                        ? "opacity-50 scale-95 cursor-grabbing"
                        : "cursor-pointer"
                    }
                    ${
                      selectedShotIndex === index
                        ? "border-primary shadow-lg shadow-primary/20"
                        : "border-border hover:border-primary/50"
                    }
                  `}
                >
                  {/* Thumbnail */}
                  <div className="h-full bg-gradient-to-br from-background to-background-secondary flex items-center justify-center relative">
                    {(() => {
                      const thumbnailUrl = resolveImageUrl(shot.startImageId);
                      return thumbnailUrl ? (
                        <img
                          src={thumbnailUrl}
                          alt={shot.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-10 h-10 text-foreground-secondary/30" />
                      );
                    })()}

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
                          type="button"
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
                </button>
              </React.Fragment>
            ))}

            {/* Zone de drop finale */}
            <button
              type="button"
              onDrop={(e) => handleDrop(e, shots.length)}
              onDragOver={handleDragOver}
              className="flex-shrink-0 w-24 h-32 border-2 border-dashed border-border hover:border-primary/50 rounded transition-colors flex flex-col items-center justify-center gap-2 bg-background/30 cursor-pointer p-0"
              onClick={handleCreateShot}
              title="Créer un nouveau shot"
            >
              <Plus className="w-6 h-6 text-foreground-secondary/40" />
              <span className="text-[10px] text-foreground-secondary/60 font-medium">
                Nouveau shot
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Video Picker Modal */}
      {videoPickerOpen && (
        <VideoPicker
          value={resolveImageUrl(scene.generatedVideoId)}
          onChange={(_url, itemId) => {
            onUpdate({
              ...scene,
              generatedVideoId: itemId,
            });
            setVideoPickerOpen(false);
          }}
          onClose={() => setVideoPickerOpen(false)}
        />
      )}
    </div>
  );
}
