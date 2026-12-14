import { Plus, Trash2 } from "lucide-react";
import { Card, Button } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useSceneStore } from "../../stores/sceneStore";
import SceneTrack from "./SceneTrack";
import SequencePanel from "./SequencePanel";
import type { Storyboard } from "../../../type/storyboard";
import type { Scene } from "../../../type/scene";
import { useConfirmDialog } from "../../hooks/useConfirmDialog";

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
}: Readonly<StoryboardCanvasProps>) {
  const updateStoryboard = useStoryboardStore((state) => state.updateStoryboard);
  const addScene = useSceneStore((state) => state.addScene);
  const updateScene = useSceneStore((state) => state.updateScene);
  const allScenes = useSceneStore((state) => state.scenes);
  const { requestConfirmation, confirmationDialog } = useConfirmDialog();

  // Utiliser directement les sceneIds du storyboard
  const sceneIds = storyboard.sceneIds || [];
  const scenes = sceneIds.flatMap((id) => allScenes.find((scene) => scene.id === id) ?? []);

  const handleCreateScene = () => {
    const newScene: Scene = {
      id: `scene_${Date.now()}`,
      title: `Scène ${scenes.length + 1}`,
      description: "",
      shotIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // Ajouter au store de scènes
    addScene(newScene);

    // Ajouter au storyboard
    updateStoryboard(storyboard.id, {
      sceneIds: [...sceneIds, newScene.id],
    });
  };

  const handleUpdateScene = (scene: Scene) => {
    updateScene(scene.id, {
      ...scene,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleDeleteScene = (sceneId: string) => {
    // Retirer du storyboard (ne supprime pas du store)
    updateStoryboard(storyboard.id, {
      sceneIds: sceneIds.filter(id => id !== sceneId),
    });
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

      <SequencePanel key={storyboard.id} storyboard={storyboard} scenes={scenes} />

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
              <div className="flex items-center justify-between px-4 py-2 bg-background-secondary/30 border-b border-border">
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
                    aria-label={`Retirer la scène ${scene.title}`}
                    onClick={() => {
                      requestConfirmation(
                        {
                          title: "Retirer la scène",
                          description: `Retirer « ${scene.title} » de ce storyboard ? La scène restera disponible dans la bibliothèque.`,
                        },
                        () => handleDeleteScene(scene.id),
                      );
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
      {confirmationDialog}
    </div>
  );
}
