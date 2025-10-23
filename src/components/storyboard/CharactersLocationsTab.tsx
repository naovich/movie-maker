import { useState, useEffect } from "react";
import { Users as UsersIcon, MapPin, Plus, Search } from "lucide-react";
import { Button, Input, Card } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { mockCharacters } from "../../mocks/characters";
import { mockLocations } from "../../mocks/locations";
import CharacterCard from "./CharacterCard";
import LocationCard from "./LocationCard";

type FilterTab = "all" | "characters" | "locations";

export default function CharactersLocationsTab() {
  const { characters, locations, addCharacter, addLocation } =
    useStoryboardStore();
  const [filterTab, setFilterTab] = useState<FilterTab>("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Initialiser avec les données mockées si activées
  useEffect(() => {
    if (characters.length === 0 && mockCharacters.length > 0) {
      mockCharacters.forEach((char) => addCharacter(char));
    }
    if (locations.length === 0 && mockLocations.length > 0) {
      mockLocations.forEach((loc) => addLocation(loc));
    }
  }, []);

  // Filtrage
  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const filteredLocations = locations.filter(
    (loc) =>
      loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.type.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const showCharacters = filterTab === "all" || filterTab === "characters";
  const showLocations = filterTab === "all" || filterTab === "locations";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">
            Bibliothèque
          </h3>
          <p className="text-sm text-foreground-secondary">
            Gérez vos personnages et lieux pour vos storyboards
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary">
            <Plus className="w-4 h-4 mr-2" />
            Nouveau Personnage
          </Button>
          <Button variant="secondary">
            <Plus className="w-4 h-4 mr-2" />
            Nouveau Lieu
          </Button>
        </div>
      </div>

      {/* Filtres et recherche */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Tabs de filtrage */}
        <div className="flex gap-1 bg-background-secondary p-1 rounded-md">
          <button
            onClick={() => setFilterTab("all")}
            className={`
              px-4 py-2 text-sm font-medium rounded transition-colors
              ${
                filterTab === "all"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-foreground-secondary hover:text-foreground"
              }
            `}
          >
            Tout
          </button>
          <button
            onClick={() => setFilterTab("characters")}
            className={`
              px-4 py-2 text-sm font-medium rounded transition-colors flex items-center gap-2
              ${
                filterTab === "characters"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-foreground-secondary hover:text-foreground"
              }
            `}
          >
            <UsersIcon className="w-4 h-4" />
            Personnages ({characters.length})
          </button>
          <button
            onClick={() => setFilterTab("locations")}
            className={`
              px-4 py-2 text-sm font-medium rounded transition-colors flex items-center gap-2
              ${
                filterTab === "locations"
                  ? "bg-background text-foreground shadow-sm"
                  : "text-foreground-secondary hover:text-foreground"
              }
            `}
          >
            <MapPin className="w-4 h-4" />
            Lieux ({locations.length})
          </button>
        </div>

        {/* Barre de recherche */}
        <div className="flex-1 relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher..."
            className="pl-10"
          />
        </div>
      </div>

      {/* Liste des personnages */}
      {showCharacters && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <UsersIcon className="w-5 h-5 text-primary" />
            <h4 className="font-semibold text-foreground">Personnages</h4>
            <span className="text-sm text-foreground-secondary">
              ({filteredCharacters.length})
            </span>
          </div>

          {filteredCharacters.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-foreground-secondary">
                {searchQuery
                  ? "Aucun personnage trouvé"
                  : "Aucun personnage pour le moment"}
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredCharacters.map((character) => (
                <CharacterCard key={character.id} character={character} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Liste des lieux */}
      {showLocations && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-sky-500" />
            <h4 className="font-semibold text-foreground">Lieux</h4>
            <span className="text-sm text-foreground-secondary">
              ({filteredLocations.length})
            </span>
          </div>

          {filteredLocations.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-foreground-secondary">
                {searchQuery
                  ? "Aucun lieu trouvé"
                  : "Aucun lieu pour le moment"}
              </p>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredLocations.map((location) => (
                <LocationCard key={location.id} location={location} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
