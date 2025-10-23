import {
  Card,
  Select,
  SelectContent,
  SelectItem,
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
          <label className="form-label">Météo</label>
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
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="sunny">Ensoleillé</SelectItem>
              <SelectItem value="cloudy">Nuageux</SelectItem>
              <SelectItem value="overcast">Couvert</SelectItem>
              <SelectItem value="rain_light">Pluie légère</SelectItem>
              <SelectItem value="rain_heavy">Pluie forte</SelectItem>
              <SelectItem value="stormy">Orageux</SelectItem>
              <SelectItem value="snowy">Neigeux</SelectItem>
              <SelectItem value="foggy">Brouillard</SelectItem>
              <SelectItem value="misty">Brumeux</SelectItem>
              <SelectItem value="windy">Venteux</SelectItem>
              <SelectItem value="aurora_borealis">Aurore boréale</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Saison</label>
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
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="spring">Printemps</SelectItem>
              <SelectItem value="summer">Été</SelectItem>
              <SelectItem value="autumn_fall">Automne</SelectItem>
              <SelectItem value="winter">Hiver</SelectItem>
              <SelectItem value="any_unspecified">Indéfini</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Atmosphère</label>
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
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="clear">Clair</SelectItem>
              <SelectItem value="hazy">Brumeux</SelectItem>
              <SelectItem value="mysterious">Mystérieux</SelectItem>
              <SelectItem value="peaceful">Paisible</SelectItem>
              <SelectItem value="tense">Tendu</SelectItem>
              <SelectItem value="ethereal">Éthéré</SelectItem>
              <SelectItem value="gloomy">Sombre</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Color Palette</label>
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
