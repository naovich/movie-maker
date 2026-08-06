import { useState, useRef } from "react";
import { X, Upload, Link as LinkIcon, Film } from "lucide-react";
import { Button, Input, Card } from "../ui";
import { useLibraryStore } from "../../stores/libraryStore";
import { useProjectStore } from "../../stores/projectStore";
import { useModalAccessibility } from "../../hooks/useModalAccessibility";

interface VideoPickerProps {
  value?: string; // URL de la vidéo sélectionnée
  onChange: (url: string, itemId?: string) => void;
  onClose: () => void;
  disableAutoAdd?: boolean; // Désactiver l'ajout automatique à la bibliothèque
}

export default function VideoPicker({
  value,
  onChange,
  onClose,
  disableAutoAdd = false,
}: Readonly<VideoPickerProps>) {
  const dialogRef = useModalAccessibility<HTMLDivElement>(true, onClose);
  const addItem = useLibraryStore((state) => state.addItem);
  const currentProject = useProjectStore((state) => state.currentProject);
  const [activeTab, setActiveTab] = useState<"upload" | "url">("upload");
  const [urlInput, setUrlInput] = useState(value || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Convertir l'URL en format embed si nécessaire
  const getEmbedUrl = (url: string): string => {
    const trimmedUrl = url.trim();

    // Détecter les URLs YouTube (plusieurs formats possibles)
    let youtubeId: string | null = null;
    
    // Format youtu.be/VIDEO_ID
    const shortMatch = /youtu\.be\/([^"&?/\s]{11})/.exec(trimmedUrl);
    if (shortMatch) {
      youtubeId = shortMatch[1];
    } else {
      // Format youtube.com avec paramètre v=
      const paramMatch = /[?&]v=([^"&?/\s]{11})/.exec(trimmedUrl);
      if (paramMatch) {
        youtubeId = paramMatch[1];
      }
    }

    if (youtubeId) {
      // Convertir en URL embed YouTube
      return `https://www.youtube.com/embed/${youtubeId}`;
    }

    // Détecter les URLs Google Drive
    // Formats supportés:
    // - https://drive.google.com/file/d/FILE_ID/view
    // - https://drive.google.com/file/d/FILE_ID/view?usp=sharing
    // - https://drive.google.com/open?id=FILE_ID
    const driveRegex = /drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/;
    const driveMatch = driveRegex.exec(trimmedUrl);

    if (driveMatch?.[1]) {
      // Convertir en URL preview Google Drive
      return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
    }

    // Si ce n'est ni YouTube ni Google Drive, retourner l'URL telle quelle
    return trimmedUrl;
  };

  // Déterminer si c'est une URL embed (YouTube, Google Drive, etc.)
  const isEmbedUrl = (url: string) => {
    return url.includes('youtube.com/embed/') || url.includes('drive.google.com/file/d/');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);

      let itemId: string | undefined;
      if (!disableAutoAdd) {
        // Ajouter la vidéo à la bibliothèque
        itemId = addItem({
          type: "video",
          url,
          name: file.name.replace(/\.[^/.]+$/, ""),
          tags: [],
          source: "imported",
          projectId: currentProject?.id,
        });
      }

      onChange(url, itemId);
    }
  };

  const handleUrlSubmit = () => {
    if (urlInput.trim()) {
      const embedUrl = getEmbedUrl(urlInput);

      let itemId: string | undefined;
      if (!disableAutoAdd) {
        // Déterminer le nom selon la source
        let videoName = "Vidéo externe";
        if (urlInput.includes('youtube.com') || urlInput.includes('youtu.be')) {
          videoName = "Vidéo YouTube";
        } else if (urlInput.includes('drive.google.com')) {
          videoName = "Vidéo Google Drive";
        }

        // Ajouter la vidéo à la bibliothèque
        itemId = addItem({
          type: "video",
          url: embedUrl,
          name: videoName,
          tags: [],
          source: "imported",
          projectId: currentProject?.id,
        });
      }

      onChange(embedUrl, itemId);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Sélectionner une vidéo"
        tabIndex={-1}
        className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <Film className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Sélectionner une vidéo</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="Fermer">
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-border bg-background-secondary">
          <button
            onClick={() => setActiveTab("upload")}
            className={`flex-1 px-6 py-3 font-medium transition-colors ${
              activeTab === "upload"
                ? "bg-background border-b-2 border-primary text-foreground"
                : "text-foreground-secondary hover:text-foreground"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Upload className="w-4 h-4" />
              <span>Upload</span>
            </div>
          </button>
          <button
            onClick={() => setActiveTab("url")}
            className={`flex-1 px-6 py-3 font-medium transition-colors ${
              activeTab === "url"
                ? "bg-background border-b-2 border-primary text-foreground"
                : "text-foreground-secondary hover:text-foreground"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <LinkIcon className="w-4 h-4" />
              <span>URL</span>
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "upload" && (
            <div className="space-y-4">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileUpload}
                className="hidden"
              />

              <div className="text-center">
                <Button
                  size="lg"
                  variant="secondary"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full h-48 border-2 border-dashed hover:border-primary transition-colors"
                >
                  <div className="flex flex-col items-center gap-3">
                    <Upload className="w-12 h-12 text-foreground-secondary" />
                    <div>
                      <p className="text-lg font-medium">
                        Cliquez pour uploader une vidéo
                      </p>
                      <p className="text-sm text-foreground-secondary">
                        Formats supportés: MP4, MOV, AVI, WebM, etc.
                      </p>
                    </div>
                  </div>
                </Button>
              </div>

              {value && (
                <div className="mt-6">
                  <p className="text-sm font-medium mb-2">Vidéo actuelle:</p>
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    {isEmbedUrl(value) ? (
                      <iframe
                        src={value}
                        className="w-full aspect-video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title="Video preview"
                      />
                    ) : (
                      <video
                        src={value}
                        className="w-full max-h-96 object-contain bg-black"
                        controls
                      >
                        <track kind="captions" />
                      </video>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "url" && (
            <div className="space-y-4">
              <div>
                <div className="block text-sm font-medium mb-2">
                  URL de la vidéo
                </div>
                <Input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://youtube.com/watch?v=... ou https://drive.google.com/file/d/..."
                  className="w-full"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleUrlSubmit();
                    }
                  }}
                />
                <p className="text-xs text-foreground-secondary mt-2">
                  Supporté : YouTube, Google Drive, liens directs (MP4, WebM, etc.)
                </p>
              </div>

              <Button onClick={handleUrlSubmit} className="w-full">
                Utiliser cette URL
              </Button>

              {urlInput && (
                <div className="mt-6">
                  <p className="text-sm font-medium mb-2">Prévisualisation:</p>
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    {isEmbedUrl(getEmbedUrl(urlInput)) ? (
                      <iframe
                        src={getEmbedUrl(urlInput)}
                        className="w-full aspect-video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title="Video preview"
                      />
                    ) : (
                      <video
                        src={urlInput}
                        className="w-full max-h-96 object-contain bg-black"
                        controls
                      >
                        <track kind="captions" />
                      </video>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border flex justify-end gap-3">
          <Button variant="secondary" onClick={onClose}>
            Annuler
          </Button>
        </div>
      </Card>
    </div>
  );
}
