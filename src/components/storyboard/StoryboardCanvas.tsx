import React, { useState, useEffect } from "react";
import {
  Plus,
  PlayCircle,
  Trash2,
  Edit,
  Image as ImageIcon,
} from "lucide-react";
import { Card, Button } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useSceneStore } from "../../stores/sceneStore";
import SceneEditorModal from "./SceneEditorModal";
import type { Storyboard } from "../../../type/storyboard";
import type { Video } from "../../../type/video";

interface StoryboardCanvasProps {
  storyboard: Storyboard;
}

export default function StoryboardCanvas({
  storyboard,
}: StoryboardCanvasProps) {
  const { updateStoryboard } = useStoryboardStore();
  const { addScene: addSceneToLibrary, updateScene, getSceneById, scenes: allScenes } = useSceneStore();
  const [selectedSceneIndex, setSelectedSceneIndex] = useState<number | null>(
    null,
  );
  // Utiliser sceneIds au lieu de video[]
  const [sceneIds, setSceneIds] = useState<string[]>(
    storyboard.sceneIds || storyboard.video?.map(v => v.id) || []
  );
  const [showEditor, setShowEditor] = useState(false);
  const [editingScene, setEditingScene] = useState<Video | null>(null);

  // Charger les scènes à partir des IDs
  const scenes = sceneIds.map(id => getSceneById(id)).filter(Boolean) as Video[];

  // Synchroniser sceneIds quand le storyboard change
  useEffect(() => {
    const newSceneIds = storyboard.sceneIds || storyboard.video?.map(v => v.id) || [];
    if (JSON.stringify(newSceneIds) !== JSON.stringify(sceneIds)) {
      setSceneIds(newSceneIds);
    }
  }, [storyboard.id, storyboard.sceneIds, storyboard.video]);

  // Sauvegarder automatiquement les changements de scènes (uniquement les IDs)
  useEffect(() => {
    const currentIds = storyboard.sceneIds || [];
    if (JSON.stringify(sceneIds) !== JSON.stringify(currentIds)) {
      updateStoryboard(storyboard.id, { sceneIds });
    }
  }, [sceneIds, storyboard.id, storyboard.sceneIds, updateStoryboard]);

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    e.stopPropagation();

    const sceneId = e.dataTransfer.getData("sceneId");
    if (!sceneId) return;

    const scene = getSceneById(sceneId);
    if (!scene) return;

    const newSceneIds = [...sceneIds];
    newSceneIds.splice(targetIndex, 0, sceneId);
    setSceneIds(newSceneIds);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const removeScene = (index: number) => {
    setSceneIds(sceneIds.filter((_, i) => i !== index));
    if (selectedSceneIndex === index) {
      setSelectedSceneIndex(null);
    }
  };

  const handleCreateScene = () => {
    const newScene: Video = {
      id: `scene_${Date.now()}`,
      title: `Scène ${scenes.length + 1}`,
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

    addSceneToLibrary(newScene);
    setSceneIds([...sceneIds, newScene.id]);
  };

  const handleEditScene = (scene: Video) => {
    setEditingScene(scene);
    setShowEditor(true);
  };

  const handleSaveScene = (scene: Video) => {
    // Update in library
    updateScene(scene.id, scene);

    // Pas besoin de mettre à jour sceneIds car on utilise déjà les références
    // Les scènes seront automatiquement mises à jour via getSceneById
  };

  return (
    <div className="space-y-6">
      {/* En-tête du storyboard */}
      <Card className="p-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              {storyboard.title}
            </h3>
            {storyboard.description && (
              <p className="text-sm text-foreground-secondary mt-1">
                {storyboard.description}
              </p>
            )}
            <div className="flex items-center gap-4 mt-3 text-xs text-foreground-secondary">
              <span>
                {scenes.length} scène{scenes.length > 1 ? "s" : ""}
              </span>
              {storyboard.tags && storyboard.tags.length > 0 && (
                <div className="flex gap-1">
                  {storyboard.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-primary/10 text-primary rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Canvas - Timeline horizontale infinie style logiciel de montage */}
      <div className="bg-background-secondary/30 rounded-lg overflow-hidden">
        {/* Header toolbar */}
        <div className="flex items-center justify-between gap-4 p-3 border-b border-border bg-background/50">
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-foreground uppercase tracking-wide">
              Timeline
            </span>
            <span className="text-xs text-foreground-secondary">
              {scenes.length} clip{scenes.length > 1 ? "s" : ""}
            </span>
          </div>
          <Button size="sm" onClick={handleCreateScene}>
            <Plus className="w-4 h-4 mr-1" />
            Ajouter
          </Button>
        </div>

        {scenes.length === 0 ? (
          <div
            onDrop={(e) => handleDrop(e, 0)}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-border rounded-lg p-12 m-6 text-center hover:border-primary/50 hover:bg-primary/5 transition-colors"
          >
            <Plus className="w-12 h-12 text-foreground-secondary mx-auto mb-3 opacity-30" />
            <p className="text-foreground-secondary mb-2">
              Timeline vide
            </p>
            <p className="text-xs text-foreground-secondary mb-4">
              Glissez-déposez des scènes depuis la bibliothèque
            </p>
            <Button onClick={handleCreateScene}>
              <Plus className="w-4 h-4 mr-2" />
              Créer une scène
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto overflow-y-hidden bg-background-secondary/20">
            {/* Timeline track - scroll horizontal infini */}
            <div
              className="flex items-center gap-1 p-3"
              style={{ minHeight: "160px", minWidth: "100%" }}
            >
              {scenes.map((scene, index) => (
                <React.Fragment key={`${scene.id}-${index}`}>
                  {/* Zone de drop */}
                  <div
                    onDrop={(e) => handleDrop(e, index)}
                    onDragOver={handleDragOver}
                    className="w-1 h-32 flex-shrink-0 border-2 border-dashed border-transparent hover:border-primary hover:w-2 transition-all"
                  />

                  {/* Clip de scène - style timeline professionnel */}
                  <div
                    onClick={() => setSelectedSceneIndex(index)}
                    className={`
                      group flex-shrink-0 w-36 h-32 rounded overflow-hidden transition-all cursor-pointer relative
                      border-2
                      ${
                        selectedSceneIndex === index
                          ? "border-primary shadow-lg shadow-primary/20"
                          : "border-border hover:border-primary/50"
                      }
                    `}
                  >
                    {/* Thumbnail */}
                    <div className="h-full bg-gradient-to-br from-background to-background-secondary flex items-center justify-center relative">
                      {scene.startImageUrl ? (
                        <img
                          src={scene.startImageUrl}
                          alt={scene.title}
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
                              scene.generation?.imageOnly
                                ? "bg-blue-500 text-white"
                                : "bg-green-500 text-white"
                            }`}
                          >
                            {scene.generation?.imageOnly ? "IMG" : "VID"}
                          </span>
                        </div>
                      </div>

                      {/* Bottom title bar */}
                      <div className="absolute bottom-0 left-0 right-0 bg-black/80 px-2 py-1">
                        <p className="text-[10px] font-medium text-white line-clamp-1">
                          {scene.title}
                        </p>
                      </div>

                      {/* Actions au hover/select */}
                      {selectedSceneIndex === index && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              handleEditScene(scene);
                            }}
                            className="p-2 bg-white/90 hover:bg-white rounded-full transition-colors"
                            title="Éditer"
                          >
                            <Edit className="w-4 h-4 text-background" />
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (confirm("Retirer cette scène du storyboard ?")) {
                                removeScene(index);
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

              {/* Zone de drop finale - toujours visible pour continuer la timeline */}
              <div
                onDrop={(e) => handleDrop(e, scenes.length)}
                onDragOver={handleDragOver}
                className="flex-shrink-0 w-24 h-32 border-2 border-dashed border-border hover:border-primary/50 rounded transition-colors flex flex-col items-center justify-center gap-2 bg-background/30"
              >
                <Plus className="w-6 h-6 text-foreground-secondary/40" />
                <span className="text-[10px] text-foreground-secondary/60 font-medium">
                  Glisser ici
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Statistiques */}
      <Card className="p-4">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary">{scenes.length}</p>
            <p className="text-xs text-foreground-secondary">Scènes</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {scenes.filter((s) => s.generation?.imageOnly).length}
            </p>
            <p className="text-xs text-foreground-secondary">Images</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {scenes.filter((s) => !s.generation?.imageOnly).length}
            </p>
            <p className="text-xs text-foreground-secondary">Vidéos</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              ~{scenes.length * 3}s
            </p>
            <p className="text-xs text-foreground-secondary">Durée estimée</p>
          </div>
        </div>
      </Card>

      {/* Modal d'édition */}
      <SceneEditorModal
        isOpen={showEditor}
        onClose={() => {
          setShowEditor(false);
          setEditingScene(null);
        }}
        onSave={handleSaveScene}
        scene={editingScene}
      />
    </div>
  );
}
