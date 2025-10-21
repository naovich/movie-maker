import { create } from "zustand"
import type { Storyboard } from "../../type/storyboard"
import type { Character } from "../../type/personne"

export interface Location {
  id: string
  name: string
  description?: string
  type: "interior" | "exterior" | "urban" | "nature"
  imageUrl?: string
  tags?: string[]
}

interface StoryboardState {
  storyboards: Storyboard[]
  characters: Character[]
  locations: Location[]
  currentStoryboard: Storyboard | null

  // Storyboard actions
  setCurrentStoryboard: (storyboard: Storyboard | null) => void
  addStoryboard: (storyboard: Storyboard) => void
  updateStoryboard: (id: string, updates: Partial<Storyboard>) => void
  deleteStoryboard: (id: string) => void

  // Character actions
  addCharacter: (character: Character) => void
  updateCharacter: (id: string, updates: Partial<Character>) => void
  deleteCharacter: (id: string) => void

  // Location actions
  addLocation: (location: Location) => void
  updateLocation: (id: string, updates: Partial<Location>) => void
  deleteLocation: (id: string) => void
}

export const useStoryboardStore = create<StoryboardState>((set) => ({
  storyboards: [],
  characters: [],
  locations: [],
  currentStoryboard: null,

  // Storyboard actions
  setCurrentStoryboard: (storyboard) => set({ currentStoryboard: storyboard }),

  addStoryboard: (storyboard) =>
    set((state) => ({
      storyboards: [...state.storyboards, storyboard],
    })),

  updateStoryboard: (id, updates) =>
    set((state) => ({
      storyboards: state.storyboards.map((s) => (s.id === id ? { ...s, ...updates } : s)),
      currentStoryboard:
        state.currentStoryboard?.id === id
          ? { ...state.currentStoryboard, ...updates }
          : state.currentStoryboard,
    })),

  deleteStoryboard: (id) =>
    set((state) => ({
      storyboards: state.storyboards.filter((s) => s.id !== id),
      currentStoryboard: state.currentStoryboard?.id === id ? null : state.currentStoryboard,
    })),

  // Character actions
  addCharacter: (character) =>
    set((state) => ({
      characters: [...state.characters, character],
    })),

  updateCharacter: (id, updates) =>
    set((state) => ({
      characters: state.characters.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    })),

  deleteCharacter: (id) =>
    set((state) => ({
      characters: state.characters.filter((c) => c.id !== id),
    })),

  // Location actions
  addLocation: (location) =>
    set((state) => ({
      locations: [...state.locations, location],
    })),

  updateLocation: (id, updates) =>
    set((state) => ({
      locations: state.locations.map((l) => (l.id === id ? { ...l, ...updates } : l)),
    })),

  deleteLocation: (id) =>
    set((state) => ({
      locations: state.locations.filter((l) => l.id !== id),
    })),
}))
