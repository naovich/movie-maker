
export type LangCode = 'fr' | 'en' | 'es' | 'ar' | 'zh'

export type VisualStyleType =
  | 'unspecified'
  | 'photorealistic' | 'hyperrealistic' | 'realistic'
  | 'illustration' | 'cartoon' | 'anime_manga' | 'anime' | 'sketch'
  | 'render_3d' | 'pixel_art' | 'vector_art' | 'low_poly' | 'animation_3d_render'
  | 'glitch_art' | 'vintage_photo' | 'vintage'
  | 'impressionism' | 'surrealism' | 'cubism' | 'pop_art' | 'art_nouveau' 
  | 'cyberpunk_style' | 'steampunk_style' | 'minimalism' | 'baroque' 
  | 'renaissance_art' | 'abstract_expressionism'
  | 'fantasy_art' | 'fantasy' | 'sci_fi_art' | 'sci_fi' | 'gothic_noir' | 'noir'
  | 'ukiyo_e' | 'bauhaus' | 'digital_painting' | 'oil_painting' | 'watercolor'
  | 'pencil_drawing' | 'ink_drawing' | 'photography_dslr' | 'film_photography_35mm'
  | 'sculpture_marble' | 'concept_art'
  | 'stylized' | 'gritty' | 'vibrant' | 'cinematic' | 'documentary' | 'surreal'
  | 'other';

export interface Project {
  id: string
  title: string
  description?: string
  universe: Universe
}



export interface Universe {     
  id: string
  title: string
  description?: string
  style?: VisualStyleType
}
