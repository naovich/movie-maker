import { useState } from "react";
import {
  Button,
  Input,
  Textarea,
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Badge,
} from "../components/ui";
import { Play, Upload, X } from "lucide-react";

type VideoMode =
  | "text-to-video"
  | "image-to-video-start"
  | "image-to-video-end"
  | "image-to-video-interpolation";

export default function VideosPage() {
  const [mode, setMode] = useState<VideoMode>("text-to-video");
  const [prompt, setPrompt] = useState("");
  const [duration, setDuration] = useState("5");
  const [fps, setFps] = useState("24");
  const [model, setModel] = useState("");
  const [startImage, setStartImage] = useState<string | null>(null);
  const [endImage, setEndImage] = useState<string | null>(null);

  const handleModeChange = (newMode: VideoMode) => {
    setMode(newMode);
    // Reset images when changing mode
    if (newMode === "text-to-video") {
      setStartImage(null);
      setEndImage(null);
    } else if (
      newMode === "image-to-video-start" ||
      newMode === "image-to-video-end"
    ) {
      setEndImage(null);
    }
  };

  const handleGenerate = () => {
    console.log("Génération de vidéo avec:", {
      mode,
      prompt,
      duration,
      fps,
      model,
      startImage,
      endImage,
    });
    // TODO: Intégration avec le store et l'API
  };

  const imageCount =
    mode === "text-to-video"
      ? 0
      : mode === "image-to-video-interpolation"
        ? 2
        : 1;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground">
          Création de Vidéos
        </h2>
        <p className="text-sm text-foreground-secondary mt-1">
          Générez des vidéos à partir de texte ou d'images (0, 1 ou 2 images)
        </p>
      </div>

      {/* Mode selection */}
      <Card className="mb-6">
        <h3 className="font-semibold mb-3 text-foreground">
          Mode de génération
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          <button
            onClick={() => handleModeChange("text-to-video")}
            className={`p-4 border-2 rounded-md transition-all ${
              mode === "text-to-video"
                ? "border-primary bg-primary-light"
                : "border-border hover:border-border-hover"
            }`}
          >
            <div className="font-medium text-sm mb-1">Texte vers Vidéo</div>
            <div className="text-xs text-foreground-secondary">0 image</div>
            <Badge variant="secondary" className="mt-2">
              Text-to-video
            </Badge>
          </button>

          <button
            onClick={() => handleModeChange("image-to-video-start")}
            className={`p-4 border-2 rounded-md transition-all ${
              mode === "image-to-video-start"
                ? "border-primary bg-primary-light"
                : "border-border hover:border-border-hover"
            }`}
          >
            <div className="font-medium text-sm mb-1">Image de départ</div>
            <div className="text-xs text-foreground-secondary">
              1 image (début)
            </div>
            <Badge variant="secondary" className="mt-2">
              Image-to-video
            </Badge>
          </button>

          <button
            onClick={() => handleModeChange("image-to-video-end")}
            className={`p-4 border-2 rounded-md transition-all ${
              mode === "image-to-video-end"
                ? "border-primary bg-primary-light"
                : "border-border hover:border-border-hover"
            }`}
          >
            <div className="font-medium text-sm mb-1">Image de fin</div>
            <div className="text-xs text-foreground-secondary">
              1 image (fin)
            </div>
            <Badge variant="secondary" className="mt-2">
              Image-to-video
            </Badge>
          </button>

          <button
            onClick={() => handleModeChange("image-to-video-interpolation")}
            className={`p-4 border-2 rounded-md transition-all ${
              mode === "image-to-video-interpolation"
                ? "border-primary bg-primary-light"
                : "border-border hover:border-border-hover"
            }`}
          >
            <div className="font-medium text-sm mb-1">Interpolation</div>
            <div className="text-xs text-foreground-secondary">
              2 images (début + fin)
            </div>
            <Badge variant="secondary" className="mt-2">
              Interpolation
            </Badge>
          </button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulaire principal */}
        <div className="lg:col-span-2 space-y-6">
          {/* Image uploads based on mode */}
          {imageCount > 0 && (
            <Card>
              <h3 className="font-semibold mb-4 text-foreground">
                {imageCount === 1 ? "Image" : "Images"} requise
                {imageCount > 1 ? "s" : ""}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {(mode === "image-to-video-start" ||
                  mode === "image-to-video-interpolation") && (
                  <div>
                    <label className="form-label">Image de départ</label>
                    <div className="drag-zone aspect-video flex flex-col items-center justify-center">
                      {startImage ? (
                        <div className="relative w-full h-full">
                          <img
                            src={startImage}
                            alt="Start"
                            className="w-full h-full object-cover rounded-md"
                          />
                          <button
                            onClick={() => setStartImage(null)}
                            className="absolute top-2 right-2 bg-error text-error-foreground p-1 rounded-full"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-foreground-tertiary mb-2" />
                          <p className="text-sm text-foreground-secondary">
                            Glissez ou cliquez
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                )}

                {(mode === "image-to-video-end" ||
                  mode === "image-to-video-interpolation") && (
                  <div>
                    <label className="form-label">Image de fin</label>
                    <div className="drag-zone aspect-video flex flex-col items-center justify-center">
                      {endImage ? (
                        <div className="relative w-full h-full">
                          <img
                            src={endImage}
                            alt="End"
                            className="w-full h-full object-cover rounded-md"
                          />
                          <button
                            onClick={() => setEndImage(null)}
                            className="absolute top-2 right-2 bg-error text-error-foreground p-1 rounded-full"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-foreground-tertiary mb-2" />
                          <p className="text-sm text-foreground-secondary">
                            Glissez ou cliquez
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </Card>
          )}

          {/* Prompt and settings */}
          <Card>
            <div className="space-y-4">
              <div>
                <label className="form-label">
                  Description de la vidéo (Prompt)
                </label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Décrivez la vidéo que vous souhaitez générer... Ex: A camera slowly panning across a beautiful landscape, cinematic lighting"
                  className="min-h-[100px]"
                />
                <span className="form-hint">
                  {mode === "text-to-video"
                    ? "Décrivez le mouvement et l'action de la vidéo"
                    : "Décrivez le mouvement entre les images"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Durée (secondes)</label>
                  <Select value={duration} onValueChange={setDuration}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="3">3 secondes</SelectItem>
                      <SelectItem value="5">5 secondes</SelectItem>
                      <SelectItem value="10">10 secondes</SelectItem>
                      <SelectItem value="15">15 secondes</SelectItem>
                      <SelectItem value="30">30 secondes</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <label className="form-label">FPS</label>
                  <Select value={fps} onValueChange={setFps}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="24">24 FPS</SelectItem>
                      <SelectItem value="30">30 FPS</SelectItem>
                      <SelectItem value="60">60 FPS</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Modèle d'IA</label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un modèle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="runway-gen2">Runway Gen-2</SelectItem>
                    <SelectItem value="pika">Pika Labs</SelectItem>
                    <SelectItem value="stable-video">
                      Stable Video Diffusion
                    </SelectItem>
                    <SelectItem value="luma">Luma Dream Machine</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="primary"
                  onClick={handleGenerate}
                  disabled={
                    !prompt ||
                    !model ||
                    (imageCount === 1 && !startImage && !endImage) ||
                    (imageCount === 2 && (!startImage || !endImage))
                  }
                >
                  <Play className="w-4 h-4" />
                  Générer la vidéo
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => {
                    setPrompt("");
                    setStartImage(null);
                    setEndImage(null);
                  }}
                >
                  Réinitialiser
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Panneau latéral - Info */}
        <div className="lg:col-span-1">
          <Card>
            <h3 className="font-semibold mb-4 text-foreground">
              Configuration
            </h3>

            <div className="space-y-3 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-foreground-secondary">Mode:</span>
                <span className="text-foreground font-medium">
                  {imageCount} image{imageCount > 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground-secondary">Durée:</span>
                <span className="text-foreground font-medium">{duration}s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground-secondary">FPS:</span>
                <span className="text-foreground font-medium">{fps}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground-secondary">Modèle:</span>
                <span className="text-foreground font-medium">
                  {model || "Non sélectionné"}
                </span>
              </div>
            </div>

            <div className="bg-primary-light border border-primary/20 rounded-md p-3">
              <h4 className="font-medium text-sm text-primary mb-2">
                Mode {imageCount} image{imageCount > 1 ? "s" : ""}
              </h4>
              <p className="text-xs text-foreground-secondary">
                {mode === "text-to-video" &&
                  "Génération complète à partir du prompt uniquement"}
                {mode === "image-to-video-start" &&
                  "L'image de départ sera utilisée comme première frame"}
                {mode === "image-to-video-end" &&
                  "L'image de fin sera utilisée comme dernière frame"}
                {mode === "image-to-video-interpolation" &&
                  "La vidéo sera générée en interpolant entre les deux images"}
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
