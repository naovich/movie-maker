import { useState } from "react";
import {
  Image as ImageIcon,
  Video as VideoIcon,
  Search,
  Edit,
  Plus,
} from "lucide-react";
import { Card, Input, Button } from "../ui";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { useProjectStore } from "../../stores/projectStore";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import type { Shot } from "../../../type/shot";

const createEmptyShot = (projectId: string | undefined, count: number): Shot => ({
  id: `shot_${Date.now()}`,
  title: `Shot ${count + 1}`,
  description: "",
  location: "urban",
  projectId,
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
});

/**
 * Panneau de bibliothèque de shots
 *
 * Fonctionnalités:
 * - Affiche tous les shots de la bibliothèque du projet actuel
 * - Permet de créer un nouveau shot
 * - Permet d'éditer un shot existant
 * - Permet le drag & drop vers les scènes
 * - Recherche par titre
 */
export default function ShotLibraryPanel() {
  const { shots, addShot, setSelectedShotId } = useShotLibraryStore();
  const { currentProject } = useProjectStore();
  const { resolveImageUrl } = useMediaUrl();
  const [searchQuery, setSearchQuery] = useState("");
  const [draggedShotId, setDraggedShotId] = useState<string | null>(null);

  // Filtrer les shots par projet actuel
  const projectShots = shots.filter(
    (shot) => shot.projectId === currentProject?.id
  );

  // Filtrer par recherche
  const filteredShots = projectShots.filter((shot) =>
    shot.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDragStart = (e: React.DragEvent, shot: Shot) => {
    // Envoyer l'ID du shot pour référence
    e.dataTransfer.setData("shotId", shot.id);
    e.dataTransfer.effectAllowed = "move";
    setDraggedShotId(shot.id);
  };

  const handleDragEnd = () => {
    setDraggedShotId(null);
  };

  const handleCreateShot = () => {
    // Créer immédiatement le shot dans la bibliothèque
    const newShot = createEmptyShot(currentProject?.id, projectShots.length);
    addShot(newShot);

    // Ouvrir le panneau d'édition avec ce shot
    setSelectedShotId(newShot.id);
  };

  const handleSelectShot = (shot: Shot) => {
    // Ouvrir le shot dans le panneau d'édition
    setSelectedShotId(shot.id);
  };

  return (
    <>
      <Card className="min-h-[200px] max-h-[800px] h-full flex flex-col">
        <div className="pb-2 border-b border-border">
          <div className="flex justify-between items-start mb-3 gap-2">
            <h4 className="font-semibold text-foreground">
              Bibliothèque de shots
            </h4>
            <Button size="sm" onClick={handleCreateShot}>
              <Plus className="w-4 h-4 mr-1" />
              Nouveau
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

        <div className="flex-1 overflow-y-auto space-y-2">
          {filteredShots.length === 0 ? (
            <div className="text-center py-8">
              <ImageIcon className="w-12 h-12 text-foreground-secondary mx-auto mb-2 opacity-30" />
              <p className="text-sm text-foreground-secondary mb-4">
                {searchQuery
                  ? "Aucun shot trouvé"
                  : "Aucun shot dans la bibliothèque"}
              </p>
              {!searchQuery && (
                <Button size="sm" onClick={handleCreateShot}>
                  <Plus className="w-4 h-4 mr-2" />
                  Créer un shot
                </Button>
              )}
            </div>
          ) : (
            filteredShots.map((shot) => (
              <div
                key={shot.id}
                draggable
                onDragStart={(e) => handleDragStart(e, shot)}
                onDragEnd={handleDragEnd}
                onClick={() => handleSelectShot(shot)}
                className={`group relative hover:shadow-md transition-shadow rounded overflow-hidden bg-background border border-border hover:border-primary/50 ${
                  draggedShotId === shot.id ? "cursor-grabbing opacity-50" : "cursor-pointer"
                }`}
              >
                {/* Thumbnail */}
                <div className="h-24 bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center relative">
                  {(() => {
                    const thumbnailUrl = resolveImageUrl(
                      shot.startImageId,
                      shot.startImageUrl
                    );
                    return thumbnailUrl ? (
                      <img
                        src={thumbnailUrl}
                        alt={shot.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="flex items-center justify-center">
                        {shot.generation?.imageOnly ? (
                          <ImageIcon className="w-8 h-8 text-primary/30" />
                        ) : (
                          <VideoIcon className="w-8 h-8 text-primary/30" />
                        )}
                      </div>
                    );
                  })()}

                  {/* Badge type */}
                  <div className="absolute top-2 right-2">
                    {shot.generation?.imageOnly ? (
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
                      handleSelectShot(shot);
                    }}
                    className="absolute top-2 left-2 p-1.5 bg-background/90 backdrop-blur-sm rounded hover:bg-background transition-colors opacity-0 group-hover:opacity-100"
                    title="Éditer le shot"
                  >
                    <Edit className="w-3.5 h-3.5 text-foreground" />
                  </button>
                </div>

                {/* Info */}
                <div className="p-2">
                  <p className="text-xs font-medium text-foreground line-clamp-1">
                    {shot.title}
                  </p>
                  {shot.description && (
                    <p className="text-xs text-foreground-secondary line-clamp-1 mt-0.5">
                      {shot.description}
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
            {filteredShots.length} shot{filteredShots.length > 1 ? "s" : ""}{" "}
            disponible{filteredShots.length > 1 ? "s" : ""}
          </p>
        </div>
      </Card>
    </>
  );
}
