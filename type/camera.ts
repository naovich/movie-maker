type LensType =
  | "unspecified"
  | "wide_angle_14_24mm"
  | "standard_35mm"
  | "standard_50mm"
  | "telephoto_70_200mm"
  | "macro"
  | "fisheye"
  | "other";

type ApertureType =
  | "unspecified"
  | "f1_4"
  | "f1_8"
  | "f2_0"
  | "f2_8"
  | "f4_0"
  | "f5_6"
  | "f8_0"
  | "f11"
  | "f16"
  | "f22"
  | "other";

type BokehType =
  | "unspecified"
  | "subtle"
  | "pronounced"
  | "creamy"
  | "swirly"
  | "bubble"
  | "anamorphic"
  | "other";

export type CameraAngleType =
  | "unspecified"
  | "eye_level"
  | "high_angle"
  | "low_angle"
  | "dutch_angle_canted"
  | "birds_eye_overhead"
  | "ground_level"
  | "worms_eye_nadiral"
  | "other";

export type MovementType =
  | "unspecified"
  | "static"
  | "pan_left_right"
  | "tilt_up_down"
  | "zoom_in_out"
  | "dolly_track"
  | "crane_jib"
  | "rotate_clockwise"
  | "rotate_counter_clockwise"
  | "handheld"
  | "steadicam"
  | "slow_motion"
  | "timelapse"
  | "rotate_360"
  | "other";

export type CameraStyleType =
  | "unspecified"
  | "handheld"
  | "static"
  | "tracking"
  | "panning"
  | "tilt"
  | "crane"
  | "aerial"
  | "first_person"
  | "third_person"
  | "slow_motion"
  | "timelapse"
  | "macro"
  | "wide"
  | "other";

export type CameraType =
  | "unspecified"
  | "dslr"
  | "smartphone"
  | "film_camera"
  | "drone"
  | "cinema_camera"
  | "arri_alexa"
  | "red_komodo"
  | "sony_venice"
  | "canon_c300"
  | "gopro"
  | "other";

export type ColorGradingType =
  | "unspecified"
  | "cinematic_teal_orange"
  | "vintage_film"
  | "bleach_bypass"
  | "monochrome_noir"
  | "sepia"
  | "vibrant_saturated"
  | "muted_desaturated"
  | "other";

export interface Camera {
  lens?: LensType;
  aperture?: ApertureType;
  captureYear?: string;
  bokeh?: BokehType;
  cameraAngle: CameraAngleType;
  cameraType: CameraType;
  cameraStyle: CameraStyleType;
  colorGrading: ColorGradingType;
  movement: MovementType;
}
