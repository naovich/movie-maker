import React, { useState, useEffect } from "react";
import { Plus, Trash2, Edit2 } from "lucide-react";
import { Card, Button } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useSceneStore } from "../../stores/sceneStore";
import SceneTrack from "./SceneTrack";
import type { Storyboard } from "../../../type/storyboard";
import type { Scene } from "../../../type/scene";

interface StoryboardCanvasProps {
  storyboard: Storyboard;
}

/**
 * StoryboardCanvas - Affichage vertical de scènes
 *
 * Affiche un storyboard comme une collection verticale de scènes.
 * Chaque scène est une ligne horizontale de shots.
 */
export default function StoryboardCanvas({
  storyboard,
}: StoryboardCanvasProps) {
  const { updateStoryboard } = useStoryboardStore();
  const { addScene, updateScene, deleteScene, getSceneById } = useSceneStore();
  const [sceneIds, setSceneIds] = useState<string[]>(storyboard.sceneIds || []);

  // Charger les scènes à partir des IDs
  const scenes = sceneIds.map(id => getSceneById(id)).filter(Boolean) as Scene[];

  // Synchroniser sceneIds quand le storyboard change
  useEffect(() => {
    const newSceneIds = storyboard.sceneIds || [];
    if (JSON.stringify(newSceneIds) !== JSON.stringify(sceneIds)) {
      setSceneIds(newSceneIds);
    }
  }, [storyboard.id, storyboard.sceneIds]);

  // Sauvegarder automatiquement les changements
  useEffect(() => {
    const currentIds = storyboard.sceneIds || [];
    if (JSON.stringify(sceneIds) !== JSON.stringify(currentIds)) {
      updateStoryboard(storyboard.id, { sceneIds });
    }
  }, [sceneIds, storyboard.id, storyboard.sceneIds, updateStoryboard]);

  const handleCreateScene = () => {
    const newScene: Scene = {
      id: `scene_${Date.now()}`,
      title: `Scène ${scenes.length + 1}`,
      description: "",
      shotIds: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    // Ajouter au store de scènes
    addScene(newScene);

    // Ajouter au storyboard
    setSceneIds([...sceneIds, newScene.id]);
  };

  const handleUpdateScene = (scene: Scene) => {
    updateScene(scene.id, {
      ...scene,
      updatedAt: new Date(),
    });
  };

  const handleDeleteScene = (sceneId: string) => {
    // Retirer du storyboard (ne supprime pas du store)
    setSceneIds(sceneIds.filter(id => id !== sceneId));
  };

  const handleEditSceneInfo = (scene: Scene) => {
    const newTitle = prompt("Nouveau titre :", scene.title);
    if (newTitle && newTitle.trim()) {
      updateScene(scene.id, {
        title: newTitle.trim(),
        updatedAt: new Date(),
      });
    }
  };

  const totalShots = scenes.reduce((sum, scene) => sum + scene.shotIds.length, 0);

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
              <span>•</span>
              <span>
                {totalShots} shot{totalShots > 1 ? "s" : ""}
              </span>
              {storyboard.tags && storyboard.tags.length > 0 && (
                <>
                  <span>•</span>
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
                </>
              )}
            </div>
          </div>
        </div>
      </Card>

      {/* Scènes empilées verticalement */}
      <div className="space-y-4">
        {scenes.length === 0 ? (
          <Card className="p-12 text-center">
            <Plus className="w-12 h-12 text-foreground-secondary mx-auto mb-3 opacity-30" />
            <p className="text-foreground-secondary mb-2">
              Aucune scène dans ce storyboard
            </p>
            <p className="text-xs text-foreground-secondary mb-4">
              Créez une scène pour commencer
            </p>
            <Button onClick={handleCreateScene}>
              <Plus className="w-4 h-4 mr-2" />
              Créer une scène
            </Button>
          </Card>
        ) : (
          scenes.map((scene, index) => (
            <Card key={scene.id} className="overflow-hidden">
              {/* En-tête de la scène */}
              <div className="flex items-center justify-between p-4 bg-background-secondary/30 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{scene.title}</h4>
                    {scene.description && (
                      <p className="text-xs text-foreground-secondary mt-0.5">
                        {scene.description}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-foreground-secondary ml-2">
                    ({scene.shotIds.length} shot{scene.shotIds.length > 1 ? "s" : ""})
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEditSceneInfo(scene)}
                  >
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      if (confirm(`Retirer "${scene.title}" du storyboard ?`)) {
                        handleDeleteScene(scene.id);
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Timeline horizontale de la scène */}
              <div className="p-4">
                <SceneTrack
                  scene={scene}
                  onUpdate={handleUpdateScene}
                  onDelete={() => handleDeleteScene(scene.id)}
                />
              </div>
            </Card>
          ))
        )}

        {/* Bouton ajouter scène */}
        {scenes.length > 0 && (
          <Button
            variant="ghost"
            onClick={handleCreateScene}
            className="w-full border-2 border-dashed border-border hover:border-primary/50 hover:bg-primary/5 h-16"
          >
            <Plus className="w-5 h-5 mr-2" />
            Ajouter une scène
          </Button>
        )}
      </div>

      {/* Statistiques */}
      <Card className="p-4">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-primary">{scenes.length}</p>
            <p className="text-xs text-foreground-secondary">Scènes</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{totalShots}</p>
            <p className="text-xs text-foreground-secondary">Shots</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              ~{totalShots * 3}s
            </p>
            <p className="text-xs text-foreground-secondary">Durée estimée</p>
          </div>
        </div>
      </Card>
    </div>
  );
}
