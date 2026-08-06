import { Edit, Film, Library as LibraryIcon, Trash2 } from "lucide-react";
import type { LibraryItem } from "../../../type/library";
import { Button, Card } from "../ui";

interface LibraryItemsViewProps {
  items: LibraryItem[];
  hasProjectItems: boolean;
  viewMode: "grid" | "list";
  onView: (item: LibraryItem) => void;
  onEdit: (item: LibraryItem) => void;
  onDelete: (itemId: string) => void;
}

const getVideoSourceLabel = (url: string): string => {
  if (url.includes("youtube.com")) return "YouTube";
  if (url.includes("drive.google.com")) return "Google Drive";
  return "Vidéo";
};

const Tags = ({ item, limit }: Readonly<{ item: LibraryItem; limit?: number }>) => {
  const tags = limit ? item.tags.slice(0, limit) : item.tags;
  return item.tags.length ? (
    <div className="flex flex-wrap gap-1 mt-2">
      {tags.map((tag) => (
        <span key={tag} className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded">
          {tag}
        </span>
      ))}
      {limit && item.tags.length > limit && (
        <span className="px-2 py-0.5 bg-background-secondary text-xs rounded">
          +{item.tags.length - limit}
        </span>
      )}
    </div>
  ) : null;
};

const MediaThumbnail = ({ item, compact = false }: Readonly<{ item: LibraryItem; compact?: boolean }>) =>
  item.type === "video" ? (
    <div className="w-full h-full flex items-center justify-center bg-black relative">
      <Film className={compact ? "w-8 h-8 text-primary" : "w-12 h-12 text-primary"} />
      {!compact && (
        <div className="absolute bottom-2 left-2 right-2 text-xs text-white bg-black/60 p-1 rounded truncate">
          {getVideoSourceLabel(item.url)}
        </div>
      )}
    </div>
  ) : (
    <img src={item.url} alt={item.name || "Image"} className="w-full h-full object-cover" />
  );

const ItemActions = ({ item, onEdit, onDelete }: Readonly<Pick<LibraryItemsViewProps, "onEdit" | "onDelete"> & { item: LibraryItem }>) => (
  <div className="flex gap-2">
    <Button
      size="sm"
      variant="secondary"
      aria-label={`Modifier ${item.name ?? "le média"}`}
      onClick={(event) => {
        event.stopPropagation();
        onEdit(item);
      }}
    >
      <Edit className="w-4 h-4" />
    </Button>
    <Button
      size="sm"
      variant="destructive"
      aria-label={`Supprimer ${item.name ?? "le média"}`}
      onClick={(event) => {
        event.stopPropagation();
        onDelete(item.id);
      }}
    >
      <Trash2 className="w-4 h-4" />
    </Button>
  </div>
);

export default function LibraryItemsView({
  items,
  hasProjectItems,
  viewMode,
  onView,
  onEdit,
  onDelete,
}: Readonly<LibraryItemsViewProps>) {
  if (!items.length && hasProjectItems) {
    return (
      <div className="text-center py-12">
        <LibraryIcon className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
        <p className="text-foreground-secondary">Aucun résultat trouvé</p>
      </div>
    );
  }

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {items.map((item) => (
          <Card
            key={item.id}
            className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all group"
            onClick={() => onView(item)}
          >
            <div className="aspect-square bg-background-secondary relative">
              <MediaThumbnail item={item} />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <ItemActions item={item} onEdit={onEdit} onDelete={onDelete} />
              </div>
            </div>
            <div className="p-3">
              <p className="text-sm font-medium truncate">{item.name}</p>
              <Tags item={item} limit={2} />
            </div>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {items.map((item) => (
        <Card
          key={item.id}
          className="p-4 cursor-pointer hover:bg-background-secondary transition-colors"
          onClick={() => onView(item)}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-background-secondary rounded overflow-hidden flex-shrink-0">
              <MediaThumbnail item={item} compact />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{item.name}</p>
              {item.description && (
                <p className="text-sm text-foreground-secondary truncate">{item.description}</p>
              )}
              <Tags item={item} />
            </div>
            <ItemActions item={item} onEdit={onEdit} onDelete={onDelete} />
          </div>
        </Card>
      ))}
    </div>
  );
}
