import { useRef, useState } from "react";
import { Upload, X } from "lucide-react";
import { useLibraryStore } from "../../stores/libraryStore";
import { Button, Input } from "../ui";
import ImageTagsEditor from "./ImageTagsEditor";

interface ImageUploadTabProps {
  multiple: boolean;
  disableAutoAdd: boolean;
  characterId?: string;
  locationId?: string;
  projectId?: string;
  onSingleComplete: (url: string, itemId?: string) => void;
  onMultipleComplete?: (urls: string[], itemIds?: string[]) => void;
  onClose: () => void;
}

const baseName = (file: File) => file.name.replace(/\.[^/.]+$/, "");

export default function ImageUploadTab({
  multiple,
  disableAutoAdd,
  characterId,
  locationId,
  projectId,
  onSingleComplete,
  onMultipleComplete,
  onClose,
}: Readonly<ImageUploadTabProps>) {
  const addItem = useLibraryStore((state) => state.addItem);
  const inputRef = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const addTag = () => {
    const tag = tagInput.trim();
    if (tag && !tags.includes(tag)) setTags([...tags, tag]);
    setTagInput("");
  };

  const selectFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    if (!selected.length) return;
    const nextFiles = multiple ? selected : selected.slice(0, 1);
    setFiles(nextFiles);
    setPreviewUrls(nextFiles.map((file) => URL.createObjectURL(file)));
    if (!multiple) setName(baseName(nextFiles[0]));
  };

  const removeFile = (index: number) => {
    setFiles((current) => current.filter((_, itemIndex) => itemIndex !== index));
    setPreviewUrls((current) => current.filter((_, itemIndex) => itemIndex !== index));
  };

  const addToLibrary = (url: string, itemName: string): string | undefined =>
    disableAutoAdd
      ? undefined
      : addItem({
          type: "image",
          url,
          name: itemName,
          tags,
          source: "imported",
          characterId,
          locationId,
          projectId,
        });

  const submit = () => {
    if (!multiple) {
      const itemId = addToLibrary(previewUrls[0], name || baseName(files[0]));
      onSingleComplete(previewUrls[0], itemId);
      onClose();
      return;
    }

    const itemIds: string[] = [];
    files.forEach((file, index) => {
      const itemId = addToLibrary(previewUrls[index], baseName(file));
      if (itemId) itemIds.push(itemId);
    });
    onMultipleComplete?.(previewUrls, itemIds);
    onClose();
  };

  return (
    <div className="space-y-4 max-w-2xl mx-auto">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple={multiple}
        className="hidden"
        onChange={selectFiles}
      />

      {!files.length ? (
        <button
          type="button"
          className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:bg-background-secondary transition-colors w-full bg-transparent"
          onClick={() => inputRef.current?.click()}
        >
          <Upload className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <h3 className="text-lg font-semibold mb-2">
            {multiple ? "Choisir des images" : "Choisir une image"}
          </h3>
          <p className="text-foreground-secondary">
            Sélectionnez {multiple ? "plusieurs images" : "une image"} depuis votre ordinateur.
          </p>
        </button>
      ) : (
        <div className="space-y-4">
          {multiple && (
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">{files.length} fichiers sélectionnés</h3>
              <Button variant="ghost" onClick={() => { setFiles([]); setPreviewUrls([]); }}>
                <X className="w-4 h-4" /> Tout retirer
              </Button>
            </div>
          )}

          <div className={multiple ? "grid grid-cols-2 md:grid-cols-3 gap-4" : ""}>
            {previewUrls.map((url, index) => (
              <div key={url} className="relative rounded-lg overflow-hidden border border-border group">
                <img
                  src={url}
                  alt={`Aperçu ${index + 1}`}
                  className={multiple ? "w-full h-32 object-cover" : "w-full max-h-64 object-contain"}
                />
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => removeFile(index)}
                  aria-label={`Retirer l’image ${index + 1}`}
                  className="absolute top-2 right-2"
                >
                  <X className="w-4 h-4" />
                </Button>
                {multiple && <p className="p-2 text-xs truncate bg-background">{files[index].name}</p>}
              </div>
            ))}
          </div>

          {!multiple && (
            <Input
              label="Nom (optionnel)"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={baseName(files[0])}
            />
          )}

          <ImageTagsEditor
            label={multiple ? "Tags (appliqués à toutes les images)" : "Tags"}
            tags={tags}
            input={tagInput}
            onInputChange={setTagInput}
            onAdd={addTag}
            onRemove={(tag) => setTags(tags.filter((item) => item !== tag))}
          />

          <div className="flex gap-2 justify-end pt-4">
            <Button variant="ghost" onClick={onClose}>Annuler</Button>
            <Button onClick={submit}>
              {multiple ? `Ajouter ${files.length} images à la bibliothèque` : "Ajouter à la bibliothèque"}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
