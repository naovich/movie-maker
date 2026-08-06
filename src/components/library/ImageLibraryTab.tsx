import { Image as ImageIcon, Search } from "lucide-react";
import type { LibraryItem } from "../../../type/library";
import { Button, Card, Input } from "../ui";

interface ImageLibraryTabProps {
  images: LibraryItem[];
  allTags: string[];
  selectedTags: string[];
  searchQuery: string;
  selectedValue?: string;
  selectedUrls: string[];
  multiple: boolean;
  onSearchChange: (value: string) => void;
  onToggleTag: (tag: string) => void;
  onView: (item: LibraryItem) => void;
  onSelect: (item: LibraryItem) => void;
  onClearSelection: () => void;
  onConfirmMultiple: () => void;
}

export default function ImageLibraryTab({
  images,
  allTags,
  selectedTags,
  searchQuery,
  selectedValue,
  selectedUrls,
  multiple,
  onSearchChange,
  onToggleTag,
  onView,
  onSelect,
  onClearSelection,
  onConfirmMultiple,
}: Readonly<ImageLibraryTabProps>) {
  return (
    <div className="space-y-4">
      <div className="space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
          <Input
            value={searchQuery}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Rechercher une image..."
            className="pl-10"
          />
        </div>
        {allTags.length > 0 && (
          <div>
            <div className="text-sm font-medium mb-2 block">Filtrer par tags</div>
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  aria-pressed={selectedTags.includes(tag)}
                  onClick={() => onToggleTag(tag)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedTags.includes(tag)
                      ? "bg-primary text-primary-foreground"
                      : "bg-background-secondary hover:bg-background-tertiary"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {!images.length ? (
        <div className="text-center py-12">
          <ImageIcon className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <p className="text-foreground-secondary">Aucune image trouvée</p>
          <p className="text-sm text-foreground-tertiary mt-1">
            Ajoutez des images depuis l’onglet « Ajouter depuis URL ».
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {images.map((item) => {
            const isSelected = multiple
              ? selectedUrls.includes(item.url)
              : selectedValue === item.url;
            return (
              <Card
                key={item.id}
                className={`overflow-hidden hover:ring-2 hover:ring-primary transition-all group ${
                  isSelected ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="aspect-square bg-background-secondary relative">
                  <button
                    type="button"
                    onClick={() => onView(item)}
                    className="w-full h-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                  >
                    <img
                      src={item.url}
                      alt={item.name || "Contenu de la bibliothèque"}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button
                      size="sm"
                      variant="primary"
                      onClick={(event) => {
                        event.stopPropagation();
                        onSelect(item);
                      }}
                    >
                      {isSelected ? "Sélectionné" : "Sélectionner"}
                    </Button>
                  </div>
                  {isSelected && (
                    <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center shadow-lg">
                      ✓
                    </div>
                  )}
                </div>
                <div className="p-2">
                  <p className="text-xs font-medium truncate">{item.name}</p>
                  {!!item.tags.length && (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span key={tag} className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] rounded">
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 2 && (
                        <span className="px-1.5 py-0.5 bg-background-secondary text-[10px] rounded">
                          +{item.tags.length - 2}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {multiple && selectedUrls.length > 0 && (
        <div className="sticky bottom-0 bg-background border-t border-border p-4 flex justify-between items-center">
          <span className="text-sm text-foreground-secondary">
            {selectedUrls.length} image{selectedUrls.length > 1 ? "s" : ""} sélectionnée
            {selectedUrls.length > 1 ? "s" : ""}
          </span>
          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClearSelection}>Tout désélectionner</Button>
            <Button onClick={onConfirmMultiple}>Confirmer ({selectedUrls.length})</Button>
          </div>
        </div>
      )}
    </div>
  );
}
