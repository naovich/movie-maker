import { useState } from "react";
import {
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  OptionItems,
  SelectTrigger,
  SelectValue,
} from "./ui";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import type {
  CharacterInScene,
  ActionType,
  MoodExpression,
  LookingAt,
} from "../../type/image";
import type {
  GenderType,
  AgeExact,
  EthnicityType,
} from "../../type/personne";
import {
  ACTION_OPTIONS,
  AGE_OPTIONS,
  ETHNICITY_OPTIONS,
  EXPRESSION_OPTIONS,
  GENDER_OPTIONS,
  HAIR_COLOR_OPTIONS,
  HAIR_LENGTH_OPTIONS,
  HAIR_STYLE_OPTIONS,
  HAIR_TYPE_OPTIONS,
  LOOKING_OPTIONS,
} from "../data/domainOptions";

interface CharacterFormProps {
  character: CharacterInScene;
  index: number;
  onUpdate: (index: number, field: keyof CharacterInScene, value: CharacterInScene[keyof CharacterInScene]) => void;
  onUpdateHair: (index: number, field: string, value: unknown) => void;
  onRemove: (index: number) => void;
}

export default function CharacterForm({
  character,
  index,
  onUpdate,
  onUpdateHair,
  onRemove,
}: Readonly<CharacterFormProps>) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border border-border rounded-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-background-secondary">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 flex-1 text-left"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          <span className="text-sm font-medium">Personnage {index + 1}</span>
        </button>
        <Button
          size="sm"
          variant="destructive"
          onClick={() => onRemove(index)}
          aria-label={`Supprimer le personnage ${index + 1}`}
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>

      {/* Form */}
      {isExpanded && (
        <div className="p-3 space-y-3">
          {/* Character ID */}
          <div className="form-group">
            <div className="form-label text-xs">ID du personnage</div>
            <Input
              value={character.characterId || ""}
              onChange={(e) =>
                onUpdate(index, "characterId", e.target.value || undefined)
              }
              placeholder="Ex: hero, villain, guard_1..."
              className="text-xs font-mono"
            />
            <span className="form-hint text-xs">
              Identifiant unique pour référencer ce personnage dans les
              dialogues
            </span>
          </div>

          {/* Informations de base */}
          <div className="space-y-2">
            <Textarea
              label="Description"
              value={character.description || ""}
              onChange={(e) =>
                onUpdate(index, "description", e.target.value || undefined)
              }
              placeholder="Description physique générale..."
              className="min-h-[60px]"
            />

            <Input
              label="Vêtements"
              value={character.clothes || ""}
              onChange={(e) =>
                onUpdate(index, "clothes", e.target.value || undefined)
              }
              placeholder="Ex: Costume noir, chemise blanche..."
            />
          </div>

          {/* Caractéristiques physiques */}
          <div className="grid grid-cols-2 gap-2">
            <div className="form-group">
              <div className="form-label text-xs">Genre</div>
              <Select
                value={character.gender || "unspecified"}
                onValueChange={(v) =>
                  onUpdate(
                    index,
                    "gender",
                    v === "unspecified" ? undefined : (v as GenderType),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <OptionItems options={GENDER_OPTIONS} />
                </SelectContent>
              </Select>
            </div>

            <div className="form-group">
              <div className="form-label text-xs">Âge</div>
              <Select
                value={character.age || "unspecified"}
                onValueChange={(v) =>
                  onUpdate(
                    index,
                    "age",
                    v === "unspecified" ? undefined : (v as AgeExact),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <OptionItems options={AGE_OPTIONS} />
                </SelectContent>
              </Select>
            </div>

            <div className="form-group col-span-2">
              <div className="form-label text-xs">Ethnicité</div>
              <Select
                value={character.ethnicity || "unspecified"}
                onValueChange={(v) =>
                  onUpdate(
                    index,
                    "ethnicity",
                    v === "unspecified" ? undefined : (v as EthnicityType),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <OptionItems options={ETHNICITY_OPTIONS} />
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Cheveux */}
          <div className="border border-border rounded p-2 space-y-2">
            <p className="text-xs font-medium">Cheveux</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="form-group">
                <div className="form-label text-xs">Type</div>
                <Select
                  value={character.hair?.type || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "type",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <OptionItems options={HAIR_TYPE_OPTIONS} />
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <div className="form-label text-xs">Couleur</div>
                <Select
                  value={character.hair?.color || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "color",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <OptionItems options={HAIR_COLOR_OPTIONS} />
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <div className="form-label text-xs">Longueur</div>
                <Select
                  value={character.hair?.length || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "length",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <OptionItems options={HAIR_LENGTH_OPTIONS} />
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <div className="form-label text-xs">Coupe</div>
                <Select
                  value={character.hair?.styleCut || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "styleCut",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <OptionItems options={HAIR_STYLE_OPTIONS} />
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* État dans la scène */}
          <div className="border border-border rounded p-2 space-y-2">
            <p className="text-xs font-medium">État dans la scène</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="form-group">
                <div className="form-label text-xs">Émotion</div>
                <Select
                  value={character.emotion || "unspecified"}
                  onValueChange={(v) =>
                    onUpdate(
                      index,
                      "emotion",
                      v === "unspecified" ? undefined : (v as MoodExpression),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <OptionItems options={EXPRESSION_OPTIONS} />
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <div className="form-label text-xs">Action</div>
                <Select
                  value={character.action || "unspecified"}
                  onValueChange={(v) =>
                    onUpdate(
                      index,
                      "action",
                      v === "unspecified" ? undefined : (v as ActionType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <OptionItems options={ACTION_OPTIONS} />
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group col-span-2">
                <div className="form-label text-xs">Regard</div>
                <Select
                  value={character.lookingAt || "unspecified"}
                  onValueChange={(v) =>
                    onUpdate(
                      index,
                      "lookingAt",
                      v === "unspecified" ? undefined : (v as LookingAt),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <OptionItems options={LOOKING_OPTIONS} />
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
