import { useState } from "react";
import { useLibraryStore } from "../../stores/libraryStore";
import { Button, Input } from "../ui";
import ImageTagsEditor from "./ImageTagsEditor";

interface ImageUrlTabProps {
  disableAutoAdd: boolean;
  characterId?: string;
  locationId?: string;
  projectId?: string;
  onComplete: (url: string, itemId?: string) => void;
  onClose: () => void;
}

export default function ImageUrlTab({
  disableAutoAdd,
  characterId,
  locationId,
  projectId,
  onComplete,
  onClose,
}: Readonly<ImageUrlTabProps>) {
  const addItem = useLibraryStore((state) => state.addItem);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !tags.includes(tag)) setTags([...tags, tag]);
    setTagInput("");
  };

  const submit = () => {
    const normalizedUrl = url.trim();
    const itemId = disableAutoAdd
      ? undefined
      : addItem({
          type: "image",
          url: normalizedUrl,
          name: name.trim() || "Image sans nom",
          tags,
          source: "imported",
          characterId,
          locationId,
          projectId,
        });
    onComplete(normalizedUrl, itemId);
    onClose();
  };

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <Input
        label="URL de l’image *"
        value={url}
        onChange={(event) => setUrl(event.target.value)}
        placeholder="https://example.com/image.jpg"
      />
      <Input
        label="Nom (optionnel)"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Mon image"
      />
      <ImageTagsEditor
        tags={tags}
        input={tagInput}
        onInputChange={setTagInput}
        onAdd={addTag}
        onRemove={(tag) => setTags(tags.filter((item) => item !== tag))}
      />
      {url && (
        <div>
          <div className="form-label mb-2 block">Prévisualisation</div>
          <div className="rounded-lg overflow-hidden border border-border bg-background-secondary">
            <img
              src={url}
              alt="Prévisualisation"
              className="w-full max-h-64 object-contain"
              onError={(event) => {
                event.currentTarget.src = "";
                event.currentTarget.alt = "Image invalide";
              }}
            />
          </div>
        </div>
      )}
      <div className="flex gap-2 justify-end pt-4">
        <Button variant="ghost" onClick={onClose}>Annuler</Button>
        <Button onClick={submit} disabled={!url.trim()}>Ajouter à la bibliothèque</Button>
      </div>
    </div>
  );
}
