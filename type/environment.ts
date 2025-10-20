export type WeatherType =
  | 'unspecified' | 'sunny' | 'cloudy' | 'overcast' | 'rain_light' | 'rain_heavy'
  | 'stormy' | 'snowy' | 'foggy' | 'misty' | 'windy' | 'aurora_borealis' | 'other'

export type SeasonType = 'unspecified' | 'spring' | 'summer' | 'autumn_fall' | 'winter' | 'any_unspecified' | 'other'

export type AtmosphereType = 'unspecified' | 'clear' | 'hazy' | 'mysterious' | 'peaceful' | 'tense' | 'ethereal' | 'gloomy' | 'other'

export type LocationType =
  | 'unspecified' | 'interior' | 'exterior' | 'urban' | 'nature' | 'aquatic' | 'spatial' | 'other'


export type TimeOfDayType =
  | 'unspecified' | 'dawn_sunrise' | 'morning' | 'noon_midday' | 'afternoon'
  | 'golden_hour_evening' | 'dusk_sunset' | 'twilight' | 'night_clear_sky'
  | 'night_starry' | 'night_full_moon' | 'other'

export type LightingSourceType =
  | 'unspecified' | 'natural_sun_moon' | 'artificial_lamps_neon' | 'studio_lights'
  | 'cinematic_lighting' | 'ambient' | 'other'

export type LightingEffect =
  | 'unspecified' | 'soft_light' | 'hard_light' | 'volumetric_rays_god_rays'
  | 'rim_light' | 'backlight' | 'chiaroscuro' | 'high_key' | 'low_key'
  | 'neon_glow' | 'lens_flare' | 'other'

export type LightingPlacement =
  | 'unspecified' | 'frontal' | 'side_left_right' | 'three_quarter'
  | 'top_down_zenithal' | 'bottom_up_nadiral' | 'other'

  type ColorTemperature =
    | 'unspecified' | 'warm_golden_orange' | 'cool_blue_white' | 'neutral_white'
    | 'vibrant_pink_neon' | 'green_eerie_glow' | 'other'
  
export interface Environment {
 weather?: WeatherType
 season?: SeasonType
 atmosphere?: AtmosphereType
  dominantColors?: string;
  ambianceSound?: string;
 lighting?: Lighting

}

export interface Lighting {
  sourceType?: LightingSourceType
  effect?: LightingEffect
  placement?: LightingPlacement
  colorTemperature?: ColorTemperature
}