import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Plus, Search } from "lucide-react";
import { Button, Input, Card } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { mockLocations } from "../../mocks/locations";
import LocationCard from "./LocationCard";

export default function LocationsTab() {
  const navigate = useNavigate();
  const { locations, addLocation } = useStoryboardStore();
  const [searchQuery, setSearchQuery] = useState("");

  // Initialiser avec les données mockées si activées
  useEffect(() => {
    if (locations.length === 0 && mockLocations.length > 0) {
      mockLocations.forEach((loc) => addLocation(loc));
    }
  }, []);

  // Filtrage
  const filteredLocations = locations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.tags?.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
  );

  // Stats par type
  const locationsByType = filteredLocations.reduce(
    (acc, loc) => {
      acc[loc.type] = (acc[loc.type] || 0) + 1;
      return acc;
    },
    {} as Record<string, number>,
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <MapPin className="w-6 h-6 text-sky-500" />
            Lieux
          </h3>
          <p className="text-sm text-foreground-secondary mt-1">
            Gérez la bibliothèque de lieux pour vos storyboards
          </p>
        </div>
        <Button onClick={() => navigate("/storyboard/location/new")}>
          <Plus className="w-4 h-4" />
          Nouveau Lieu
        </Button>
      </div>

      {/* Barre de recherche */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher un lieu..."
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="p-4">
          <div className="text-2xl font-bold text-foreground">
            {filteredLocations.length}
          </div>
          <div className="text-sm text-foreground-secondary">Total</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-foreground">
            {locationsByType.interior || 0}
          </div>
          <div className="text-sm text-foreground-secondary">🏠 Intérieur</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-foreground">
            {locationsByType.exterior || 0}
          </div>
          <div className="text-sm text-foreground-secondary">🌳 Extérieur</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-foreground">
            {locationsByType.urban || 0}
          </div>
          <div className="text-sm text-foreground-secondary">🏙️ Urbain</div>
        </Card>
        <Card className="p-4">
          <div className="text-2xl font-bold text-foreground">
            {locationsByType.nature || 0}
          </div>
          <div className="text-sm text-foreground-secondary">🌲 Nature</div>
        </Card>
      </div>

      {/* Liste des lieux */}
      {filteredLocations.length === 0 ? (
        <Card className="p-12 text-center">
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
            <Button onClick={() => navigate("/storyboard/location/new")}>
              <Plus className="w-4 h-4" />
              Créer un lieu
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredLocations.map((location) => (
            <div
              key={location.id}
              onClick={() => navigate(`/storyboard/location/${location.id}`)}
              className="cursor-pointer"
            >
              <LocationCard location={location} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
