import { useState } from "react";
import { MapPin, Plus, X } from "lucide-react";
import {
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import LocationFormModal from "./LocationFormModal";
import type { Location } from "../../../type/location";

interface LocationSelectorProps {
  readonly locationId?: string;
  readonly onChange: (locationId: string | undefined) => void;
}

/**
 * LocationSelector - Sélecteur de lieu depuis la bibliothèque
 *
 * Permet de:
 * - Sélectionner un lieu depuis la bibliothèque globale
 * - Créer un nouveau lieu
 * - Voir l'aperçu du lieu sélectionné
 * - Supprimer la sélection
 */
export default function LocationSelector({ locationId, onChange }: LocationSelectorProps) {
  const locations = useStoryboardStore((state) => state.locations);
  const addLocation = useStoryboardStore((state) => state.addLocation);
  const { resolveImageUrl } = useMediaUrl();
  const [showLocationModal, setShowLocationModal] = useState(false);

  const selectedLocation = locations.find((loc) => loc.id === locationId);

  const handleCreateLocation = () => {
    setShowLocationModal(true);
  };

  const handleLocationCreated = (location: Location) => {
    addLocation(location);
    onChange(location.id);
    setShowLocationModal(false);
  };

  return (
    <div className="space-y-3">
      <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
        <MapPin className="w-4 h-4" />
        Lieu
      </h4>

      {/* Sélecteur */}
      <div className="flex gap-2">
        <Select
          value={locationId || "none"}
          onValueChange={(value) => onChange(value === "none" ? undefined : value)}
        >
          <SelectTrigger className="flex-1">
            <SelectValue placeholder="Sélectionner un lieu" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Aucun lieu sélectionné</SelectItem>
            {locations.map((location) => (
              <SelectItem key={location.id} value={location.id}>
                {location.name} ({location.type})
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          size="sm"
          variant="secondary"
          onClick={handleCreateLocation}
          title="Créer un nouveau lieu"
        >
          <Plus className="w-4 h-4" />
        </Button>

        {locationId && (
          <Button
            size="sm"
            variant="destructive"
            onClick={() => onChange(undefined)}
            title="Supprimer la sélection"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Aperçu du lieu sélectionné */}
      {selectedLocation && (
        <div className="border border-border rounded-lg overflow-hidden">
          {/* Photo du lieu */}
          {(() => {
            const mainPhotoUrl = resolveImageUrl(
              selectedLocation.mainPhotoId
            );
            return mainPhotoUrl ? (
              <div className="relative h-32">
                <img
                  src={mainPhotoUrl}
                  alt={selectedLocation.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : null;
          })()}

          {/* Informations */}
          <div className="p-3 space-y-2">
            <div className="flex items-center justify-between">
              <h5 className="font-semibold text-sm">{selectedLocation.name}</h5>
              <span className="text-xs px-2 py-1 bg-background-secondary rounded">
                {selectedLocation.type}
              </span>
            </div>

            {selectedLocation.description && (
              <p className="text-xs text-foreground-secondary line-clamp-2">
                {selectedLocation.description}
              </p>
            )}

            {selectedLocation.tags && selectedLocation.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {selectedLocation.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2 py-0.5 bg-primary/10 text-primary rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Message si aucun lieu */}
      {!selectedLocation && locations.length === 0 && (
        <div className="text-center py-6 border-2 border-dashed border-border rounded-lg">
          <MapPin className="w-8 h-8 mx-auto mb-2 text-foreground-secondary opacity-30" />
          <p className="text-xs text-foreground-secondary mb-3">
            Aucun lieu dans la bibliothèque
          </p>
          <Button size="sm" variant="secondary" onClick={handleCreateLocation}>
            <Plus className="w-4 h-4 mr-2" />
            Créer le premier lieu
          </Button>
        </div>
      )}

      {/* Modal de création de lieu */}
      {showLocationModal && (
        <LocationFormModal
          isOpen={showLocationModal}
          onClose={() => setShowLocationModal(false)}
          onSave={handleLocationCreated}
        />
      )}
    </div>
  );
}
