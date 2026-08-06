import {
  Card,
  Select,
  SelectContent,
  OptionItems,
  SelectTrigger,
  SelectValue,
  Input,
} from "../ui";
import { Cloud } from "lucide-react";
import type {
  Environment,
  WeatherType,
  SeasonType,
  AtmosphereType,
} from "../../../type/environment";
import {
  ATMOSPHERE_OPTIONS,
  SEASON_OPTIONS,
  WEATHER_OPTIONS,
} from "../../data/domainOptions";

interface EnvironmentSectionProps {
  environment: Environment;
  onWeatherChange: (value?: WeatherType) => void;
  onSeasonChange: (value?: SeasonType) => void;
  onAtmosphereChange: (value?: AtmosphereType) => void;
  onColorPaletteChange: (value?: string) => void;
}

export default function EnvironmentSection({
  environment,
  onWeatherChange,
  onSeasonChange,
  onAtmosphereChange,
  onColorPaletteChange,
}: EnvironmentSectionProps) {
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Cloud className="w-5 h-5 text-sky-500" />
        Environnement
      </h3>
      <div className="space-y-3">
        <div className="form-group">
          <div className="form-label">Météo</div>
          <Select
            value={environment.weather || "unspecified"}
            onValueChange={(v) =>
              onWeatherChange(
                v === "unspecified" ? undefined : (v as WeatherType),
              )
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={WEATHER_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Saison</div>
          <Select
            value={environment.season || "unspecified"}
            onValueChange={(v) =>
              onSeasonChange(
                v === "unspecified" ? undefined : (v as SeasonType),
              )
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={SEASON_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Atmosphère</div>
          <Select
            value={environment.atmosphere || "unspecified"}
            onValueChange={(v) =>
              onAtmosphereChange(
                v === "unspecified" ? undefined : (v as AtmosphereType),
              )
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={ATMOSPHERE_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Color Palette</div>
          <Input
            value={environment.colorPalette || ""}
            onChange={(e) => onColorPaletteChange(e.target.value || undefined)}
            placeholder="Ex: blue and orange, warm tones, pastel colors..."
          />
        </div>
      </div>
    </Card>
  );
}
