import {
  Card,
  Select,
  SelectContent,
  OptionItems,
  SelectTrigger,
  SelectValue,
} from "../ui";
import { Camera as CameraIcon } from "lucide-react";
import type { Camera } from "../../../type/camera";
import {
  CAMERA_ANGLE_OPTIONS,
  CAMERA_STYLE_OPTIONS,
  CAMERA_TYPE_OPTIONS,
  MOVEMENT_OPTIONS,
} from "../../data/domainOptions";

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
}: Readonly<CameraSectionProps>) {
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <CameraIcon className="w-5 h-5 text-orange-500" />
        Caméra
      </h3>
      <div className="grid grid-cols-2 gap-3">
        <div className="form-group">
          <div className="form-label">Angle</div>
          <Select
            value={camera.cameraAngle}
            onValueChange={onCameraAngleChange}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={CAMERA_ANGLE_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Type de caméra</div>
          <Select value={camera.cameraType} onValueChange={onCameraTypeChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={CAMERA_TYPE_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Style</div>
          <Select
            value={camera.cameraStyle}
            onValueChange={onCameraStyleChange}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={CAMERA_STYLE_OPTIONS} />
            </SelectContent>
          </Select>
        </div>

        <div className="form-group">
          <div className="form-label">Mouvement</div>
          <Select value={camera.movement} onValueChange={onMovementChange}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <OptionItems options={MOVEMENT_OPTIONS} />
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
