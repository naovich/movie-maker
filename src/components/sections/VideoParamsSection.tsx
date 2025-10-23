import {
  Card,
  Input,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "../ui";
import { Video, Music } from "lucide-react";
import type { Sound } from "../../../type/sound";

interface VideoParamsSectionProps {
  sound?: Sound;
  startImageUrl?: string;
  endImageUrl?: string;
  onSoundTypeChange: (value: string) => void;
  onSoundDescriptionChange: (value?: string) => void;
  onStartImageUrlChange: (value?: string) => void;
  onEndImageUrlChange: (value?: string) => void;
}

export default function VideoParamsSection({
  sound,
  startImageUrl,
  endImageUrl,
  onSoundTypeChange,
  onSoundDescriptionChange,
  onStartImageUrlChange,
  onEndImageUrlChange,
}: VideoParamsSectionProps) {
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
            <label className="form-label">Type de son</label>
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
            <label className="form-label">Description du son</label>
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

        {/* Image URLs Section */}
        <div className="space-y-3">
          <div className="form-group">
            <label className="form-label">
              Image de départ (URL optionnelle)
            </label>
            <Input
              value={startImageUrl || ""}
              onChange={(e) =>
                onStartImageUrlChange(e.target.value || undefined)
              }
              placeholder="https://... ou chemin local"
            />
            <span className="form-hint text-xs">
              URL ou chemin de l'image source pour le début de la vidéo
            </span>
          </div>

          <div className="form-group">
            <label className="form-label">Image de fin (URL optionnelle)</label>
            <Input
              value={endImageUrl || ""}
              onChange={(e) => onEndImageUrlChange(e.target.value || undefined)}
              placeholder="https://... ou chemin local"
            />
            <span className="form-hint text-xs">
              URL ou chemin de l'image source pour la fin de la vidéo
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
