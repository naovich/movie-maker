import { Card, Button } from "../ui";
import { Users, Plus } from "lucide-react";
import CharacterForm from "../CharacterForm";
import type { CharacterInScene } from "../../../type/image";

interface CharactersSectionProps {
  characters: CharacterInScene[];
  onAddCharacter: () => void;
  onRemoveCharacter: (index: number) => void;
  onUpdateCharacter: (
    index: number,
    field: keyof CharacterInScene,
    value: CharacterInScene[keyof CharacterInScene],
  ) => void;
  onUpdateCharacterHair: (index: number, hairField: string, value: unknown) => void;
}

export default function CharactersSection({
  characters,
  onAddCharacter,
  onRemoveCharacter,
  onUpdateCharacter,
  onUpdateCharacterHair,
}: Readonly<CharactersSectionProps>) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex items-center gap-2">
          <Users className="w-5 h-5 text-green-500" />
          Personnages
        </h3>
        <Button size="sm" onClick={onAddCharacter}>
          <Plus className="w-4 h-4" />
          Ajouter un personnage
        </Button>
      </div>

      <div className="space-y-3">
        {characters.length === 0 ? (
          <p className="text-sm text-foreground-secondary text-center py-8">
            Aucun personnage. Cliquez sur "Ajouter un personnage" pour
            commencer.
          </p>
        ) : (
          characters.map((char, index) => (
            <CharacterForm
              key={char.id}
              character={char}
              index={index}
              onUpdate={onUpdateCharacter}
              onUpdateHair={onUpdateCharacterHair}
              onRemove={onRemoveCharacter}
            />
          ))
        )}
      </div>
    </Card>
  );
}
