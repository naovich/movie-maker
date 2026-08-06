import { X, ZoomIn, ZoomOut, Download } from "lucide-react";
import { useState } from "react";
import { Button } from "./index";
import { useModalAccessibility } from "../../hooks/useModalAccessibility";

interface ImageViewerProps {
  imageUrl: string;
  imageName?: string;
  onClose: () => void;
}

export default function ImageViewer({
  imageUrl,
  imageName,
  onClose,
}: ImageViewerProps) {
  const [zoom, setZoom] = useState(1);
  const dialogRef = useModalAccessibility<HTMLDivElement>(true, onClose);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = imageUrl;
    link.download = imageName || "image";
    link.click();
  };

  const handleBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={imageName ? `Aperçu de ${imageName}` : "Aperçu de l’image"}
      tabIndex={-1}
      className="fixed inset-0 bg-black/90 z-50 flex items-start justify-center p-4 pt-20 overflow-auto"
      onClick={handleBackgroundClick}
    >
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 p-4 flex items-center justify-between bg-gradient-to-b from-black/50 to-transparent z-10">
        <div className="text-white">
          {imageName && <h3 className="font-semibold">{imageName}</h3>}
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleZoomOut}
            aria-label="Zoom arrière"
            disabled={zoom <= 0.5}
            className="text-white hover:bg-white/20"
          >
            <ZoomOut className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleZoomIn}
            aria-label="Zoom avant"
            disabled={zoom >= 3}
            className="text-white hover:bg-white/20"
          >
            <ZoomIn className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDownload}
            aria-label="Télécharger l’image"
            className="text-white hover:bg-white/20"
          >
            <Download className="w-5 h-5" />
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

      {/* Image */}
      <div className="relative w-full">
        <img
          src={imageUrl}
          alt={imageName || "Image"}
          className="w-full h-auto object-cover object-top transition-transform duration-200"
          style={{ transform: `scale(${zoom})`, transformOrigin: "top center" }}
        />
      </div>

      {/* Zoom indicator */}
      <div className="fixed bottom-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm z-10">
        {Math.round(zoom * 100)}%
      </div>
    </div>
  );
}
