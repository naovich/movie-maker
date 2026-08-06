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
  Film,
} from "lucide-react";
import { Button, Input, Card, ImageViewer, VideoViewer } from "../components/ui";
import ImagePicker from "../components/library/ImagePicker";
import EditItemModal from "../components/library/EditItemModal";
import { useLibraryStore } from "../stores/libraryStore";
import { useProjectStore } from "../stores/projectStore";
import type { LibraryItem } from "../../type/library";
import { ProjectLifecycleService } from "../services/projectLifecycle";
import { useToastStore } from "../stores/toastStore";
import { useConfirmDialog } from "../hooks/useConfirmDialog";

export default function LibraryPage() {
  const items = useLibraryStore((state) => state.items);
  const updateItem = useLibraryStore((state) => state.updateItem);
  const getAllTags = useLibraryStore((state) => state.getAllTags);
  const viewMode = useLibraryStore((state) => state.viewMode);
  const setViewMode = useLibraryStore((state) => state.setViewMode);
  const currentProject = useProjectStore((state) => state.currentProject);
  const addToast = useToastStore((state) => state.addToast);
  const { requestConfirmation, confirmationDialog } = useConfirmDialog();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<"all" | "image" | "video">(
    "all",
  );
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [showAddImageModal, setShowAddImageModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [itemToEdit, setItemToEdit] = useState<LibraryItem | null>(null);

  // State pour le viewer d'images
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerImageUrl, setViewerImageUrl] = useState<string>("");
  const [viewerImageName, setViewerImageName] = useState<string>("");

  // State pour le viewer de vidéos
  const [videoViewerOpen, setVideoViewerOpen] = useState(false);
  const [videoViewerUrl, setVideoViewerUrl] = useState<string>("");
  const [videoViewerName, setVideoViewerName] = useState<string>("");

  // Filtrer les items par projet actuel d'abord
  const projectItems = currentProject
    ? items.filter((item) => item.projectId === currentProject.id)
    : items;

  // Puis appliquer les autres filtres
  const filteredItems = projectItems.filter((item) => {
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

  const handleOpenEditModal = (item: LibraryItem, e: React.MouseEvent) => {
    e.stopPropagation();
    setItemToEdit(item);
    setShowEditModal(true);
  };

  const handleSaveEdit = (updates: Partial<LibraryItem>) => {
    if (!itemToEdit) return;
    updateItem(itemToEdit.id, updates);
    setShowEditModal(false);
    setItemToEdit(null);
  };

  const handleDelete = (itemId: string) => {
    requestConfirmation(
      {
        title: "Supprimer le média",
        description: "Ce média sera supprimé définitivement s’il n’est utilisé nulle part.",
      },
      () => {
      try {
        ProjectLifecycleService.deleteMedia(itemId);
        if (selectedItem?.id === itemId) setSelectedItem(null);
      } catch (error) {
        addToast({
          type: "error",
          message: error instanceof Error ? error.message : "Suppression impossible",
        });
      }
      },
    );
  };

  const handleViewImage = (item: LibraryItem) => {
    if (item.type === "video") {
      setVideoViewerUrl(item.url);
      setVideoViewerName(item.name || "Video");
      setVideoViewerOpen(true);
    } else {
      setViewerImageUrl(item.url);
      setViewerImageName(item.name || "Image");
      setViewerOpen(true);
    }
  };

  const getVideoSourceLabel = (url: string): string => {
    if (url.includes('youtube.com')) {
      return 'YouTube';
    }
    if (url.includes('drive.google.com')) {
      return 'Google Drive';
    }
    return 'Vidéo';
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
              {projectItems.length}
            </div>
            <div className="text-sm text-foreground-secondary">Total</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-foreground">
              {projectItems.filter((i) => i.type === "image").length}
            </div>
            <div className="text-sm text-foreground-secondary">Images</div>
          </Card>
          <Card className="p-4">
            <div className="text-2xl font-bold text-foreground">
              {projectItems.filter((i) => i.type === "video").length}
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
              aria-label="Vue en grille"
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === "list" ? "primary" : "secondary"}
              size="sm"
              onClick={() => setViewMode("list")}
              aria-label="Vue en liste"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Tags filter */}
        {allTags.length > 0 && (
          <div>
            <label className="text-sm font-medium mb-2  flex items-center gap-2">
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
      {projectItems.length === 0 && (
        <div className="border-2 border-dashed border-border rounded-lg p-12 text-center mb-6">
          <Upload className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <h3 className="text-lg font-semibold mb-2">
            Aucune image dans la bibliothèque
          </h3>
          <p className="text-foreground-secondary mb-4">
            {currentProject
              ? "Ajoutez vos premières images à ce projet via upload ou URL"
              : "Sélectionnez un projet pour commencer"}
          </p>
          {currentProject && (
            <Button onClick={() => setShowAddImageModal(true)}>
              <Plus className="w-4 h-4" />
              Ajouter des images
            </Button>
          )}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {renderContent()}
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

      {/* Video Viewer Modal */}
      {videoViewerOpen && (
        <VideoViewer
          videoUrl={videoViewerUrl}
          videoName={videoViewerName}
          onClose={() => setVideoViewerOpen(false)}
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

      {/* Edit Item Modal - Éditer URL, nom, description, tags */}
      {showEditModal && itemToEdit && (
        <EditItemModal
          item={itemToEdit}
          onSave={handleSaveEdit}
          onClose={() => {
            setShowEditModal(false);
            setItemToEdit(null);
          }}
        />
      )}
      {confirmationDialog}
    </div>
  );

  function renderContent() {
    // No results found
    if (filteredItems.length === 0 && projectItems.length > 0) {
      return (
        <div className="text-center py-12">
          <LibraryIcon className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <p className="text-foreground-secondary">Aucun résultat trouvé</p>
        </div>
      );
    }

    // Grid view
    if (viewMode === "grid") {
      return (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredItems.map((item) => (
              <Card
                key={item.id}
                className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all group"
                onClick={() => handleViewImage(item)}
              >
                <div className="aspect-square bg-background-secondary relative">
                  {item.type === "video" ? (
                    <div className="w-full h-full flex items-center justify-center bg-black">
                      <Film className="w-12 h-12 text-primary" />
                      <div className="absolute bottom-2 left-2 right-2 text-xs text-white bg-black/60 p-1 rounded truncate">
                        {getVideoSourceLabel(item.url)}
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item.url}
                      alt={item.name || "Image"}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={(e) => handleOpenEditModal(item, e)}
                      aria-label={`Modifier ${item.name ?? "le média"}`}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      aria-label={`Supprimer ${item.name ?? "le média"}`}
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
      );
    }

    // List view
    return (
      <div className="space-y-2">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className="p-4 cursor-pointer hover:bg-background-secondary transition-colors"
            onClick={() => handleViewImage(item)}
          >
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-background-secondary rounded overflow-hidden flex-shrink-0">
                {item.type === "video" ? (
                  <div className="w-full h-full flex items-center justify-center bg-black">
                    <Film className="w-8 h-8 text-primary" />
                  </div>
                ) : (
                  <img
                    src={item.url}
                    alt={item.name || "Image"}
                    className="w-full h-full object-cover"
                  />
                )}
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
                  onClick={(e) => handleOpenEditModal(item, e)}
                  aria-label={`Modifier ${item.name ?? "le média"}`}
                >
                  <Edit className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  aria-label={`Supprimer ${item.name ?? "le média"}`}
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
    );
  }
}
