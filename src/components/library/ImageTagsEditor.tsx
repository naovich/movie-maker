import { Plus, X } from "lucide-react";
import { Button, Input } from "../ui";

interface ImageTagsEditorProps {
  tags: string[];
  input: string;
  label?: string;
  onInputChange: (value: string) => void;
  onAdd: () => void;
  onRemove: (tag: string) => void;
}

export default function ImageTagsEditor({
  tags,
  input,
  label = "Tags",
  onInputChange,
  onAdd,
  onRemove,
}: Readonly<ImageTagsEditorProps>) {
  return (
    <div>
      <div className="form-label mb-2 block">{label}</div>
      <div className="space-y-2">
        {!!tags.length && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => onRemove(tag)}
                  aria-label={`Retirer le tag ${tag}`}
                  className="hover:opacity-70"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        <div className="flex gap-2">
          <Input
            value={input}
            onChange={(event) => onInputChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                onAdd();
              }
            }}
            placeholder="Ajouter un tag..."
          />
          <Button onClick={onAdd} aria-label="Ajouter le tag">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
