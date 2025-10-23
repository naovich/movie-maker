import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Storyboard } from "../../type/storyboard";
import type { Character } from "../../type/personne";
import type { Location } from "../../type/location";

/**
 * Store centralisé pour la gestion des storyboards, personnages et lieux
 *
 * Règles:
 * - Les personnages et lieux sont partagés entre tous les projets
 * - Les storyboards appartiennent à un projet spécifique
 * - Les données sont persistées dans localStorage via "storyboard-storage"
 * - La prévention des doublons est activée pour les personnages (basée sur l'ID)
 */
interface StoryboardState {
  storyboards: Storyboard[];
  characters: Character[];
  locations: Location[];
  currentStoryboard: Storyboard | null;

  // Storyboard actions
  setCurrentStoryboard: (storyboard: Storyboard | null) => void;
  addStoryboard: (storyboard: Storyboard) => void;
  updateStoryboard: (id: string, updates: Partial<Storyboard>) => void;
  deleteStoryboard: (id: string) => void;

  // Character actions
  addCharacter: (character: Character) => void;
  updateCharacter: (id: string, updates: Partial<Character>) => void;
  deleteCharacter: (id: string) => void;

  // Location actions
  addLocation: (location: Location) => void;
  updateLocation: (id: string, updates: Partial<Location>) => void;
  deleteLocation: (id: string) => void;
}

export const useStoryboardStore = create<StoryboardState>()(
  persist(
    (set) => ({
      storyboards: [],
      characters: [],
      locations: [],
      currentStoryboard: null,

      // Storyboard actions
      setCurrentStoryboard: (storyboard) =>
        set({ currentStoryboard: storyboard }),

      addStoryboard: (storyboard) =>
        set((state) => ({
          storyboards: [...state.storyboards, storyboard],
        })),

      updateStoryboard: (id, updates) =>
        set((state) => ({
          storyboards: state.storyboards.map((s) =>
            s.id === id ? { ...s, ...updates } : s,
          ),
          currentStoryboard:
            state.currentStoryboard?.id === id
              ? { ...state.currentStoryboard, ...updates }
              : state.currentStoryboard,
        })),

      deleteStoryboard: (id) =>
        set((state) => ({
          storyboards: state.storyboards.filter((s) => s.id !== id),
          currentStoryboard:
            state.currentStoryboard?.id === id ? null : state.currentStoryboard,
        })),

      // Character actions
      addCharacter: (character) =>
        set((state) => {
          console.log("=== addCharacter called ===");
          console.log("Character to add:", character);
          console.log("Current characters:", state.characters);

          // Éviter les doublons
          if (state.characters.some((c) => c.id === character.id)) {
            console.log("⚠️ Character already exists, not adding");
            return state;
          }

          console.log("✅ Adding character to store");
          return {
            characters: [...state.characters, character],
          };
        }),

      updateCharacter: (id, updates) =>
        set((state) => ({
          characters: state.characters.map((c) =>
            c.id === id ? { ...c, ...updates } : c,
          ),
        })),

      deleteCharacter: (id) =>
        set((state) => ({
          characters: state.characters.filter((c) => c.id !== id),
        })),

      // Location actions
      addLocation: (location) =>
        set((state) => {
          console.log("=== addLocation called ===");
          console.log("Location to add:", location);
          console.log("Current locations:", state.locations);
          console.log("✅ Adding location to store");

          return {
            locations: [...state.locations, location],
          };
        }),

      updateLocation: (id, updates) =>
        set((state) => ({
          locations: state.locations.map((l) =>
            l.id === id ? { ...l, ...updates } : l,
          ),
        })),

      deleteLocation: (id) =>
        set((state) => ({
          locations: state.locations.filter((l) => l.id !== id),
        })),
    }),
    {
      name: "storyboard-storage",
    },
  ),
);
