import {
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui";
import { MapPin } from "lucide-react";
import type {
  TimeOfDayType,
  PeopleCountType,
  MoodType,
} from "../../../type/image";
import type { LocationType } from "../../../type/environment";

interface LocationSectionProps {
  location: LocationType;
  time: TimeOfDayType;
  figuresCount: PeopleCountType;
  mode?: MoodType;
  onLocationChange: (value: LocationType) => void;
  onTimeChange: (value: TimeOfDayType) => void;
  onFiguresCountChange: (value: PeopleCountType) => void;
  onModeChange: (value?: MoodType) => void;
}

export default function LocationSection({
  location,
  time,
  figuresCount,
  mode,
  onLocationChange,
  onTimeChange,
  onFiguresCountChange,
  onModeChange,
}: Readonly<LocationSectionProps>) {
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-red-500" />
        Localisation & Temps
      </h3>
      <div className="space-y-3">
        <div className="form-group">
          <div className="form-label">Type de localisation</div>
          <Select
            value={location}
            onValueChange={(v) => onLocationChange(v as LocationType)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="interior">Intérieur</SelectItem>
              <SelectItem value="exterior">Extérieur</SelectItem>
              <SelectItem value="urban">Urbain</SelectItem>
              <SelectItem value="nature">Nature</SelectItem>
              <SelectItem value="aquatic">Aquatique</SelectItem>
              <SelectItem value="spatial">Spatial</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Moment de la journée</div>
          <Select
            value={time}
            onValueChange={(v) => onTimeChange(v as TimeOfDayType)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="dawn_sunrise">
                Aube / Lever du soleil
              </SelectItem>
              <SelectItem value="morning">Matin</SelectItem>
              <SelectItem value="noon_midday">Midi</SelectItem>
              <SelectItem value="afternoon">Après-midi</SelectItem>
              <SelectItem value="golden_hour_evening">
                Golden hour / Soirée
              </SelectItem>
              <SelectItem value="dusk_sunset">
                Crépuscule / Coucher du soleil
              </SelectItem>
              <SelectItem value="twilight">Crépuscule</SelectItem>
              <SelectItem value="night_clear_sky">Nuit claire</SelectItem>
              <SelectItem value="night_starry">Nuit étoilée</SelectItem>
              <SelectItem value="night_full_moon">Nuit pleine lune</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Nombre de personnages</div>
          <Select
            value={figuresCount}
            onValueChange={(v) => onFiguresCountChange(v as PeopleCountType)}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="none">Aucun</SelectItem>
              <SelectItem value="one">1 personne</SelectItem>
              <SelectItem value="two">2 personnes</SelectItem>
              <SelectItem value="three">3 personnes</SelectItem>
              <SelectItem value="four">4 personnes</SelectItem>
              <SelectItem value="five">5 personnes</SelectItem>
              <SelectItem value="six_ten">6-10 personnes</SelectItem>
              <SelectItem value="crowd">Foule</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Ambiance générale</div>
          <Select
            value={mode || "unspecified"}
            onValueChange={(v) =>
              onModeChange(v === "unspecified" ? undefined : (v as MoodType))
            }
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="happy">Joyeux</SelectItem>
              <SelectItem value="melancholic">Mélancolique</SelectItem>
              <SelectItem value="serene">Serein</SelectItem>
              <SelectItem value="dark">Sombre</SelectItem>
              <SelectItem value="tense">Tendu</SelectItem>
              <SelectItem value="romantic">Romantique</SelectItem>
              <SelectItem value="mysterious">Mystérieux</SelectItem>
              <SelectItem value="dramatic">Dramatique</SelectItem>
              <SelectItem value="energetic">Énergique</SelectItem>
              <SelectItem value="epic">Épique</SelectItem>
              <SelectItem value="peaceful">Paisible</SelectItem>
              <SelectItem value="scary">Effrayant</SelectItem>
              <SelectItem value="hopeful">Plein d'espoir</SelectItem>
              <SelectItem value="nostalgic">Nostalgique</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
