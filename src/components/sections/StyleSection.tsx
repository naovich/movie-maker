import {
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui";
import { Palette } from "lucide-react";
import type { ArtisticStyleType, AspectRatioType } from "../../../type/image";

interface StyleSectionProps {
  artisticStyle?: ArtisticStyleType;
  aspectRatio?: AspectRatioType;
  colorGrading: string;
  onArtisticStyleChange: (value?: ArtisticStyleType) => void;
  onAspectRatioChange: (value?: AspectRatioType) => void;
  onColorGradingChange: (value: string) => void;
}

export default function StyleSection({
  artisticStyle,
  aspectRatio,
  colorGrading,
  onArtisticStyleChange,
  onAspectRatioChange,
  onColorGradingChange,
}: StyleSectionProps) {
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Palette className="w-5 h-5 text-purple-500" />
        Style Artistique & Format
      </h3>
      <div className="space-y-3">
        <div className="form-group">
          <label className="form-label">Style artistique</label>
          <Select
            value={artisticStyle || "unspecified"}
            onValueChange={(v) =>
              onArtisticStyleChange(
                v === "unspecified" ? undefined : (v as ArtisticStyleType),
              )
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="photorealistic">Photoréaliste</SelectItem>
              <SelectItem value="cinematic">Cinématique</SelectItem>
              <SelectItem value="illustration">Illustration</SelectItem>
              <SelectItem value="anime">Anime</SelectItem>
              <SelectItem value="cartoon">Cartoon</SelectItem>
              <SelectItem value="3d_render">Rendu 3D</SelectItem>
              <SelectItem value="oil_painting">Peinture à l'huile</SelectItem>
              <SelectItem value="watercolor">Aquarelle</SelectItem>
              <SelectItem value="sketch">Esquisse</SelectItem>
              <SelectItem value="comic_book">Bande dessinée</SelectItem>
              <SelectItem value="pixel_art">Pixel art</SelectItem>
              <SelectItem value="low_poly">Low poly</SelectItem>
              <SelectItem value="isometric">Isométrique</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Aspect Ratio</label>
          <Select
            value={aspectRatio || "unspecified"}
            onValueChange={(v) =>
              onAspectRatioChange(
                v === "unspecified" ? undefined : (v as AspectRatioType),
              )
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="1:1">1:1 (Carré)</SelectItem>
              <SelectItem value="4:3">4:3 (Standard)</SelectItem>
              <SelectItem value="16:9">16:9 (Widescreen)</SelectItem>
              <SelectItem value="21:9">21:9 (Ultra-wide)</SelectItem>
              <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
              <SelectItem value="2.35:1">2.35:1 (Cinémascope)</SelectItem>
              <SelectItem value="3:2">3:2 (Photo)</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Étalonnage / Color Grading</label>
          <Select value={colorGrading} onValueChange={onColorGradingChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="cinematic_teal_orange">
                Cinematic teal/orange
              </SelectItem>
              <SelectItem value="vintage_film">Vintage film</SelectItem>
              <SelectItem value="bleach_bypass">Bleach bypass</SelectItem>
              <SelectItem value="monochrome_noir">Monochrome noir</SelectItem>
              <SelectItem value="sepia">Sepia</SelectItem>
              <SelectItem value="vibrant_saturated">Vibrant saturé</SelectItem>
              <SelectItem value="muted_desaturated">Désaturé</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
