/**
 * ImagePicker Component
 *
 * Note: S2301 (boolean parameter anti-pattern) is intentionally ignored here.
 * The 'multiple' prop is a valid React pattern for supporting single and multi-selection modes.
 * Splitting this into two separate components would lead to significant code duplication.
 */
import { useState } from "react";
import {
  X,
  Image as ImageIcon,
} from "lucide-react";
import { Button, ImageViewer } from "../ui";
import { useLibraryStore } from "../../stores/libraryStore";
import { useProjectStore } from "../../stores/projectStore";
import type { LibraryItem } from "../../../type/library";
import { useModalAccessibility } from "../../hooks/useModalAccessibility";
import ImageLibraryTab from "./ImageLibraryTab";
import ImageUploadTab from "./ImageUploadTab";
import ImageUrlTab from "./ImageUrlTab";

interface ImagePickerProps {
  value?: string; // URL de l'image sélectionnée
  onChange: (url: string, itemId?: string) => void;
  onClose: () => void;
  characterId?: string; // Pour lier automatiquement l'image au personnage
  locationId?: string; // Pour lier automatiquement l'image au lieu
  filterType?: "image"; // Pour filtrer uniquement les images
  excludedUrls?: string[]; // URLs à masquer (déjà utilisées)
  multiple?: boolean; // Permettre la sélection multiple
  onMultipleChange?: (urls: string[], itemIds?: string[]) => void; // Callback pour la sélection multiple avec IDs
  hideLibraryTab?: boolean; // Masquer l'onglet Bibliothèque (afficher seulement Upload et URL)
  disableAutoAdd?: boolean; // Désactiver l'ajout automatique à la bibliothèque (pour mode remplacement)
}

export default function ImagePicker({
  value,
  onChange,
  onClose,
  characterId,
  locationId,
  filterType = "image",
  excludedUrls = [],
  multiple = false,
  onMultipleChange,
  hideLibraryTab = false,
  disableAutoAdd = false,
}: Readonly<ImagePickerProps>) {
  const dialogRef = useModalAccessibility<HTMLDivElement>(true, onClose);
  const items = useLibraryStore((state) => state.items);
  const getAllTags = useLibraryStore((state) => state.getAllTags);
  const currentProject = useProjectStore((state) => state.currentProject);
  const [activeTab, setActiveTab] = useState<"library" | "upload" | "url">(
    hideLibraryTab ? "upload" : "library",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedUrls, setSelectedUrls] = useState<string[]>([]); // Pour la sélection multiple
  const [selectedIds, setSelectedIds] = useState<string[]>([]); // IDs des images sélectionnées

  // State pour le viewer d'images
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerImageUrl, setViewerImageUrl] = useState<string>("");
  const [viewerImageName, setViewerImageName] = useState<string>("");

  // Classes CSS réutilisables
  const TAB_BUTTON_BASE = "px-4 py-2 rounded-t-md text-sm font-medium transition-colors";
  const TAB_BUTTON_ACTIVE = "bg-primary text-primary-foreground";
  const TAB_BUTTON_INACTIVE = "bg-background-secondary hover:bg-background-tertiary";

  // Filtrer les images
  const filteredImages = items.filter((item) => {
    if (item.type !== filterType) return false;

    // Exclure les URLs déjà utilisées
    if (excludedUrls.includes(item.url)) return false;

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

    // Afficher toutes les images non liées + les images liées au personnage/lieu actuel
    // Ne pas afficher les images liées à d'autres personnages/lieux
    if (characterId && item.characterId && item.characterId !== characterId)
      return false;
    if (locationId && item.locationId && item.locationId !== locationId)
      return false;

    return true;
  });

  const allTags = getAllTags();

  // Separate methods instead of using boolean parameter (S2301)
  const handleSelectSingleImage = (item: LibraryItem) => {
    onChange(item.url, item.id);
    onClose();
  };

  const handleToggleMultipleImage = (item: LibraryItem) => {
    const isSelected = selectedUrls.includes(item.url);

    setSelectedUrls((prev) =>
      isSelected
        ? prev.filter((url) => url !== item.url)
        : [...prev, item.url],
    );

    setSelectedIds((prev) =>
      isSelected
        ? prev.filter((id) => id !== item.id)
        : [...prev, item.id],
    );
  };

  // Delegate to appropriate method based on mode
  const handleSelectImage = multiple ? handleToggleMultipleImage : handleSelectSingleImage;

  const handleConfirmMultiple = () => {
    if (onMultipleChange && selectedUrls.length > 0) {
      onMultipleChange(selectedUrls, selectedIds);
      onClose();
    }
  };

  const handleViewImage = (item: LibraryItem) => {
    setViewerImageUrl(item.url);
    setViewerImageName(item.name || "Image");
    setViewerOpen(true);
  };

  const toggleTagFilter = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // Separate file selection handlers (S2301)
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Sélectionner une image"
        tabIndex={-1}
        className="p-4 bg-background rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="border-b border-border flex items-center justify-between">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ImageIcon className="w-6 h-6" />
            Sélectionner une image
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Fermer">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-4 pt-4 border-b border-border">
          {!hideLibraryTab && (
            <button
              type="button"
              onClick={() => setActiveTab("library")}
              className={`${TAB_BUTTON_BASE} ${
                activeTab === "library" ? TAB_BUTTON_ACTIVE : TAB_BUTTON_INACTIVE
              }`}
            >
              Bibliothèque ({filteredImages.length})
            </button>
          )}
          <button
            type="button"
            onClick={() => setActiveTab("upload")}
            className={`${TAB_BUTTON_BASE} ${
              activeTab === "upload" ? TAB_BUTTON_ACTIVE : TAB_BUTTON_INACTIVE
            }`}
          >
            Upload depuis ordinateur
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("url")}
            className={`${TAB_BUTTON_BASE} ${
              activeTab === "url" ? TAB_BUTTON_ACTIVE : TAB_BUTTON_INACTIVE
            }`}
          >
            Ajouter depuis URL
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4">
          {activeTab === "library" && (
            <ImageLibraryTab
              images={filteredImages}
              allTags={allTags}
              selectedTags={selectedTags}
              searchQuery={searchQuery}
              selectedValue={value}
              selectedUrls={selectedUrls}
              multiple={multiple}
              onSearchChange={setSearchQuery}
              onToggleTag={toggleTagFilter}
              onView={handleViewImage}
              onSelect={handleSelectImage}
              onClearSelection={() => {
                setSelectedUrls([]);
                setSelectedIds([]);
              }}
              onConfirmMultiple={handleConfirmMultiple}
            />
          )}

          {/* Upload Tab */}
          {activeTab === "upload" && (
            <ImageUploadTab
              multiple={multiple}
              disableAutoAdd={disableAutoAdd}
              characterId={characterId}
              locationId={locationId}
              projectId={currentProject?.id}
              onSingleComplete={onChange}
              onMultipleComplete={onMultipleChange}
              onClose={onClose}
            />
          )}

          {/* URL Tab */}
          {activeTab === "url" && (
            <ImageUrlTab
              disableAutoAdd={disableAutoAdd}
              characterId={characterId}
              locationId={locationId}
              projectId={currentProject?.id}
              onComplete={onChange}
              onClose={onClose}
            />
          )}
        </div>
      </div>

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
