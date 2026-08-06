import { useState, useEffect } from "react";
import { MapPin, Plus, Search } from "lucide-react";
import { Button, Input } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useProjectStore } from "../../stores/projectStore";
import { mockLocations } from "../../mocks/locations";
import LocationCard from "./LocationCard";
import LocationEditorPanel from "./LocationEditorPanel";

export default function LocationsTab() {
  const locations = useStoryboardStore((state) => state.locations);
  const addLocation = useStoryboardStore((state) => state.addLocation);
  const currentProject = useProjectStore((state) => state.currentProject);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(true);

  // Filtrer les lieux par projet actuel
  const projectLocations = locations.filter(
    (loc) => loc.projectId === currentProject?.id
  );

  // Initialiser avec les données mockées si activées
  useEffect(() => {
    if (locations.length === 0 && mockLocations.length > 0) {
      for (const loc of mockLocations) {
        addLocation(loc);
      }
    }
  }, [addLocation, locations.length]);

  // Filtrage par recherche
  const filteredLocations = projectLocations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.tags?.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
  );

  const handleCreateNew = () => {
    setSelectedLocationId("new");
    setShowEditor(true);
  };

  const handleSelectLocation = (id: string) => {
    setSelectedLocationId(id);
    setShowEditor(true);
  };

  const handleCloseEditor = () => {
    setSelectedLocationId(null);
    setShowEditor(false);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
        <div>
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <MapPin className="w-6 h-6 text-sky-500" />
            Lieux
          </h3>
          <p className="text-sm text-foreground-secondary mt-1">
            Gérez la bibliothèque de lieux pour vos storyboards
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowEditor(!showEditor)}
            className={showEditor ? "bg-primary/10 text-primary" : ""}
          >
            <MapPin className="w-4 h-4 mr-2" />
            Éditeur
          </Button>
          <Button size="sm" onClick={handleCreateNew}>
            <Plus className="w-4 h-4" />
            Nouveau Lieu
          </Button>
        </div>
      </div>

      {/* Zone principale */}
      <div className="flex-1 flex gap-4 overflow-hidden min-h-0">
        {/* Panneau gauche - Liste des lieux */}
        <div className={`h-full transition-all ${showEditor ? 'w-80 flex-shrink-0' : 'flex-1'}`}>
          <div className="h-full flex flex-col bg-background-secondary rounded-lg border border-border">
            {/* Barre de recherche */}
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un lieu..."
                  className="pl-10"
                />
              </div>
              <div className="text-sm text-foreground-secondary mt-2">
                {filteredLocations.length} lieu{filteredLocations.length > 1 ? "x" : ""}
                {searchQuery && " trouvé(s)"}
              </div>
            </div>

            {/* Liste */}
            <div className="flex-1 overflow-y-auto p-4">
              {filteredLocations.length === 0 ? (
                <div className="text-center py-12">
                  <MapPin className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
                  <h4 className="text-lg font-semibold mb-2">
                    {searchQuery ? "Aucun lieu trouvé" : "Aucun lieu"}
                  </h4>
                  <p className="text-foreground-secondary mb-6">
                    {searchQuery
                      ? "Essayez une autre recherche"
                      : "Créez votre premier lieu pour commencer"}
                  </p>
                  {!searchQuery && (
                    <Button onClick={handleCreateNew}>
                      <Plus className="w-4 h-4" />
                      Créer un lieu
                    </Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {filteredLocations.map((location) => (
                    <button
                      key={location.id}
                      type="button"
                      onClick={() => handleSelectLocation(location.id)}
                      className={`w-full text-left border-0 p-0 m-0 bg-transparent cursor-pointer transition-all ${
                        selectedLocationId === location.id
                          ? "ring-2 ring-primary"
                          : ""
                      }`}
                    >
                      <LocationCard location={location} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Panneau droit - Éditeur de lieu */}
        {showEditor && (
          <div className="h-full flex-1 transition-all">
            <LocationEditorPanel
              locationId={selectedLocationId}
              onClose={handleCloseEditor}
            />
          </div>
        )}
      </div>
    </div>
  );
}
