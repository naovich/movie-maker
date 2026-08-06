import { X, ExternalLink } from "lucide-react";
import { Button } from "./index";
import { useModalAccessibility } from "../../hooks/useModalAccessibility";

interface VideoViewerProps {
  videoUrl: string;
  videoName?: string;
  onClose: () => void;
}

export default function VideoViewer({
  videoUrl,
  videoName,
  onClose,
}: VideoViewerProps) {
  const dialogRef = useModalAccessibility<HTMLDivElement>(true, onClose);
  // Convert YouTube/Google Drive URLs to embed format
  const getEmbedUrl = (url: string): string => {
    // YouTube
    if (url.includes('youtube.com/watch')) {
      const videoId = new URL(url).searchParams.get('v');
      return `https://www.youtube.com/embed/${videoId}`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1].split('?')[0];
      return `https://www.youtube.com/embed/${videoId}`;
    }

    // Google Drive
    if (url.includes('drive.google.com')) {
      const fileIdMatch = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (fileIdMatch) {
        return `https://drive.google.com/file/d/${fileIdMatch[1]}/preview`;
      }
    }

    // Return original URL if not YouTube or Google Drive
    return url;
  };

  const embedUrl = getEmbedUrl(videoUrl);

  const handleOpenInNewTab = () => {
    window.open(videoUrl, '_blank');
  };

  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const getVideoType = (url: string): string => {
    if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube';
    if (url.includes('drive.google.com')) return 'Google Drive';
    return 'Vidéo';
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={videoName ? `Aperçu de ${videoName}` : "Aperçu de la vidéo"}
      tabIndex={-1}
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
      onClick={handleBackgroundClick}
    >
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 p-4 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent z-10">
        <div className="text-white">
          {videoName && <h3 className="font-semibold">{videoName}</h3>}
          <p className="text-sm text-white/70">{getVideoType(videoUrl)}</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleOpenInNewTab}
            aria-label="Ouvrir la vidéo dans un nouvel onglet"
            className="text-white hover:bg-white/20"
          >
            <ExternalLink className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            aria-label="Fermer l’aperçu"
            className="text-white hover:bg-white/20"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Video */}
      <div className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden">
        <iframe
          src={embedUrl}
          title={videoName || "Video"}
          className="w-full h-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}
