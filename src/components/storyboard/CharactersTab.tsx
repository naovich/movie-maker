import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Users as UsersIcon, Plus, Search } from "lucide-react";
import { Button, Input, Card } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { mockCharacters } from "../../mocks/characters";
import CharacterCard from "./CharacterCard";

export default function CharactersTab() {
  const navigate = useNavigate();
  const { characters, addCharacter } = useStoryboardStore();
  const [searchQuery, setSearchQuery] = useState("");

  // Initialiser avec les données mockées si activées
  useEffect(() => {
    if (characters.length === 0 && mockCharacters.length > 0) {
      mockCharacters.forEach((char) => addCharacter(char));
    }
  }, [characters.length, addCharacter]);

  // Filtrage
  const filteredCharacters = characters.filter((char) =>
    char.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <UsersIcon className="w-6 h-6 text-primary" />
            Personnages
          </h3>
          <p className="text-sm text-foreground-secondary mt-1">
            Gérez la bibliothèque de personnages pour vos storyboards
          </p>
        </div>
        <Button onClick={() => navigate("/storyboard/character/new")}>
          <Plus className="w-4 h-4" />
          Nouveau Personnage
        </Button>
      </div>

      {/* Barre de recherche */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
        <Input
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Rechercher un personnage..."
          className="pl-10"
        />
      </div>

      {/* Stats */}
      <div className="flex gap-4">
        <Card className="flex-1 p-4">
          <div className="text-2xl font-bold text-foreground">
            {filteredCharacters.length}
          </div>
          <div className="text-sm text-foreground-secondary">
            Personnage{filteredCharacters.length > 1 ? "s" : ""}
            {searchQuery && " trouvé(s)"}
          </div>
        </Card>
      </div>

      {/* Liste des personnages */}
      {filteredCharacters.length === 0 ? (
        <Card className="p-12 text-center">
          <UsersIcon className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <h4 className="text-lg font-semibold mb-2">
            {searchQuery ? "Aucun personnage trouvé" : "Aucun personnage"}
          </h4>
          <p className="text-foreground-secondary mb-6">
            {searchQuery
              ? "Essayez une autre recherche"
              : "Créez votre premier personnage pour commencer"}
          </p>
          {!searchQuery && (
            <Button onClick={() => navigate("/storyboard/character/new")}>
              <Plus className="w-4 h-4" />
              Créer un personnage
            </Button>
          )}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredCharacters.map((character) => (
            <div
              key={character.id}
              onClick={() => navigate(`/storyboard/character/${character.id}`)}
              className="cursor-pointer"
            >
              <CharacterCard character={character} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
