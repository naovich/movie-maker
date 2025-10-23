import { useState } from "react";
import {
  Card,
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui";
import {
  MessageSquare,
  Plus,
  ChevronDown,
  ChevronUp,
  Trash2,
} from "lucide-react";
import type { DialogueLine } from "../../../type/video";
import type { MoodExpression, CharacterInScene } from "../../../type/image";

interface DialogueSectionProps {
  dialogues: DialogueLine[];
  characters?: CharacterInScene[];
  onAddDialogue: () => void;
  onRemoveDialogue: (index: number) => void;
  onUpdateDialogue: (
    index: number,
    field: keyof DialogueLine,
    value: any,
  ) => void;
}

function DialogueForm({
  dialogue,
  index,
  characters,
  onUpdate,
  onRemove,
}: {
  dialogue: DialogueLine;
  index: number;
  characters?: CharacterInScene[];
  onUpdate: (index: number, field: keyof DialogueLine, value: any) => void;
  onRemove: (index: number) => void;
}) {
  const [isExpanded, setIsExpanded] = useState(true);

  // Extract available character IDs
  const availableCharacterIds =
    characters?.map((c) => c.characterId).filter(Boolean) || [];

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
          <span className="text-sm font-medium">
            Dialogue {index + 1}{" "}
            {dialogue.text ? `- "${dialogue.text.substring(0, 30)}..."` : ""}
          </span>
        </button>
        <Button size="sm" variant="destructive" onClick={() => onRemove(index)}>
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>

      {/* Form */}
      {isExpanded && (
        <div className="p-3 space-y-3">
          <div className="form-group">
            <label className="form-label">Texte du dialogue</label>
            <Textarea
              value={dialogue.text}
              onChange={(e) => onUpdate(index, "text", e.target.value)}
              placeholder="Ce que le personnage dit..."
              className="min-h-[80px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-group">
              <label className="form-label">Speaker ID</label>
              {availableCharacterIds.length > 0 ? (
                <Select
                  value={dialogue.speakerId || ""}
                  onValueChange={(v) => onUpdate(index, "speakerId", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un personnage" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="">Aucun</SelectItem>
                    {availableCharacterIds.map((id) => (
                      <SelectItem key={id} value={id!}>
                        {id}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <Input
                  value={dialogue.speakerId}
                  onChange={(e) => onUpdate(index, "speakerId", e.target.value)}
                  placeholder="ID du personnage"
                />
              )}
              {availableCharacterIds.length === 0 && (
                <span className="form-hint text-xs text-yellow-600">
                  Ajoutez des personnages avec des IDs pour les sélectionner ici
                </span>
              )}
            </div>

            <div className="form-group">
              <label className="form-label">Émotion</label>
              <Select
                value={dialogue.emotion || "unspecified"}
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
                  <SelectItem value="unspecified">Non spécifié</SelectItem>
                  <SelectItem value="happy">Heureux</SelectItem>
                  <SelectItem value="sad">Triste</SelectItem>
                  <SelectItem value="angry">En colère</SelectItem>
                  <SelectItem value="surprised">Surpris</SelectItem>
                  <SelectItem value="neutral">Neutre</SelectItem>
                  <SelectItem value="thoughtful">Pensif</SelectItem>
                  <SelectItem value="smiling">Souriant</SelectItem>
                  <SelectItem value="serious">Sérieux</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-group">
              <label className="form-label">Temps de début (s)</label>
              <Input
                type="number"
                value={dialogue.startTime}
                onChange={(e) =>
                  onUpdate(index, "startTime", Number(e.target.value))
                }
                placeholder="0"
                min="0"
                step="0.1"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Durée (s)</label>
              <Input
                type="number"
                value={dialogue.duration}
                onChange={(e) =>
                  onUpdate(index, "duration", Number(e.target.value))
                }
                placeholder="3"
                min="0.1"
                step="0.1"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-group">
              <label className="form-label">Regarde vers</label>
              <Input
                value={dialogue.lookAt || ""}
                onChange={(e) =>
                  onUpdate(index, "lookAt", e.target.value || undefined)
                }
                placeholder="ID ou direction"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Geste</label>
              <Input
                value={dialogue.gesture || ""}
                onChange={(e) =>
                  onUpdate(index, "gesture", e.target.value || undefined)
                }
                placeholder="Description du geste"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-group">
              <label className="form-label">Son de fond</label>
              <Input
                value={dialogue.soundBackground || ""}
                onChange={(e) =>
                  onUpdate(
                    index,
                    "soundBackground",
                    e.target.value || undefined,
                  )
                }
                placeholder="Description du son"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Silence après (s)</label>
              <Input
                type="number"
                value={dialogue.silenceAfter || ""}
                onChange={(e) =>
                  onUpdate(
                    index,
                    "silenceAfter",
                    e.target.value ? Number(e.target.value) : undefined,
                  )
                }
                placeholder="0"
                min="0"
                step="0.1"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DialogueSection({
  dialogues,
  characters,
  onAddDialogue,
  onRemoveDialogue,
  onUpdateDialogue,
}: DialogueSectionProps) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-pink-500" />
          Dialogues
        </h3>
        <Button size="sm" onClick={onAddDialogue}>
          <Plus className="w-4 h-4" />
          Ajouter un dialogue
        </Button>
      </div>

      <div className="space-y-3">
        {dialogues.length === 0 ? (
          <p className="text-sm text-foreground-secondary text-center py-8">
            Aucun dialogue. Cliquez sur "Ajouter un dialogue" pour commencer.
          </p>
        ) : (
          dialogues.map((dialogue, index) => (
            <DialogueForm
              key={dialogue.id}
              dialogue={dialogue}
              index={index}
              characters={characters}
              onUpdate={onUpdateDialogue}
              onRemove={onRemoveDialogue}
            />
          ))
        )}
      </div>
    </Card>
  );
}
