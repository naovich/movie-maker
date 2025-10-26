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
  GripVertical,
} from "lucide-react";
import type { DialogueLine } from "../../../type/shot";
import type { MoodExpression, CharacterInScene } from "../../../type/image";

interface DialogueSectionProps {
  dialogues: DialogueLine[];
  characters?: CharacterInScene[];
  onAddDialogue: () => void;
  onRemoveDialogue: (index: number) => void;
  onUpdateDialogue: (
    index: number,
    field: keyof DialogueLine,
    value: DialogueLine[keyof DialogueLine],
  ) => void;
  onReorderDialogues?: (dialogues: DialogueLine[]) => void;
}

function DialogueForm({
  dialogue,
  index,
  characters,
  onUpdate,
  onRemove,
  onDragStart,
  onDragEnd,
  isDragging,
}: Readonly<{
  dialogue: DialogueLine;
  index: number;
  characters?: CharacterInScene[];
  onUpdate: (index: number, field: keyof DialogueLine, value: DialogueLine[keyof DialogueLine]) => void;
  onRemove: (index: number) => void;
  onDragStart: (e: React.DragEvent, index: number) => void;
  onDragEnd: () => void;
  isDragging: boolean;
}>) {
  const isExpanded = dialogue.isOpen !== false; // Par défaut true si undefined

  // Extract available character IDs and names
  const availableCharacterIds =
    characters?.map((c) => c.characterId).filter(Boolean) || [];

  // Helper to get character name from ID
  const getCharacterName = (characterId: string | undefined) => {
    if (!characterId) return "";
    const character = characters?.find((c) => c.characterId === characterId);
    return character?.description || characterId;
  };

  // Get speaker name for header
  const speakerName = dialogue.speakerId ? getCharacterName(dialogue.speakerId) : `Dialogue ${index + 1}`;
  const dialoguePreview = dialogue.text ? ` - "${dialogue.text}"` : "";

  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragEnd={onDragEnd}
      className={`border border-border rounded-md overflow-hidden transition-all ${
        isDragging ? "opacity-50 scale-95 cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-2 p-3 bg-background-secondary">
        <GripVertical className="w-4 h-4 text-foreground-secondary flex-shrink-0" />
        <button
          onClick={() => onUpdate(index, 'isOpen', !isExpanded)}
          className="flex items-center gap-2 flex-1 text-left min-w-0"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 flex-shrink-0" />
          ) : (
            <ChevronDown className="w-4 h-4 flex-shrink-0" />
          )}
          <span className="text-sm font-medium truncate">
            {speakerName}{dialoguePreview}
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
            <div className="form-label">Texte du dialogue</div>
            <Textarea
              value={dialogue.text}
              onChange={(e) => onUpdate(index, "text", e.target.value)}
              placeholder="Ce que le personnage dit..."
              className="min-h-[80px]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="form-group">
              <div className="form-label">Personnage</div>
              {availableCharacterIds.length > 0 ? (
                <Select
                  value={dialogue.speakerId || undefined}
                  onValueChange={(v) => onUpdate(index, "speakerId", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Personnage">
                      {dialogue.speakerId ? getCharacterName(dialogue.speakerId) : "Sélectionner un personnage"}
                    </SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {availableCharacterIds.map((id) => (
                      <SelectItem key={id} value={id!}>
                        {getCharacterName(id)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <div className="text-sm text-foreground-secondary p-2 border border-border rounded-md bg-background-secondary">
                  Ajoutez d'abord des personnages au shot
                </div>
              )}
            </div>

            <div className="form-group">
              <div className="form-label">Émotion</div>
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

          <div className="form-group">
            <div className="form-label">Temps de début (s)</div>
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
            <div className="form-label">Description (regard, geste, action...)</div>
            <Textarea
              value={dialogue.gesture || ""}
              onChange={(e) =>
                onUpdate(index, "gesture", e.target.value || undefined)
              }
              placeholder="Décrivez le regard, les gestes, les actions du personnage pendant ce dialogue..."
              className="min-h-[60px]"
            />
          </div>

          <div className="form-group">
            <div className="form-label">Silence après (s)</div>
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
  onReorderDialogues,
}: Readonly<DialogueSectionProps>) {
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dropTargetIndex, setDropTargetIndex] = useState<number | null>(null);

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDropTargetIndex(null);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.stopPropagation();
    setDropTargetIndex(index);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    e.stopPropagation();

    if (draggedIndex === null || draggedIndex === targetIndex) {
      setDraggedIndex(null);
      setDropTargetIndex(null);
      return;
    }

    if (!onReorderDialogues) return;

    const newDialogues = [...dialogues];
    const [movedDialogue] = newDialogues.splice(draggedIndex, 1);
    const adjustedTargetIndex = draggedIndex < targetIndex ? targetIndex - 1 : targetIndex;
    newDialogues.splice(adjustedTargetIndex, 0, movedDialogue);

    onReorderDialogues(newDialogues);
    setDraggedIndex(null);
    setDropTargetIndex(null);
  };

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
            <div
              key={dialogue.id}
              onDragOver={(e) => handleDragOver(e, index)}
              onDrop={(e) => handleDrop(e, index)}
              className={`relative ${
                dropTargetIndex === index && draggedIndex !== index
                  ? "border-t-2 border-primary pt-2"
                  : ""
              }`}
            >
              <DialogueForm
                dialogue={dialogue}
                index={index}
                characters={characters}
                onUpdate={onUpdateDialogue}
                onRemove={onRemoveDialogue}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                isDragging={draggedIndex === index}
              />
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
