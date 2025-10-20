
export interface Sound {
    id: string;
    type: SoundStyleType;
    description?: string;
}


type SoundStyleType =
  | 'unspecified' | 'ambient' | 'orchestral' | 'electronic' | 'vocal'
  | 'cinematic' | 'natural' | 'minimal' | 'dramatic' | 'melancholic'
  | 'suspenseful' | 'other'