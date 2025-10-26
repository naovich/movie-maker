import { useState } from "react";
import {
  Upload,
  Search,
  Grid3x3,
  List,
  Tag,
  Plus,
  Library as LibraryIcon,
  Trash2,
  Edit,
} from "lucide-react";
import { Button, Input, Card, ImageViewer } from "../components/ui";
import ImagePicker from "../components/library/ImagePicker";
import { useLibraryStore } from "../stores/libraryStore";
import type { LibraryItem } from "../../type/library";

export default function LibraryPage() {
  const {
    items,
    deleteItem,
    updateItem,
    getFilteredItems,
    getAllTags,
    viewMode,
    setViewMode,
  } = useLibraryStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<"all" | "image" | "video">(
    "all",
  );
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [showAddImageModal, setShowAddImageModal] = useState(false);
  const [showReplaceImageModal, setShowReplaceImageModal] = useState(false);
  const [itemToReplace, setItemToReplace] = useState<LibraryItem | null>(null);

  // State pour le viewer d'images
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerImageUrl, setViewerImageUrl] = useState<string>("");
  const [viewerImageName, setViewerImageName] = useState<string>("");

  // Filtrer les items
  const filteredItems = getFilteredItems().filter((item) => {
    if (selectedType !== "all" && item.type !== selectedType) return false;

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      const matchesQuery =
        item.name?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query) ||
        item.tags.some((tag) => tag.toLowerCase().includes(query));
      if (!matchesQuery) return false;
    }

    if (selectedTags.length > 0) {
      const hasTags = selectedTags.every((tag) => item.tags.includes(tag));
      if (!hasTags) return false;
    }

    return true;
  });

  const allTags = getAllTags();

  const toggleTagFilter = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  const handleAddImage = (_url: string, _itemId?: string) => {
    // L'image a déjà été ajoutée par ImagePicker
    // On ferme simplement le modal
    setShowAddImageModal(false);
  };

  const handleReplaceImage = (newUrl: string, _newItemId?: string) => {
    if (!itemToReplace) return;

    // Mettre à jour l'URL de l'item existant (ne pas créer un nouveau)
    updateItem(itemToReplace.id, { url: newUrl });

    setShowReplaceImageModal(false);
    setItemToReplace(null);
  };

  const handleOpenReplaceModal = (item: LibraryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setItemToReplace(item);
    setShowReplaceImageModal(true);
  };

  const handleDelete = (itemId: string) => {
    if (confirm("Êtes-vous sûr de vouloir supprimer cet élément ?")) {
      deleteItem(itemId);
      if (selectedItem?.id === itemId) {
        setSelectedItem(null);
      }
    }
  };

  const handleViewImage = (item: LibraryItem) => {
    setViewerImageUrl(item.url);
    setViewerImageName(item.name || "Image");
    setViewerOpen(true);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <LibraryIcon className="w-8 h-8" />
              Bibliothèque
            </h1>
            <p className="text-foreground-secondary mt-1">
              Gérez vos images et vidéos pour vos projets
            </p>
          </div>

          <div className="flex gap-2">
            <Button onClick={() => setShowAddImageModal(true)}>
              <Plus className="w-4 h-4" />
              Ajouter des images
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <Card className="p-4">
            <div className="text-2xl font-bold text-foreground">
              {items.length}
            </div>
            <div className="text-sm text-foreground-secondary">Total</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-foreground">
              {items.filter((i) => i.type === "image").length}
            </div>
            <div className="text-sm text-foreground-secondary">Images</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-foreground">
              {items.filter((i) => i.type === "video").length}
            </div>
            <div className="text-sm text-foreground-secondary">Vidéos</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-foreground">
              {allTags.length}
            </div>
            <div className="text-sm text-foreground-secondary">Tags</div>
          </Card>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-background-elevated rounded-lg p-4 mb-6 space-y-4">
        <div className="flex items-center gap-4 flex-wrap">
          {/* Search */}
          <div className="flex-1 min-w-[300px] relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher..."
              className="pl-10"
            />
          </div>

          {/* Type filter */}
          <div className="flex gap-2">
            <Button
              variant={selectedType === "all" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setSelectedType("all")}
            >
              Tout
            </Button>
            <Button
              variant={selectedType === "image" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setSelectedType("image")}
            >
              Images
            </Button>
            <Button
              variant={selectedType === "video" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setSelectedType("video")}
            >
              Vidéos
            </Button>
          </div>

          {/* View mode */}
          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setViewMode("list")}
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Tags filter */}
        {allTags.length > 0 && (
          <div>
            <label className="text-sm font-medium mb-2 block flex items-center gap-2">
              <Tag className="w-4 h-4" />
              Filtrer par tags
            </label>
            <div className="flex flex-wrap gap-2">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTagFilter(tag)}
                  className={`px-3 py-1 rounded-full text-sm transition-colors ${
                    selectedTags.includes(tag)
                      ? "bg-primary text-primary-foreground"
                      : "bg-background-secondary hover:bg-background-tertiary"
                  }`}
                >
                  {tag}
                </button>
              ))}
              {selectedTags.length > 0 && (
                <button
                  onClick={() => setSelectedTags([])}
                  className="px-3 py-1 rounded-full text-sm bg-destructive/10 text-destructive hover:bg-destructive/20"
                >
                  Effacer les filtres
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Empty State */}
      {items.length === 0 && (
        <div className="border-2 border-dashed border-border rounded-lg p-12 text-center mb-6">
          <Upload className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <h3 className="text-lg font-semibold mb-2">
            Aucune image dans la bibliothèque
          </h3>
          <p className="text-foreground-secondary mb-4">
            Ajoutez vos premières images via upload ou URL
          </p>
          <Button onClick={() => setShowAddImageModal(true)}>
            <Plus className="w-4 h-4" />
            Ajouter des images
          </Button>
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {filteredItems.length === 0 && items.length > 0 ? (
          <div className="text-center py-12">
            <LibraryIcon className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
            <p className="text-foreground-secondary">Aucun résultat trouvé</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all group"
                onClick={() => handleViewImage(item)}
              >
                <div className="aspect-square bg-background-secondary relative">
                  <img
                    src={item.url}
                    alt={item.name || "Image"}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => handleOpenReplaceModal(item, e)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
                <div className="p-3">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  {item.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {item.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {item.tags.length > 2 && (
                        <span className="px-2 py-0.5 bg-background-secondary text-xs rounded">
                          +{item.tags.length - 2}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="p-4 cursor-pointer hover:bg-background-secondary transition-colors"
                onClick={() => handleViewImage(item)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-background-secondary rounded overflow-hidden flex-shrink-0">
                    <img
                      src={item.url}
                      alt={item.name || "Image"}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.name}</p>
                    {item.description && (
                      <p className="text-sm text-foreground-secondary truncate">
                        {item.description}
                      </p>
                    )}
                    {item.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => handleOpenReplaceModal(item, e)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Detail Panel - à implémenter si besoin */}

      {/* Image Viewer Modal */}
      {viewerOpen && (
        <ImageViewer
          imageUrl={viewerImageUrl}
          imageName={viewerImageName}
          onClose={() => setViewerOpen(false)}
        />
      )}

      {/* Add Image Modal - Seulement Upload et URL (pas Bibliothèque) */}
      {showAddImageModal && (
        <ImagePicker
          onChange={handleAddImage}
          onClose={() => setShowAddImageModal(false)}
          filterType="image"
          hideLibraryTab={true}
        />
      )}

      {/* Replace Image Modal - Tous les onglets (Bibliothèque + Upload + URL) */}
      {showReplaceImageModal && itemToReplace && (
        <ImagePicker
          value={itemToReplace.url}
          onChange={handleReplaceImage}
          onClose={() => {
            setShowReplaceImageModal(false);
            setItemToReplace(null);
          }}
          filterType="image"
          hideLibraryTab={false}
          disableAutoAdd={true}
        />
      )}
    </div>
  );
}
