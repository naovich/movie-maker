import { useState, useRef } from "react";
import {
  Upload,
  Search,
  Grid3x3,
  List,
  Filter,
  Tag,
  X,
  Plus,
  Library as LibraryIcon,
  Trash2,
  Link as LinkIcon,
} from "lucide-react";
import { Button, Input, Card, ImageViewer } from "../components/ui";
import { useLibraryStore } from "../stores/libraryStore";
import { useStoryboardStore } from "../stores/storyboardStore";
import type { LibraryItem } from "../../type/library";

export default function LibraryPage() {
  const {
    items,
    addItem,
    deleteItem,
    getFilteredItems,
    getAllTags,
    viewMode,
    setViewMode,
    setFilters,
    filters,
    linkCharacter,
    linkLocation,
  } = useLibraryStore();

  const { characters, locations } = useStoryboardStore();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<"all" | "image" | "video">(
    "all",
  );
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);

  // State pour le viewer d'images
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerImageUrl, setViewerImageUrl] = useState<string>("");
  const [viewerImageName, setViewerImageName] = useState<string>("");

  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    Array.from(files).forEach((file) => {
      // Créer une URL temporaire pour la prévisualisation
      const url = URL.createObjectURL(file);

      // Ajouter à la bibliothèque
      addItem({
        type: "image",
        url, // URL temporaire (sera remplacée par l'URL du serveur plus tard)
        name: file.name.replace(/\.[^/.]+$/, ""), // Nom du fichier sans extension
        tags: [],
        source: "imported",
      });
    });

    // Réinitialiser l'input
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const files = e.dataTransfer.files;

    if (files && files.length > 0) {
      const input = fileInputRef.current;
      if (input) {
        input.files = files;
        handleFileSelect({ target: input } as any);
      }
    }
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
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              className="hidden"
              onChange={handleFileSelect}
            />
            <Button onClick={() => fileInputRef.current?.click()}>
              <Upload className="w-4 h-4" />
              Uploader des images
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
              variant={selectedType === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("all")}
            >
              Tout
            </Button>
            <Button
              variant={selectedType === "image" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("image")}
            >
              Images
            </Button>
            <Button
              variant={selectedType === "video" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("video")}
            >
              Vidéos
            </Button>
          </div>

          {/* View mode */}
          <div className="flex gap-2">
            <Button
              variant={viewMode === "grid" ? "default" : "outline"}
              size="sm"
              onClick={() => setViewMode("grid")}
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "outline"}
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

      {/* Upload Zone (Drag & Drop) */}
      {items.length === 0 && (
        <div
          className="border-2 border-dashed border-border rounded-lg p-12 text-center mb-6"
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <Upload className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <h3 className="text-lg font-semibold mb-2">
            Aucune image dans la bibliothèque
          </h3>
          <p className="text-foreground-secondary mb-4">
            Glissez-déposez des images ici ou cliquez sur le bouton ci-dessous
          </p>
          <Button onClick={() => fileInputRef.current?.click()}>
            <Upload className="w-4 h-4" />
            Uploader des images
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
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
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
    </div>
  );
}
