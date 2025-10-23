import { useState } from "react";
import { Image as ImageIcon, Video as VideoIcon, Search } from "lucide-react";
import { Card, Input } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";

export default function StoryboardLibraryPanel() {
  const { storyboards } = useStoryboardStore();
  const [searchQuery, setSearchQuery] = useState("");

  // Collecter toutes les images/vidéos de tous les storyboards
  const allScenes = storyboards.flatMap((sb) =>
    sb.video.map((v) => ({
      ...v,
      storyboardTitle: sb.title,
      storyboardId: sb.id,
    })),
  );

  const filteredScenes = allScenes.filter(
    (scene) =>
      scene.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      scene.storyboardTitle.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleDragStart = (e: React.DragEvent, scene: any) => {
    e.dataTransfer.setData("scene", JSON.stringify(scene));
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <Card className="h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h4 className="font-semibold text-foreground mb-3">
          Bibliothèque de scènes
        </h4>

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
            <p className="text-sm text-foreground-secondary">
              {searchQuery ? "Aucune scène trouvée" : "Aucune scène disponible"}
            </p>
          </div>
        ) : (
          filteredScenes.map((scene, index) => (
            <div
              key={`${scene.id}-${index}`}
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

                {/* Overlay drag hint */}
                <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-xs font-medium text-white bg-primary/80 px-2 py-1 rounded">
                    Glisser-déposer
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-2">
                <p className="text-xs font-medium text-foreground line-clamp-1">
                  {scene.title}
                </p>
                <p className="text-xs text-foreground-secondary line-clamp-1">
                  {scene.storyboardTitle}
                </p>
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
  );
}
