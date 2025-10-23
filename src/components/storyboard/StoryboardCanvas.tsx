import { useState } from "react";
import {
  Plus,
  PlayCircle,
  Trash2,
  MoveHorizontal,
  Image as ImageIcon,
} from "lucide-react";
import { Card, Button } from "../ui";
import type { Storyboard } from "../../../type/storyboard";
import type { Video } from "../../../type/video";

interface StoryboardCanvasProps {
  storyboard: Storyboard;
}

export default function StoryboardCanvas({
  storyboard,
}: StoryboardCanvasProps) {
  const [selectedSceneIndex, setSelectedSceneIndex] = useState<number | null>(
    null,
  );
  const [scenes, setScenes] = useState<Video[]>(storyboard.video);

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    e.stopPropagation();

    const sceneData = e.dataTransfer.getData("scene");
    if (!sceneData) return;

    try {
      const scene = JSON.parse(sceneData);
      const newScenes = [...scenes];
      newScenes.splice(targetIndex, 0, scene);
      setScenes(newScenes);
    } catch (error) {
      console.error("Error parsing scene data:", error);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const removeScene = (index: number) => {
    setScenes(scenes.filter((_, i) => i !== index));
    if (selectedSceneIndex === index) {
      setSelectedSceneIndex(null);
    }
  };

  const moveScene = (fromIndex: number, toIndex: number) => {
    const newScenes = [...scenes];
    const [movedScene] = newScenes.splice(fromIndex, 1);
    newScenes.splice(toIndex, 0, movedScene);
    setScenes(newScenes);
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

      {/* Canvas - Timeline horizontale */}
      <div className="bg-background-secondary/30 rounded-lg p-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="h-1 flex-1 bg-primary/20 rounded"></div>
          <span className="text-xs font-medium text-foreground-secondary">
            Timeline
          </span>
          <div className="h-1 flex-1 bg-primary/20 rounded"></div>
        </div>

        {scenes.length === 0 ? (
          <div
            onDrop={(e) => handleDrop(e, 0)}
            onDragOver={handleDragOver}
            className="border-2 border-dashed border-border rounded-lg p-12 text-center hover:border-primary/50 hover:bg-primary/5 transition-colors"
          >
            <Plus className="w-12 h-12 text-foreground-secondary mx-auto mb-3 opacity-30" />
            <p className="text-foreground-secondary">
              Glissez-déposez des scènes depuis la bibliothèque
            </p>
            <p className="text-xs text-foreground-secondary mt-1">
              ou utilisez le bouton + pour ajouter une scène
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Scènes avec espaces pour transitions */}
            <div className="flex items-start gap-4 flex-wrap">
              {scenes.map((scene, index) => (
                <div
                  key={`${scene.id}-${index}`}
                  className="flex items-center gap-2"
                >
                  {/* Zone de drop avant la scène */}
                  <div
                    onDrop={(e) => handleDrop(e, index)}
                    onDragOver={handleDragOver}
                    className="w-8 h-full flex-shrink-0 border-2 border-dashed border-transparent hover:border-primary/50 rounded transition-colors flex items-center justify-center"
                  >
                    <Plus className="w-4 h-4 text-foreground-secondary/30" />
                  </div>

                  {/* Carte de scène */}
                  <div
                    onClick={() => setSelectedSceneIndex(index)}
                    className={`
                      w-48 rounded-lg overflow-hidden transition-all cursor-pointer
                      ${
                        selectedSceneIndex === index
                          ? "ring-2 ring-primary shadow-lg scale-105"
                          : "shadow hover:shadow-md"
                      }
                    `}
                  >
                    {/* Numéro de scène */}
                    <div className="bg-primary/10 px-2 py-1 text-xs font-medium text-primary text-center">
                      Scène {index + 1}
                    </div>

                    {/* Thumbnail */}
                    <div className="h-32 bg-gradient-to-br from-background-secondary to-background flex items-center justify-center relative">
                      {scene.startImageUrl ? (
                        <img
                          src={scene.startImageUrl}
                          alt={scene.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <ImageIcon className="w-12 h-12 text-foreground-secondary/30" />
                      )}

                      {/* Badge type */}
                      <div className="absolute top-2 right-2">
                        {scene.generation?.imageOnly ? (
                          <span className="px-2 py-0.5 bg-background/90 backdrop-blur-sm rounded text-xs font-medium text-foreground">
                            Image
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 bg-primary/90 backdrop-blur-sm rounded text-xs font-medium text-white">
                            Vidéo
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="bg-background p-2">
                      <p className="text-xs font-medium text-foreground line-clamp-1">
                        {scene.title}
                      </p>
                      {scene.description && (
                        <p className="text-xs text-foreground-secondary line-clamp-1 mt-0.5">
                          {scene.description}
                        </p>
                      )}
                    </div>

                    {/* Actions */}
                    {selectedSceneIndex === index && (
                      <div className="bg-background border-t border-border p-2 flex gap-1">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (index > 0) moveScene(index, index - 1);
                          }}
                          disabled={index === 0}
                          className="flex-1 p-1 hover:bg-background-secondary rounded disabled:opacity-30 disabled:cursor-not-allowed"
                          title="Déplacer à gauche"
                        >
                          <MoveHorizontal className="w-4 h-4 text-foreground mx-auto rotate-180" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            alert("Prévisualisation mockée pour Phase 0");
                          }}
                          className="flex-1 p-1 hover:bg-background-secondary rounded"
                          title="Prévisualiser"
                        >
                          <PlayCircle className="w-4 h-4 text-foreground mx-auto" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (index < scenes.length - 1)
                              moveScene(index, index + 1);
                          }}
                          disabled={index === scenes.length - 1}
                          className="flex-1 p-1 hover:bg-background-secondary rounded disabled:opacity-30 disabled:cursor-not-allowed"
                          title="Déplacer à droite"
                        >
                          <MoveHorizontal className="w-4 h-4 text-foreground mx-auto" />
                        </button>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm("Supprimer cette scène ?")) {
                              removeScene(index);
                            }
                          }}
                          className="flex-1 p-1 hover:bg-background-secondary rounded"
                          title="Supprimer"
                        >
                          <Trash2 className="w-4 h-4 text-error mx-auto" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Indicateur de transition entre scènes */}
                  {index < scenes.length - 1 && (
                    <div className="flex flex-col items-center gap-1">
                      <div className="w-12 h-0.5 bg-primary/30"></div>
                      <button className="px-2 py-1 text-xs bg-background hover:bg-background-secondary border border-border rounded transition-colors">
                        + Vidéo
                      </button>
                      <div className="w-12 h-0.5 bg-primary/30"></div>
                    </div>
                  )}
                </div>
              ))}

              {/* Zone de drop à la fin */}
              <div
                onDrop={(e) => handleDrop(e, scenes.length)}
                onDragOver={handleDragOver}
                className="w-32 h-48 flex-shrink-0 border-2 border-dashed border-border hover:border-primary/50 rounded transition-colors flex items-center justify-center"
              >
                <Plus className="w-8 h-8 text-foreground-secondary/30" />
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
    </div>
  );
}
