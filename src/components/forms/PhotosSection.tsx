import { Upload, Plus, X, Image as ImageIcon } from "lucide-react";
import { Button, ImageViewer } from "../ui";
import ImagePicker from "../library/ImagePicker";
import { useState } from "react";

interface PhotoField {
  key: string;
  label: string;
}

interface PhotosSectionProps {
  /** Photo principale */
  mainPhoto?: string;
  /** Autres photos */
  otherPhotos?: string[];
  /** Champs de photos supplémentaires (optionnel) */
  extraPhotoFields?: PhotoField[];
  /** Valeurs des champs supplémentaires */
  extraPhotosValues?: Record<string, string>;
  /** Callback pour mettre à jour une photo */
  onPhotoUpdate: (field: string, value: string | string[]) => void;
  /** ID du personnage/lieu pour lier les images */
  entityId?: string;
  /** Type d'entité (character ou location) */
  entityType?: "character" | "location";
}

export default function PhotosSection({
  mainPhoto,
  otherPhotos = [],
  extraPhotoFields = [],
  extraPhotosValues = {},
  onPhotoUpdate,
  entityId,
  entityType = "character",
}: PhotosSectionProps) {
  const [imagePickerOpen, setImagePickerOpen] = useState(false);
  const [currentPhotoField, setCurrentPhotoField] = useState<string | null>(
    null,
  );
  const [currentOtherPhotoIndex, setCurrentOtherPhotoIndex] = useState<
    number | null
  >(null);

  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerImageUrl, setViewerImageUrl] = useState<string>("");
  const [viewerImageName, setViewerImageName] = useState<string>("");

  const handleOpenImagePicker = (field: string, index?: number) => {
    setCurrentPhotoField(field);
    if (index !== undefined) {
      setCurrentOtherPhotoIndex(index);
    }
    setImagePickerOpen(true);
  };

  const handleImageSelected = (url: string) => {
    if (currentPhotoField) {
      if (currentPhotoField === "others" && currentOtherPhotoIndex !== null) {
        const newOthers = [...otherPhotos];
        newOthers[currentOtherPhotoIndex] = url;
        onPhotoUpdate("others", newOthers);
        setCurrentOtherPhotoIndex(null);
      } else {
        onPhotoUpdate(currentPhotoField, url);
      }
    }
  };

  const handleMultipleImagesSelected = (urls: string[]) => {
    if (currentPhotoField === "others") {
      const newOthers = [...otherPhotos, ...urls];
      onPhotoUpdate("others", newOthers);
    }
  };

  const addOtherPhoto = () => {
    setCurrentPhotoField("others");
    setCurrentOtherPhotoIndex(otherPhotos.length);
    setImagePickerOpen(true);
  };

  const editOtherPhoto = (index: number) => {
    setCurrentPhotoField("others");
    setCurrentOtherPhotoIndex(index);
    setImagePickerOpen(true);
  };

  const removeOtherPhoto = (index: number) => {
    const newOthers = otherPhotos.filter((_, i) => i !== index);
    onPhotoUpdate("others", newOthers);
  };

  const handleViewImage = (url: string, name: string) => {
    setViewerImageUrl(url);
    setViewerImageName(name);
    setViewerOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="mb-4">
        <h3 className="font-semibold text-lg mb-2">Photos</h3>
        <p className="text-sm text-foreground-secondary">
          Sélectionnez des images depuis votre bibliothèque ou ajoutez-en de
          nouvelles
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Photo principale */}
        <div className="space-y-2">
          <label className="form-label">Photo principale</label>
          {mainPhoto ? (
            <div className="relative rounded-lg overflow-hidden border border-border">
              <div className="absolute top-2 right-2 z-10 flex gap-2">
                <Button
                  size="sm"
                  className="bg-black/70 hover:bg-black/90"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleOpenImagePicker("main");
                  }}
                >
                  <Upload className="w-4 h-4" />
                  Changer
                </Button>
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPhotoUpdate("main", "");
                  }}
                >
                  Supprimer
                </Button>
              </div>
              <img
                src={mainPhoto}
                alt="Photo principale"
                className="w-full h-48 object-cover cursor-pointer"
                onClick={() => handleViewImage(mainPhoto, "Photo principale")}
              />
            </div>
          ) : (
            <Button
              variant="outline"
              className="w-full h-32 border-dashed"
              onClick={() => handleOpenImagePicker("main")}
            >
              <div className="flex flex-col items-center gap-2">
                <Upload className="w-6 h-6" />
                <span className="text-sm">Ajouter une photo</span>
              </div>
            </Button>
          )}
        </div>

        {/* Champs de photos supplémentaires */}
        {extraPhotoFields.map((field) => {
          const photoUrl = extraPhotosValues[field.key];
          return (
            <div key={field.key} className="space-y-2">
              <label className="form-label">{field.label}</label>
              {photoUrl ? (
                <div className="relative rounded-lg overflow-hidden border border-border">
                  <div className="absolute top-2 right-2 z-10 flex gap-2">
                    <Button
                      size="sm"
                      className="bg-black/70 hover:bg-black/90"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenImagePicker(field.key);
                      }}
                    >
                      <Upload className="w-4 h-4" />
                      Changer
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={(e) => {
                        e.stopPropagation();
                        onPhotoUpdate(field.key, "");
                      }}
                    >
                      Supprimer
                    </Button>
                  </div>
                  <img
                    src={photoUrl}
                    alt={field.label}
                    className="w-full h-48 object-cover cursor-pointer"
                    onClick={() => handleViewImage(photoUrl, field.label)}
                  />
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="w-full h-32 border-dashed"
                  onClick={() => handleOpenImagePicker(field.key)}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Upload className="w-6 h-6" />
                    <span className="text-sm">Ajouter une photo</span>
                  </div>
                </Button>
              )}
            </div>
          );
        })}
      </div>

      {/* Autres photos */}
      <div className="mt-8 pt-6 border-t border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h4 className="font-semibold">Autres photos</h4>
            <p className="text-sm text-foreground-secondary">
              Ajoutez autant de photos supplémentaires que vous le souhaitez
            </p>
          </div>
          <Button onClick={addOtherPhoto} size="sm">
            <Plus className="w-4 h-4" />
            Ajouter une photo
          </Button>
        </div>

        {otherPhotos.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {otherPhotos.map((url, index) => (
              <div
                key={index}
                className="relative rounded-lg overflow-hidden border border-border"
              >
                <div className="absolute top-2 right-2 z-10 flex gap-2">
                  <Button
                    size="sm"
                    className="bg-black/70 hover:bg-black/90"
                    onClick={(e) => {
                      e.stopPropagation();
                      editOtherPhoto(index);
                    }}
                  >
                    <Upload className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeOtherPhoto(index);
                    }}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <img
                  src={url}
                  alt={`Autre photo ${index + 1}`}
                  className="w-full h-32 object-cover cursor-pointer"
                  onClick={() =>
                    handleViewImage(url, `Autre photo ${index + 1}`)
                  }
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
            <ImageIcon className="w-12 h-12 mx-auto mb-2 text-foreground-tertiary" />
            <p className="text-sm text-foreground-secondary mb-3">
              Aucune autre photo
            </p>
            <Button onClick={addOtherPhoto} size="sm" variant="outline">
              <Plus className="w-4 h-4" />
              Ajouter la première photo
            </Button>
          </div>
        )}
      </div>

      {/* Image Picker Modal */}
      {imagePickerOpen && currentPhotoField && (
        <ImagePicker
          value={
            currentPhotoField === "main"
              ? mainPhoto
              : currentPhotoField === "others"
                ? undefined
                : extraPhotosValues[currentPhotoField]
          }
          onChange={handleImageSelected}
          onClose={() => {
            setImagePickerOpen(false);
            setCurrentOtherPhotoIndex(null);
          }}
          characterId={entityType === "character" ? entityId : undefined}
          locationId={entityType === "location" ? entityId : undefined}
          excludedUrls={
            currentPhotoField === "others"
              ? otherPhotos.filter(
                  (_, index) => index !== currentOtherPhotoIndex,
                )
              : []
          }
          multiple={
            currentPhotoField === "others" &&
            currentOtherPhotoIndex === otherPhotos.length
          }
          onMultipleChange={handleMultipleImagesSelected}
        />
      )}

      {/* Image Viewer Modal */}
      {viewerOpen && (
        <ImageViewer
          imageUrl={viewerImageUrl}
          imageName={viewerImageName}
          onClose={() => setViewerOpen(false)}
        />
      )}
    </div>
  );
}
