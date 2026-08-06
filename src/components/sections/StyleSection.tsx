import {
  Card,
  Select,
  SelectContent,
  OptionItems,
  SelectTrigger,
  SelectValue,
} from "../ui";
import { Palette } from "lucide-react";
import type { ArtisticStyleType, AspectRatioType } from "../../../type/image";
import {
  ARTISTIC_STYLE_OPTIONS,
  ASPECT_RATIO_OPTIONS,
  COLOR_GRADING_OPTIONS,
} from "../../data/domainOptions";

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
          <div className="form-label">Style artistique</div>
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
              <OptionItems options={ARTISTIC_STYLE_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Aspect Ratio</div>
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
              <OptionItems options={ASPECT_RATIO_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Étalonnage / Color Grading</div>
          <Select value={colorGrading} onValueChange={onColorGradingChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={COLOR_GRADING_OPTIONS} />
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
