import { useState } from "react";
import { Users, X } from "lucide-react";
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useMediaUrl } from "../../hooks/useMediaUrl";

interface CharacterSelectorProps {
  readonly selectedCharacterIds: string[];
  readonly onChange: (characterIds: string[]) => void;
}

/**
 * CharacterSelector - Sélecteur de personnages depuis la bibliothèque
 *
 * Permet de:
 * - Sélectionner 0, 1 ou plusieurs personnages depuis la bibliothèque globale
 * - Voir la liste des personnages sélectionnés avec leurs photos
 * - Supprimer des personnages de la sélection
 */
export default function CharacterSelector({ selectedCharacterIds, onChange }: CharacterSelectorProps) {
  const characters = useStoryboardStore((state) => state.characters);
  const { resolveImageUrl } = useMediaUrl();
  const [selectValue, setSelectValue] = useState<string>("");

  const selectedCharacters = selectedCharacterIds
    .map((id) => characters.find((c) => c.id === id))
    .filter(Boolean);

  const availableCharacters = characters.filter(
    (c) => !selectedCharacterIds.includes(c.id)
  );

  const handleAddCharacter = (characterId: string) => {
    if (characterId && !selectedCharacterIds.includes(characterId)) {
      onChange([...selectedCharacterIds, characterId]);
      setSelectValue("");
    }
  };

  const handleRemoveCharacter = (characterId: string) => {
    onChange(selectedCharacterIds.filter((id) => id !== characterId));
  };

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
        <Users className="w-4 h-4" />
        Personnages
      </h4>

      {/* Sélecteur pour ajouter */}
      <div className="flex gap-2">
        <Select value={selectValue} onValueChange={handleAddCharacter}>
          <SelectTrigger className="flex-1">
            <SelectValue placeholder="Ajouter un personnage" />
          </SelectTrigger>
          <SelectContent>
            {availableCharacters.length === 0 ? (
              <SelectItem value="none" disabled>
                Aucun personnage disponible
              </SelectItem>
            ) : (
              availableCharacters.map((character) => (
                <SelectItem key={character.id} value={character.id}>
                  {character.name}
                </SelectItem>
              ))
            )}
          </SelectContent>
        </Select>
      </div>

      {/* Liste des personnages sélectionnés */}
      {selectedCharacters.length > 0 ? (
        <div className="space-y-2">
          {selectedCharacters.map((character) => (
            <div
              key={character!.id}
              className="flex items-center gap-3 p-2 border border-border rounded-lg bg-background-secondary/30"
            >
              {/* Photo du personnage */}
              {(() => {
                const headshotUrl = resolveImageUrl(
                  character!.photoIds?.headshot
                );
                return headshotUrl ? (
                  <div className="w-12 h-12 rounded-full overflow-hidden flex-shrink-0 bg-background">
                    <img
                      src={headshotUrl}
                      alt={character!.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ) : null;
              })()}

              {/* Infos */}
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground">
                  {character!.name}
                </p>
                {character!.description && (
                  <p className="text-xs text-foreground-secondary line-clamp-1">
                    {character!.description}
                  </p>
                )}
              </div>

              {/* Bouton supprimer */}
              <Button
                size="sm"
                variant="ghost"
                onClick={() => handleRemoveCharacter(character!.id)}
                className="flex-shrink-0"
                aria-label={`Retirer ${character!.name}`}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 border-2 border-dashed border-border rounded-lg">
          <Users className="w-8 h-8 mx-auto mb-2 text-foreground-secondary opacity-30" />
          <p className="text-xs text-foreground-secondary">
            Aucun personnage sélectionné
          </p>
        </div>
      )}

      {/* Message si pas de personnages dans la bibliothèque */}
      {characters.length === 0 && (
        <div className="text-center py-4 border border-border rounded-lg bg-background-secondary/20">
          <p className="text-xs text-foreground-secondary">
            Aucun personnage dans la bibliothèque.
            <br />
            Créez des personnages dans l'onglet "Personnages & Lieux".
          </p>
        </div>
      )}
    </div>
  );
}
