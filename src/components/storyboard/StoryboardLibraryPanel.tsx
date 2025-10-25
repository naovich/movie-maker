import { useState } from "react";
import {
  Image as ImageIcon,
  Video as VideoIcon,
  Search,
  Plus,
  Edit,
} from "lucide-react";
import { Card, Input, Button } from "../ui";
import { useSceneStore } from "../../stores/sceneStore";
import SceneEditorModal from "./SceneEditorModal";
import type { Video } from "../../../type/video";

/**
 * Panneau de bibliothèque de scènes
 *
 * Fonctionnalités:
 * - Affiche toutes les scènes de la bibliothèque
 * - Permet de créer une nouvelle scène
 * - Permet d'éditer une scène existante
 * - Permet le drag & drop vers le storyboard
 * - Recherche par titre
 */
export default function StoryboardLibraryPanel() {
  const { scenes, addScene, updateScene } = useSceneStore();
  const [searchQuery, setSearchQuery] = useState("");
  const [showEditor, setShowEditor] = useState(false);
  const [editingScene, setEditingScene] = useState<Video | null>(null);

  const filteredScenes = scenes.filter((scene) =>
    scene.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleDragStart = (e: React.DragEvent, scene: Video) => {
    // Envoyer l'ID de la scène pour référence
    e.dataTransfer.setData("sceneId", scene.id);
    e.dataTransfer.effectAllowed = "copy";
  };

  const handleCreateScene = () => {
    setEditingScene(null);
    setShowEditor(true);
  };

  const handleEditScene = (scene: Video) => {
    setEditingScene(scene);
    setShowEditor(true);
  };

  const handleSaveScene = (scene: Video) => {
    if (editingScene) {
      // Mise à jour
      updateScene(scene.id, scene);
    } else {
      // Création
      addScene(scene);
    }
  };

  return (
    <>
      <Card className="h-full flex flex-col">
        <div className="p-4 border-b border-border">
          <div className="flex justify-between mb-3 gap-2 flex-col">
            <h4 className="font-semibold text-foreground">
              Bibliothèque de scènes
            </h4>
            <Button size="sm" onClick={handleCreateScene}>
              <Plus className="w-4 h-4 mr-1" />
              Nouvelle
            </Button>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher..."
              className="pl-10"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filteredScenes.length === 0 ? (
            <div className="text-center py-8">
              <ImageIcon className="w-12 h-12 text-foreground-secondary mx-auto mb-2 opacity-30" />
              <p className="text-sm text-foreground-secondary mb-4">
                {searchQuery
                  ? "Aucune scène trouvée"
                  : "Aucune scène dans la bibliothèque"}
              </p>
              {!searchQuery && (
                <Button size="sm" onClick={handleCreateScene}>
                  <Plus className="w-4 h-4 mr-2" />
                  Créer une scène
                </Button>
              )}
            </div>
          ) : (
            filteredScenes.map((scene) => (
              <div
                key={scene.id}
                draggable
                onDragStart={(e) => handleDragStart(e, scene)}
                className="group relative cursor-move hover:shadow-md transition-shadow rounded overflow-hidden bg-background border border-border"
              >
                {/* Thumbnail */}
                <div className="h-24 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center relative">
                  {scene.startImageUrl ? (
                    <img
                      src={scene.startImageUrl}
                      alt={scene.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center">
                      {scene.generation?.imageOnly ? (
                        <ImageIcon className="w-8 h-8 text-primary/30" />
                      ) : (
                        <VideoIcon className="w-8 h-8 text-primary/30" />
                      )}
                    </div>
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

                  {/* Bouton éditer */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleEditScene(scene);
                    }}
                    className="absolute top-2 left-2 p-1.5 bg-background/90 backdrop-blur-sm rounded hover:bg-background transition-colors opacity-0 group-hover:opacity-100"
                    title="Éditer la scène"
                  >
                    <Edit className="w-3.5 h-3.5 text-foreground" />
                  </button>

                  {/* Overlay drag hint */}
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                    <span className="text-xs font-medium text-white bg-primary/80 px-2 py-1 rounded">
                      Glisser vers le storyboard
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-2">
                  <p className="text-xs font-medium text-foreground line-clamp-1">
                    {scene.title}
                  </p>
                  {scene.description && (
                    <p className="text-xs text-foreground-secondary line-clamp-1 mt-0.5">
                      {scene.description}
                    </p>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Compteur */}
        <div className="p-3 border-t border-border bg-background-secondary/30">
          <p className="text-xs text-foreground-secondary text-center">
            {filteredScenes.length} scène{filteredScenes.length > 1 ? "s" : ""}{" "}
            disponible{filteredScenes.length > 1 ? "s" : ""}
          </p>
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
    </>
  );
}
