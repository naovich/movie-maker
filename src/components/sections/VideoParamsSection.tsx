import { useState } from "react";
import {
  Card,
  Button,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "../ui";
import { Video, Music, Image as ImageIcon, Upload, X } from "lucide-react";
import ImagePicker from "../library/ImagePicker";
import { useMediaUrl } from "../../hooks/useMediaUrl";
import type { Sound } from "../../../type/sound";

interface VideoParamsSectionProps {
  sound?: Sound;
  startImageId?: string;
  endImageId?: string;
  onSoundTypeChange: (value: string) => void;
  onSoundDescriptionChange: (value?: string) => void;
  onStartImageIdChange: (value?: string) => void;
  onEndImageIdChange: (value?: string) => void;
}

export default function VideoParamsSection({
  sound,
  startImageId,
  endImageId,
  onSoundTypeChange,
  onSoundDescriptionChange,
  onStartImageIdChange,
  onEndImageIdChange,
}: VideoParamsSectionProps) {
  const { resolveImageUrl } = useMediaUrl();
  const [imagePickerOpen, setImagePickerOpen] = useState(false);
  const [imagePickerTarget, setImagePickerTarget] = useState<'start' | 'end' | null>(null);
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Video className="w-5 h-5 text-indigo-500" />
        Paramètres Vidéo Spécifiques
      </h3>
      <div className="space-y-4">
        {/* Sound Section */}
        <div className="border border-border rounded p-3 space-y-3">
          <div className="flex items-center gap-2">
            <Music className="w-4 h-4 text-indigo-500" />
            <h4 className="font-medium text-sm">Son / Musique</h4>
          </div>

          <div className="form-group">
            <div className="form-label">Type de son</div>
            <Select
              value={sound?.type || "unspecified"}
              onValueChange={onSoundTypeChange}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="unspecified">Non spécifié</SelectItem>
                <SelectItem value="ambient">Ambiant</SelectItem>
                <SelectItem value="orchestral">Orchestral</SelectItem>
                <SelectItem value="electronic">Électronique</SelectItem>
                <SelectItem value="vocal">Vocal</SelectItem>
                <SelectItem value="cinematic">Cinématique</SelectItem>
                <SelectItem value="natural">Naturel</SelectItem>
                <SelectItem value="minimal">Minimal</SelectItem>
                <SelectItem value="dramatic">Dramatique</SelectItem>
                <SelectItem value="melancholic">Mélancolique</SelectItem>
                <SelectItem value="suspenseful">Suspense</SelectItem>
                <SelectItem value="other">Autre</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="form-group">
            <div className="form-label">Description du son</div>
            <Textarea
              value={sound?.description || ""}
              onChange={(e) =>
                onSoundDescriptionChange(e.target.value || undefined)
              }
              placeholder="Décrivez l'ambiance sonore souhaitée..."
              className="min-h-[60px]"
            />
          </div>
        </div>

        {/* Images Section */}
        <div className="space-y-3">
          <div className="form-group">
            <div className="form-label">
              Image de départ (optionnelle)
            </div>
            {(() => {
              const startImageUrl = resolveImageUrl(startImageId);
              return startImageUrl ? (
                <div className="relative h-32 border-2 border-border rounded-lg overflow-hidden">
                  <img
                    src={startImageUrl}
                    alt="Début"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1 right-1 flex gap-1">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setImagePickerTarget('start');
                        setImagePickerOpen(true);
                      }}
                    >
                      <Upload className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onStartImageIdChange(undefined)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  variant="secondary"
                  className="w-full h-32 border-2 border-dashed"
                  onClick={() => {
                    setImagePickerTarget('start');
                    setImagePickerOpen(true);
                  }}
                >
                  <ImageIcon className="w-8 h-8 text-foreground-secondary/30 mr-2" />
                  Choisir une image
                </Button>
              );
            })()}
            <span className="form-hint text-xs">
              Image source pour le début de la vidéo
            </span>
          </div>

          <div className="form-group">
            <div className="form-label">Image de fin (optionnelle)</div>
            {(() => {
              const endImageUrl = resolveImageUrl(endImageId);
              return endImageUrl ? (
                <div className="relative h-32 border-2 border-border rounded-lg overflow-hidden">
                  <img
                    src={endImageUrl}
                    alt="Fin"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-1 right-1 flex gap-1">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => {
                        setImagePickerTarget('end');
                        setImagePickerOpen(true);
                      }}
                    >
                      <Upload className="w-3 h-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => onEndImageIdChange(undefined)}
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  variant="secondary"
                  className="w-full h-32 border-2 border-dashed"
                  onClick={() => {
                    setImagePickerTarget('end');
                    setImagePickerOpen(true);
                  }}
                >
                  <ImageIcon className="w-8 h-8 text-foreground-secondary/30 mr-2" />
                  Choisir une image
                </Button>
              );
            })()}
            <span className="form-hint text-xs">
              Image source pour la fin de la vidéo
            </span>
          </div>
        </div>
      </div>

      {/* Image Picker Modal */}
      {imagePickerOpen && imagePickerTarget && (
        <ImagePicker
          value={resolveImageUrl(
            imagePickerTarget === 'start' ? startImageId : endImageId
          )}
          onChange={(_url, itemId) => {
            if (imagePickerTarget === 'start') {
              onStartImageIdChange(itemId);
            } else {
              onEndImageIdChange(itemId);
            }
            setImagePickerOpen(false);
            setImagePickerTarget(null);
          }}
          onClose={() => {
            setImagePickerOpen(false);
            setImagePickerTarget(null);
          }}
        />
      )}
    </Card>
  );
}
