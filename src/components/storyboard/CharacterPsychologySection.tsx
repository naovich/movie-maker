import { useState } from "react";
import { Plus, X } from "lucide-react";
import type { CharacterPsychology, PsychologyTrait } from "../../../type/personne";
import { createEntityId } from "../../domain/factories";
import { Button, Input } from "../ui";

interface TraitEditorProps {
  label: string;
  placeholder: string;
  values: PsychologyTrait[];
  onChange: (values: PsychologyTrait[]) => void;
}

function TraitEditor({ label, placeholder, values, onChange }: Readonly<TraitEditorProps>) {
  const [input, setInput] = useState("");

  const add = () => {
    const value = input.trim();
    if (!value) return;
    onChange([...values, { id: createEntityId("trait"), value }]);
    setInput("");
  };

  return (
    <div>
      <div className="block text-sm font-medium mb-2">{label}</div>
      <div className="flex gap-2 mb-2">
        <Input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder={placeholder}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              add();
            }
          }}
        />
        <Button onClick={add} aria-label={`Ajouter : ${label}`}>
          <Plus className="w-4 h-4" />
        </Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {values.map((trait) => (
          <div
            key={trait.id}
            className="bg-background-tertiary px-3 py-1 rounded-full flex items-center gap-2"
          >
            <span className="text-sm">{trait.value}</span>
            <button
              type="button"
              onClick={() => onChange(values.filter((item) => item.id !== trait.id))}
              aria-label={`Retirer ${trait.value}`}
              className="text-foreground-secondary hover:text-foreground"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CharacterPsychologySection({
  value,
  onChange,
}: Readonly<{ value: CharacterPsychology; onChange: (value: CharacterPsychology) => void }>) {
  return (
    <div className="space-y-6">
      <TraitEditor
        label="Traits de personnalité"
        placeholder="Ex: Courageux"
        values={value.personality}
        onChange={(personality) => onChange({ ...value, personality })}
      />
      <TraitEditor
        label="Défauts"
        placeholder="Ex: Impulsif"
        values={value.flaws ?? []}
        onChange={(flaws) => onChange({ ...value, flaws })}
      />
      <TraitEditor
        label="Motivations"
        placeholder="Ex: Protéger sa famille"
        values={value.motivations ?? []}
        onChange={(motivations) => onChange({ ...value, motivations })}
      />
    </div>
  );
}
