/**
 * ImagePicker Component
 *
 * Note: S2301 (boolean parameter anti-pattern) is intentionally ignored here.
 * The 'multiple' prop is a valid React pattern for supporting single and multi-selection modes.
 * Splitting this into two separate components would lead to significant code duplication.
 */
import { useState, useRef } from "react";
import {
  X,
  Upload,
  Search,
  Image as ImageIcon,
  Plus,
} from "lucide-react";
import { Button, Input, Card, ImageViewer } from "../ui";
import { useLibraryStore } from "../../stores/libraryStore";
import { useProjectStore } from "../../stores/projectStore";
import type { LibraryItem } from "../../../type/library";
import { useModalAccessibility } from "../../hooks/useModalAccessibility";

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
  const addItem = useLibraryStore((state) => state.addItem);
  const getAllTags = useLibraryStore((state) => state.getAllTags);
  const currentProject = useProjectStore((state) => state.currentProject);
  const [activeTab, setActiveTab] = useState<"library" | "upload" | "url">(
    hideLibraryTab ? "upload" : "library",
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newImageName, setNewImageName] = useState("");
  const [newImageTags, setNewImageTags] = useState<string[]>([]);
  const [newTagInput, setNewTagInput] = useState("");
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [uploadPreviewUrl, setUploadPreviewUrl] = useState<string>("");
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]); // Pour l'upload multiple
  const [uploadPreviewUrls, setUploadPreviewUrls] = useState<string[]>([]); // URLs multiples
  const [selectedUrls, setSelectedUrls] = useState<string[]>([]); // Pour la sélection multiple
  const [selectedIds, setSelectedIds] = useState<string[]>([]); // IDs des images sélectionnées
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleUploadFromUrl = () => {
    if (!newImageUrl.trim()) return;

    let addedItemId: string | undefined;

    // Ajouter à la bibliothèque uniquement si ce n'est pas en mode remplacement
    if (!disableAutoAdd) {
      // addItem retourne maintenant l'ID de l'item créé
      addedItemId = addItem({
        type: "image",
        url: newImageUrl,
        name: newImageName || "Image sans nom",
        tags: newImageTags,
        source: "imported",
        characterId,
        locationId,
        projectId: currentProject?.id,
      });
    }

    onChange(newImageUrl, addedItemId);
    onClose();
  };

  const handleAddTag = () => {
    if (newTagInput.trim() && !newImageTags.includes(newTagInput.trim())) {
      setNewImageTags([...newImageTags, newTagInput.trim()]);
      setNewTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setNewImageTags(newImageTags.filter((t) => t !== tag));
  };

  const toggleTagFilter = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter((t) => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  // Separate file selection handlers (S2301)
  const handleSelectSingleFile = (files: FileList) => {
    const file = files[0];
    setUploadedFile(file);
    setNewImageName(file.name.replace(/\.[^/.]+$/, ""));
    const url = URL.createObjectURL(file);
    setUploadPreviewUrl(url);
  };

  const handleSelectMultipleFiles = (files: FileList) => {
    const filesArray = Array.from(files);
    setUploadedFiles(filesArray);
    const urls = filesArray.map((file) => URL.createObjectURL(file));
    setUploadPreviewUrls(urls);
  };

  // Delegate to appropriate file handler based on mode
  const processFiles = multiple ? handleSelectMultipleFiles : handleSelectSingleFile;

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    processFiles(files);
  };

  // Separate upload handlers (S2301)
  const handleUploadSingleFile = () => {
    if (!uploadedFile || !uploadPreviewUrl) return;

    let addedItemId: string | undefined;

    // Ajouter à la bibliothèque uniquement si ce n'est pas en mode remplacement
    if (!disableAutoAdd) {
      addedItemId = addItem({
        type: "image",
        url: uploadPreviewUrl, // URL temporaire (blob)
        name: newImageName || uploadedFile.name.replace(/\.[^/.]+$/, ""),
        tags: newImageTags,
        source: "imported",
        characterId,
        locationId,
        projectId: currentProject?.id,
      });
    }

    onChange(uploadPreviewUrl, addedItemId);
    onClose();
  };

  const handleUploadMultipleFiles = () => {
    if (uploadedFiles.length === 0 || uploadPreviewUrls.length === 0) return;

    const uploadedUrls: string[] = [];
    const uploadedItemIds: string[] = [];

    for (const [index, file] of uploadedFiles.entries()) {
      const url = uploadPreviewUrls[index];
      let addedItemId: string | undefined;

      // Ajouter à la bibliothèque uniquement si ce n'est pas en mode remplacement
      if (!disableAutoAdd) {
        addedItemId = addItem({
          type: "image",
          url,
          name: file.name.replace(/\.[^/.]+$/, ""),
          tags: newImageTags,
          source: "imported",
          characterId,
          locationId,
          projectId: currentProject?.id,
        });
      }

      uploadedUrls.push(url);
      if (addedItemId) {
        uploadedItemIds.push(addedItemId);
      }
    }

    if (onMultipleChange) {
      onMultipleChange(uploadedUrls, uploadedItemIds);
    }
    onClose();
  };

  // Delegate to appropriate upload handler based on mode
  const handleUploadFromFile = multiple ? handleUploadMultipleFiles : handleUploadSingleFile;

  // Handler for removing uploaded file at index (S2004)
  const handleRemoveUploadedFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, i) => i !== index));
    setUploadPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  // Handler for clearing single uploaded file (S2004)
  const handleClearSingleUpload = () => {
    setUploadedFile(null);
    setUploadPreviewUrl("");
    setNewImageName("");
    setNewImageTags([]);
  };

  // Handler for clearing all uploaded files (S2004)
  const handleClearAllUploads = () => {
    setUploadedFiles([]);
    setUploadPreviewUrls([]);
  };

  // Handler for clicking browse button (S2004)
  const handleBrowseClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  // Handler for clicking file input area (S2004)
  const handleFileInputAreaClick = () => {
    fileInputRef.current?.click();
  };

  // Handler for Enter key on tag input (S2004)
  const handleTagInputKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddTag();
    }
  };

  // Handler for clicking selection button (S2004)
  const handleSelectionButtonClick = (e: React.MouseEvent, item: LibraryItem) => {
    e.stopPropagation();
    handleSelectImage(item);
  };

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
            <div className="space-y-4">
              {/* Filtres */}
              <div className="space-y-3">
                {/* Recherche */}
                <div className="relative">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher une image..."
                    className="pl-10"
                  />
                </div>

                {/* Tags */}
                {allTags.length > 0 && (
                  <div>
                    <div className="text-sm font-medium mb-2 block">
                      Filtrer par tags
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {allTags.map((tag) => (
                        <button
                          key={tag}
                          type="button"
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
                    </div>
                  </div>
                )}
              </div>

              {/* Grille d'images */}
              {filteredImages.length === 0 ? (
                <div className="text-center py-12">
                  <ImageIcon className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
                  <p className="text-foreground-secondary">
                    Aucune image trouvée
                  </p>
                  <p className="text-sm text-foreground-tertiary mt-1">
                    Ajoutez des images depuis l'onglet "Ajouter depuis URL"
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {filteredImages.map((item) => {
                    const isSelected = multiple
                      ? selectedUrls.includes(item.url)
                      : value === item.url;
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
                            onClick={() => handleViewImage(item)}
                            className="w-full h-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                          >
                            <img
                              src={item.url}
                              alt={item.name || "Contenu de la bibliothèque"}
                              className="w-full h-full object-cover"
                            />
                          </button>
                          {/* Bouton pour sélectionner l'image */}
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                            <Button
                              size="sm"
                              variant="primary"
                              onClick={(e) => handleSelectionButtonClick(e, item)}
                            >
                              {isSelected ? "Sélectionné" : "Sélectionner"}
                            </Button>
                          </div>
                          {/* Checkmark pour la sélection */}
                          {isSelected && (
                            <div className="absolute top-2 right-2 bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center shadow-lg">
                              ✓
                            </div>
                          )}
                        </div>
                        <div className="p-2">
                          <p className="text-xs font-medium truncate">
                            {item.name}
                          </p>
                          {item.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1 mt-1">
                              {item.tags.slice(0, 2).map((tag) => (
                                <span
                                  key={tag}
                                  className="px-1.5 py-0.5 bg-primary/10 text-primary text-[10px] rounded"
                                >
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

              {/* Bouton de confirmation en mode multiple */}
              {multiple && selectedUrls.length > 0 && (
                <div className="sticky bottom-0 bg-background border-t border-border p-4 flex justify-between items-center">
                  <span className="text-sm text-foreground-secondary">
                    {selectedUrls.length} image
                    {selectedUrls.length > 1 ? "s" : ""} sélectionnée
                    {selectedUrls.length > 1 ? "s" : ""}
                  </span>
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      onClick={() => {
                        setSelectedUrls([]);
                        setSelectedIds([]);
                      }}
                    >
                      Tout déselectionner
                    </Button>
                    <Button onClick={handleConfirmMultiple}>
                      Confirmer ({selectedUrls.length})
                    </Button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "upload" && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple={multiple}
                className="hidden"
                onChange={handleFileSelect}
              />

              {(() => {
                // No files uploaded yet - show upload area
                if (!uploadedFile && uploadedFiles.length === 0) {
                  return (
                    <button
                      type="button"
                      className="border-2 border-dashed border-border rounded-lg p-12 text-center cursor-pointer hover:bg-background-secondary transition-colors w-full bg-transparent"
                      onClick={handleFileInputAreaClick}
                    >
                      <Upload className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
                      <h3 className="text-lg font-semibold mb-2">
                        {multiple ? "Choisir des images" : "Choisir une image"}
                      </h3>
                      <p className="text-foreground-secondary mb-4">
                        {multiple
                          ? "Cliquez pour sélectionner plusieurs images depuis votre ordinateur"
                          : "Cliquez pour sélectionner une image depuis votre ordinateur"}
                      </p>
                      <Button onClick={handleBrowseClick}>
                        <Upload className="w-4 h-4" />
                        Parcourir
                      </Button>
                    </button>
                  );
                }

                // Multiple files uploaded - show grid
                if (multiple && uploadedFiles.length > 0) {
                  return (
                /* Mode upload multiple : afficher une grille */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold">
                      {uploadedFiles.length} fichiers sélectionnés
                    </h3>
                    <Button
                      variant="ghost"
                      onClick={handleClearAllUploads}
                    >
                      <X className="w-4 h-4" />
                      Tout retirer
                    </Button>
                  </div>

                  {/* Grille de prévisualisation */}
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {uploadPreviewUrls.map((url, index) => (
                      <div
                        key={url}
                        className="relative rounded-lg overflow-hidden border border-border group"
                      >
                        <img
                          src={url}
                          alt={`Aperçu ${index + 1}`}
                          className="w-full h-32 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleRemoveUploadedFile(index)}
                            aria-label={`Retirer l’image ${index + 1}`}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                        <p className="p-2 text-xs truncate bg-background">
                          {uploadedFiles[index].name}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tags communs pour toutes les images */}
                  <div>
                    <div className="form-label mb-2 block">
                      Tags (appliqués à toutes les images)
                    </div>
                    <div className="space-y-2">
                      {newImageTags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {newImageTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() => handleRemoveTag(tag)}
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
                          value={newTagInput}
                          onChange={(e) => setNewTagInput(e.target.value)}
                          onKeyDown={handleTagInputKeyDown}
                          placeholder="Ajouter un tag..."
                        />
                        <Button onClick={handleAddTag} aria-label="Ajouter le tag">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-4">
                    <Button variant="ghost" onClick={onClose}>
                      Annuler
                    </Button>
                    <Button onClick={handleUploadFromFile}>
                      Ajouter {uploadedFiles.length} images à la bibliothèque
                    </Button>
                  </div>
                </div>
                  );
                }

                // Single file uploaded - show simple form
                return (
                  <div className="space-y-4">
                  {/* Prévisualisation */}
                  {uploadPreviewUrl && (
                    <div>
                      <div className="form-label mb-2 block">
                        Prévisualisation
                      </div>
                      <div className="rounded-lg overflow-hidden border border-border bg-background-secondary relative">
                        <img
                          src={uploadPreviewUrl}
                          alt="Prévisualisation"
                          className="w-full max-h-64 object-contain"
                        />
                        <button
                          type="button"
                          onClick={handleClearSingleUpload}
                          aria-label="Retirer l’image sélectionnée"
                          className="absolute top-2 right-2 p-2 bg-destructive text-destructive-foreground rounded hover:bg-destructive/90"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  )}

                  <Input
                    label="Nom (optionnel)"
                    value={newImageName}
                    onChange={(e) => setNewImageName(e.target.value)}
                    placeholder={uploadedFile?.name.replace(/\.[^/.]+$/, "") || "Nom de l'image"}
                  />

                  {/* Tags */}
                  <div>
                    <div className="form-label mb-2 block">Tags</div>
                    <div className="space-y-2">
                      {newImageTags.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {newImageTags.map((tag) => (
                            <span
                              key={tag}
                              className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded"
                            >
                              {tag}
                              <button
                                type="button"
                                onClick={() => handleRemoveTag(tag)}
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
                          value={newTagInput}
                          onChange={(e) => setNewTagInput(e.target.value)}
                          onKeyDown={handleTagInputKeyDown}
                          placeholder="Ajouter un tag..."
                        />
                        <Button onClick={handleAddTag} aria-label="Ajouter le tag">
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-2 justify-end pt-4">
                    <Button variant="ghost" onClick={onClose}>
                      Annuler
                    </Button>
                    <Button onClick={handleUploadFromFile}>
                      Ajouter à la bibliothèque
                    </Button>
                  </div>
                </div>
                );
              })()}
            </div>
          )}

          {activeTab === "url" && (
            <div className="space-y-4 max-w-2xl mx-auto">
              <div className="space-y-4">
                <Input
                  label="URL de l'image *"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://example.com/image.jpg"
                />

                <Input
                  label="Nom (optionnel)"
                  value={newImageName}
                  onChange={(e) => setNewImageName(e.target.value)}
                  placeholder="Mon image"
                />

                {/* Tags */}
                <div>
                  <div className="form-label mb-2 block">Tags</div>
                  <div className="space-y-2">
                    {newImageTags.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {newImageTags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-sm rounded"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(tag)}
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
                        value={newTagInput}
                        onChange={(e) => setNewTagInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            handleAddTag();
                          }
                        }}
                        placeholder="Ajouter un tag..."
                      />
                      <Button onClick={handleAddTag} aria-label="Ajouter le tag">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Prévisualisation */}
                {newImageUrl && (
                  <div>
                    <div className="form-label mb-2 block">
                      Prévisualisation
                    </div>
                    <div className="rounded-lg overflow-hidden border border-border bg-background-secondary">
                      <img
                        src={newImageUrl}
                        alt="Prévisualisation"
                        className="w-full max-h-64 object-contain"
                        onError={(e) => {
                          e.currentTarget.src = "";
                          e.currentTarget.alt = "Image invalide";
                        }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button variant="ghost" onClick={onClose}>
                  Annuler
                </Button>
                <Button
                  onClick={handleUploadFromUrl}
                  disabled={!newImageUrl.trim()}
                >
                  Ajouter à la bibliothèque
                </Button>
              </div>
            </div>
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
