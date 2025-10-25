import { useState, useRef } from "react";
import { X, Upload, Link as LinkIcon, Film } from "lucide-react";
import { Button, Input, Card } from "../ui";
import { useLibraryStore } from "../../stores/libraryStore";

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
}: VideoPickerProps) {
  const { addItem } = useLibraryStore();
  const [activeTab, setActiveTab] = useState<"upload" | "url">("upload");
  const [urlInput, setUrlInput] = useState(value || "");
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Convertir l'URL YouTube en format embed si nécessaire
  const getEmbedUrl = (url: string): string => {
    const trimmedUrl = url.trim();

    // Détecter les URLs YouTube (plusieurs formats possibles)
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = trimmedUrl.match(youtubeRegex);

    if (match && match[1]) {
      // Convertir en URL embed YouTube
      return `https://www.youtube.com/embed/${match[1]}`;
    }

    // Si ce n'est pas YouTube, retourner l'URL telle quelle
    return trimmedUrl;
  };

  // Déterminer si c'est une URL YouTube embed ou vidéo directe
  const isYouTubeEmbed = (url: string) => {
    return url.includes('youtube.com/embed/');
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
        // Ajouter la vidéo à la bibliothèque
        itemId = addItem({
          type: "video",
          url: embedUrl,
          name: urlInput.includes('youtube.com') ? "Vidéo YouTube" : "Vidéo externe",
          tags: [],
          source: "imported",
        });
      }

      onChange(embedUrl, itemId);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <Film className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Sélectionner une vidéo</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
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
                    {isYouTubeEmbed(value) ? (
                      <iframe
                        src={value}
                        className="w-full aspect-video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title="YouTube video preview"
                      />
                    ) : (
                      <video
                        src={value}
                        className="w-full max-h-96 object-contain bg-black"
                        controls
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "url" && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">
                  URL de la vidéo
                </label>
                <Input
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://youtube.com/watch?v=... ou https://example.com/video.mp4"
                  className="w-full"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      handleUrlSubmit();
                    }
                  }}
                />
                <p className="text-xs text-foreground-secondary mt-2">
                  Entrez l'URL d'une vidéo (YouTube, Vimeo, MP4, etc.)
                </p>
              </div>

              <Button onClick={handleUrlSubmit} className="w-full">
                Utiliser cette URL
              </Button>

              {urlInput && (
                <div className="mt-6">
                  <p className="text-sm font-medium mb-2">Prévisualisation:</p>
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    {isYouTubeEmbed(getEmbedUrl(urlInput)) ? (
                      <iframe
                        src={getEmbedUrl(urlInput)}
                        className="w-full aspect-video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        title="YouTube video preview"
                      />
                    ) : (
                      <video
                        src={urlInput}
                        className="w-full max-h-96 object-contain bg-black"
                        controls
                      />
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border flex justify-end gap-3">
          <Button variant="outline" onClick={onClose}>
            Annuler
          </Button>
        </div>
      </Card>
    </div>
  );
}
