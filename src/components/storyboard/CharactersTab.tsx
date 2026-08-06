import { useState, useEffect } from "react";
import { Users as UsersIcon, Plus, Search, User } from "lucide-react";
import { Button, Input } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useProjectStore } from "../../stores/projectStore";
import { mockCharacters } from "../../mocks/characters";
import CharacterCard from "./CharacterCard";
import CharacterEditorPanel from "./CharacterEditorPanel";

export default function CharactersTab() {
  const characters = useStoryboardStore((state) => state.characters);
  const addCharacter = useStoryboardStore((state) => state.addCharacter);
  const currentProject = useProjectStore((state) => state.currentProject);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCharacterId, setSelectedCharacterId] = useState<string | null>(null);
  const [showEditor, setShowEditor] = useState(true);

  // Filtrer les personnages par projet actuel
  const projectCharacters = characters.filter(
    (char) => char.projectId === currentProject?.id
  );

  // Initialiser avec les données mockées si activées
  useEffect(() => {
    if (characters.length === 0 && mockCharacters.length > 0) {
      for (const char of mockCharacters) {
        addCharacter(char);
      }
    }
  }, [characters.length, addCharacter]);

  // Filtrage par recherche
  const filteredCharacters = projectCharacters.filter((char) =>
    char.name.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const handleCreateNew = () => {
    setSelectedCharacterId("new");
    setShowEditor(true);
  };

  const handleSelectCharacter = (id: string) => {
    setSelectedCharacterId(id);
    setShowEditor(true);
  };

  const handleCloseEditor = () => {
    setSelectedCharacterId(null);
    setShowEditor(false);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
        <div>
          <h3 className="text-xl font-bold text-foreground flex items-center gap-2">
            <UsersIcon className="w-6 h-6 text-primary" />
            Personnages
          </h3>
          <p className="text-sm text-foreground-secondary mt-1">
            Gérez la bibliothèque de personnages pour vos storyboards
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowEditor(!showEditor)}
            className={showEditor ? "bg-primary/10 text-primary" : ""}
          >
            <User className="w-4 h-4 mr-2" />
            Éditeur
          </Button>
          <Button size="sm" onClick={handleCreateNew}>
            <Plus className="w-4 h-4" />
            Nouveau Personnage
          </Button>
        </div>
      </div>

      {/* Zone principale */}
      <div className="flex-1 flex gap-4 overflow-hidden min-h-0">
        {/* Panneau gauche - Liste des personnages */}
        <div className={`h-full transition-all ${showEditor ? 'w-80 flex-shrink-0' : 'flex-1'}`}>
          <div className="h-full flex flex-col bg-background-secondary rounded-lg border border-border">
            {/* Barre de recherche */}
            <div className="p-4 border-b border-border">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher un personnage..."
                  className="pl-10"
                />
              </div>
              <div className="text-sm text-foreground-secondary mt-2">
                {filteredCharacters.length} personnage{filteredCharacters.length > 1 ? "s" : ""}
                {searchQuery && " trouvé(s)"}
              </div>
            </div>

            {/* Liste */}
            <div className="flex-1 overflow-y-auto p-4">
              {filteredCharacters.length === 0 ? (
                <div className="text-center py-12">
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
                    <Button onClick={handleCreateNew}>
                      <Plus className="w-4 h-4" />
                      Créer un personnage
                    </Button>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3">
                  {filteredCharacters.map((character) => (
                    <button
                      key={character.id}
                      type="button"
                      onClick={() => handleSelectCharacter(character.id)}
                      className={`w-full text-left border-0 p-0 m-0 bg-transparent cursor-pointer transition-all ${
                        selectedCharacterId === character.id
                          ? "ring-2 ring-primary"
                          : ""
                      }`}
                    >
                      <CharacterCard character={character} />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Panneau droit - Éditeur de personnage */}
        {showEditor && (
          <div className="h-full flex-1 transition-all">
            <CharacterEditorPanel
              characterId={selectedCharacterId}
              onClose={handleCloseEditor}
            />
          </div>
        )}
      </div>
    </div>
  );
}
