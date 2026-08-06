import { useState } from "react";
import { X, Save } from "lucide-react";
import { Button, Input, Textarea, Modal } from "../ui";
import type { LibraryItem } from "../../../type/library";

interface EditItemModalProps {
  item: LibraryItem;
  onSave: (updates: Partial<LibraryItem>) => void;
  onClose: () => void;
}

export default function EditItemModal({
  item,
  onSave,
  onClose,
}: EditItemModalProps) {
  const [name, setName] = useState(item.name || "");
  const [description, setDescription] = useState(item.description || "");
  const [url, setUrl] = useState(item.url);
  const [tags, setTags] = useState(item.tags.join(", "));

  const handleSave = () => {
    const tagsArray = tags
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag.length > 0);

    onSave({
      name,
      description,
      url,
      tags: tagsArray,
    });
  };

  return (
    <Modal isOpen={true} onClose={onClose}>
      <div className="bg-background rounded-lg shadow-xl w-[600px] max-w-[90vw] max-h-[90vh] overflow-y-auto border border-border">
        {/* Header */}
        <div className="sticky top-0 bg-background border-b border-border p-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-semibold">Éditer l'élément</h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Fermer">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          {/* URL Field */}
          <div>
            <label htmlFor="edit-url" className="block text-sm font-medium mb-2">
              URL {item.type === "video" ? "de la vidéo" : "de l'image"}
            </label>
            <Input
              id="edit-url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder={
                item.type === "video"
                  ? "https://youtube.com/watch?v=..."
                  : "https://example.com/image.jpg"
              }
            />
            <p className="text-xs text-foreground-secondary mt-1">
              {item.type === "video"
                ? "Vous pouvez changer l'URL de la vidéo YouTube ou Google Drive"
                : "Vous pouvez changer l'URL de l'image"}
            </p>
          </div>

          {/* Name Field */}
          <div>
            <label htmlFor="edit-name" className="block text-sm font-medium mb-2">
              Nom
            </label>
            <Input
              id="edit-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nom de l'élément"
            />
          </div>

          {/* Description Field */}
          <div>
            <Textarea
              id="edit-description"
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Description de l'élément"
              rows={3}
            />
          </div>

          {/* Tags Field */}
          <div>
            <label htmlFor="edit-tags" className="block text-sm font-medium mb-2">
              Tags (séparés par des virgules)
            </label>
            <Input
              id="edit-tags"
              value={tags}
              onChange={(e) => setTags(e.target.value)}
              placeholder="tag1, tag2, tag3"
            />
          </div>

          {/* Preview */}
          <div>
            <label className="block text-sm font-medium mb-2">Aperçu</label>
            <div className="border border-border rounded-lg overflow-hidden">
              {item.type === "video" ? (
                <div className="w-full aspect-video bg-black flex items-center justify-center text-white">
                  <div className="text-center">
                    <p className="text-sm mb-1">Vidéo:</p>
                    <p className="text-xs text-white/70 truncate max-w-md px-4">
                      {url}
                    </p>
                  </div>
                </div>
              ) : (
                <img
                  src={url}
                  alt={name || "Preview"}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    e.currentTarget.src =
                      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Crect fill='%23ddd' width='100' height='100'/%3E%3Ctext x='50' y='50' text-anchor='middle' dy='.3em' fill='%23999'%3EErreur%3C/text%3E%3C/svg%3E";
                  }}
                />
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-background border-t border-border p-4 flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Annuler
          </Button>
          <Button onClick={handleSave}>
            <Save className="w-4 h-4 mr-2" />
            Enregistrer
          </Button>
        </div>
      </div>
    </Modal>
  );
}
