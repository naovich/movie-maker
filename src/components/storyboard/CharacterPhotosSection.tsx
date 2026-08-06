import { Image as ImageIcon, Plus, Upload, X } from "lucide-react";
import type { Character } from "../../../type/personne";
import { Button } from "../ui";

type PhotoIds = NonNullable<Character["photoIds"]>;
type PrimaryPhotoField = Exclude<keyof PhotoIds, "others">;

interface CharacterPhotosSectionProps {
  photoIds?: PhotoIds;
  resolveUrl: (id?: string) => string | undefined;
  onPick: (field: keyof PhotoIds, index?: number) => void;
  onRemovePrimary: (field: PrimaryPhotoField) => void;
  onAddOther: () => void;
  onRemoveOther: (index: number) => void;
  onView: (url: string, name: string) => void;
}

const PRIMARY_PHOTOS: readonly {
  field: PrimaryPhotoField;
  label: string;
  alt: string;
}[] = [
  { field: "headshot", label: "Portrait (Headshot)", alt: "Portrait" },
  { field: "headShootProfile", label: "Portrait de profil", alt: "Vue de profil" },
  { field: "fullBody", label: "Corps entier (face)", alt: "Corps entier" },
  { field: "fullBack", label: "Corps entier (dos)", alt: "Vue de dos" },
];

interface PhotoCardProps {
  url?: string;
  label: string;
  alt: string;
  onPick: () => void;
  onRemove: () => void;
  onView: () => void;
}

function PhotoCard({ url, label, alt, onPick, onRemove, onView }: Readonly<PhotoCardProps>) {
  if (!url) {
    return (
      <Button variant="secondary" className="w-full h-32 border-dashed" onClick={onPick}>
        <div className="flex flex-col items-center gap-2">
          <Upload className="w-6 h-6" />
          <span className="text-sm">Ajouter une photo</span>
        </div>
      </Button>
    );
  }

  return (
    <div className="relative rounded-lg overflow-hidden border border-border">
      <div className="absolute top-2 right-2 z-10 flex gap-2">
        <Button size="sm" className="bg-black/70 hover:bg-black/90" onClick={onPick}>
          <Upload className="w-4 h-4" />
          Changer
        </Button>
        <Button size="sm" variant="destructive" onClick={onRemove}>
          Supprimer
        </Button>
      </div>
      <button
        type="button"
        onClick={onView}
        aria-label={`Agrandir ${label}`}
        className="w-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
      >
        <img src={url} alt={alt} className="w-full h-48 object-cover" />
      </button>
    </div>
  );
}

export default function CharacterPhotosSection({
  photoIds,
  resolveUrl,
  onPick,
  onRemovePrimary,
  onAddOther,
  onRemoveOther,
  onView,
}: Readonly<CharacterPhotosSectionProps>) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PRIMARY_PHOTOS.map(({ field, label, alt }) => {
          const url = resolveUrl(photoIds?.[field]);
          return (
            <div key={field} className="space-y-2">
              <div className="block text-sm font-medium">{label}</div>
              <PhotoCard
                url={url}
                label={label}
                alt={alt}
                onPick={() => onPick(field)}
                onRemove={() => onRemovePrimary(field)}
                onView={() => url && onView(url, label)}
              />
            </div>
          );
        })}
      </div>

      <div className="space-y-4 pt-6 border-t border-border">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-lg">Autres photos</h3>
            <p className="text-sm text-foreground-secondary">
              Ajoutez des références visuelles supplémentaires.
            </p>
          </div>
          <Button onClick={onAddOther} size="sm">
            <Plus className="w-4 h-4" />
            Ajouter une photo
          </Button>
        </div>

        {photoIds?.others?.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {photoIds.others.map((photoId, index) => {
              const url = resolveUrl(photoId);
              return url ? (
                <div key={photoId} className="relative rounded-lg overflow-hidden border border-border">
                  <div className="absolute top-2 right-2 z-10 flex gap-2">
                    <Button
                      size="sm"
                      className="bg-black/70 hover:bg-black/90"
                      onClick={() => onPick("others", index)}
                      aria-label={`Changer la photo ${index + 1}`}
                    >
                      <Upload className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onRemoveOther(index)}
                      aria-label={`Supprimer la photo ${index + 1}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onView(url, `Autre photo ${index + 1}`)}
                    aria-label={`Agrandir la photo ${index + 1}`}
                    className="w-full block border-0 p-0 m-0 bg-transparent cursor-pointer"
                  >
                    <img src={url} alt={`Autre ${index + 1}`} className="w-full h-32 object-cover" />
                  </button>
                </div>
              ) : null;
            })}
          </div>
        ) : (
          <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
            <ImageIcon className="w-12 h-12 mx-auto mb-2 text-foreground-tertiary" />
            <p className="text-sm text-foreground-secondary mb-3">Aucune autre photo</p>
            <Button onClick={onAddOther} size="sm" variant="secondary">
              <Plus className="w-4 h-4" />
              Ajouter la première photo
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
