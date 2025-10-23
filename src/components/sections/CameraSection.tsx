import {
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui";
import { Camera as CameraIcon } from "lucide-react";
import type { Camera } from "../../../type/camera";

interface CameraSectionProps {
  camera: Camera;
  onCameraAngleChange: (value: string) => void;
  onCameraTypeChange: (value: string) => void;
  onCameraStyleChange: (value: string) => void;
  onMovementChange: (value: string) => void;
}

export default function CameraSection({
  camera,
  onCameraAngleChange,
  onCameraTypeChange,
  onCameraStyleChange,
  onMovementChange,
}: CameraSectionProps) {
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <CameraIcon className="w-5 h-5 text-orange-500" />
        Caméra
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="form-group">
          <label className="form-label">Angle</label>
          <Select
            value={camera.cameraAngle}
            onValueChange={onCameraAngleChange}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="eye_level">Niveau des yeux</SelectItem>
              <SelectItem value="high_angle">Plongée</SelectItem>
              <SelectItem value="low_angle">Contre-plongée</SelectItem>
              <SelectItem value="birds_eye_overhead">Vue aérienne</SelectItem>
              <SelectItem value="worms_eye_nadiral">Vue du sol</SelectItem>
              <SelectItem value="dutch_tilt">Dutch angle</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Type de caméra</label>
          <Select value={camera.cameraType} onValueChange={onCameraTypeChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="dslr">DSLR</SelectItem>
              <SelectItem value="mirrorless">Mirrorless</SelectItem>
              <SelectItem value="cinema_camera">Caméra cinéma</SelectItem>
              <SelectItem value="film_camera">Caméra film</SelectItem>
              <SelectItem value="vintage_film">Film vintage</SelectItem>
              <SelectItem value="drone">Drone</SelectItem>
              <SelectItem value="action_gopro">Action / GoPro</SelectItem>
              <SelectItem value="smartphone">Smartphone</SelectItem>
              <SelectItem value="security_cctv">Sécurité / CCTV</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Style</label>
          <Select
            value={camera.cameraStyle}
            onValueChange={onCameraStyleChange}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="static">Statique</SelectItem>
              <SelectItem value="handheld">Caméra portée</SelectItem>
              <SelectItem value="steadicam">Steadicam</SelectItem>
              <SelectItem value="tracking">Travelling</SelectItem>
              <SelectItem value="first_person">Première personne</SelectItem>
              <SelectItem value="third_person">Troisième personne</SelectItem>
              <SelectItem value="documentary">Documentaire</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <label className="form-label">Mouvement</label>
          <Select value={camera.movement} onValueChange={onMovementChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="unspecified">Non spécifié</SelectItem>
              <SelectItem value="static">Statique</SelectItem>
              <SelectItem value="pan_left_right">Panoramique H</SelectItem>
              <SelectItem value="tilt_up_down">Panoramique V</SelectItem>
              <SelectItem value="dolly_track">Dolly / Travelling</SelectItem>
              <SelectItem value="zoom_in_out">Zoom</SelectItem>
              <SelectItem value="crane_jib">Grue</SelectItem>
              <SelectItem value="orbiting_around">Orbite</SelectItem>
              <SelectItem value="follow_tracking">Suivi</SelectItem>
              <SelectItem value="shaky_handheld">Instable</SelectItem>
              <SelectItem value="other">Autre</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
