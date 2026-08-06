import {
  Card,
  Select,
  SelectContent,
  OptionItems,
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
import {
  LOCATION_OPTIONS,
  MOOD_OPTIONS,
  PEOPLE_COUNT_OPTIONS,
  TIME_OPTIONS,
} from "../../data/domainOptions";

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
              <OptionItems options={LOCATION_OPTIONS} />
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
              <OptionItems options={TIME_OPTIONS} />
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
              <OptionItems options={PEOPLE_COUNT_OPTIONS} />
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
              <OptionItems options={MOOD_OPTIONS} />
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
