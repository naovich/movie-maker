import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Shot } from "../../type/shot";

/**
 * Store pour la bibliothèque de shots
 *
 * Règles:
 * - Les shots sont indépendants des scènes et storyboards
 * - Un shot peut être utilisé dans plusieurs scènes
 * - Supprimer un shot d'une scène ne le supprime pas de la bibliothèque
 * - Les shots sont persistés dans localStorage via "shot-library-storage"
 */
interface ShotLibraryStoreState {
  /** Bibliothèque de tous les shots créés */
  shots: Shot[];

  /** Shot actuellement en cours d'édition */
  currentShot: Shot | null;

  /** ID du shot sélectionné pour édition dans le panneau */
  selectedShotId: string | null;

  // Actions
  /** Ajouter un nouveau shot à la bibliothèque */
  addShot: (shot: Shot) => void;

  /** Mettre à jour un shot existant */
  updateShot: (id: string, updates: Partial<Shot>) => void;

  /** Supprimer un shot de la bibliothèque (attention: peut casser les références) */
  deleteShot: (id: string) => void;

  /** Définir le shot en cours d'édition */
  setCurrentShot: (shot: Shot | null) => void;

  /** Définir le shot sélectionné pour le panneau d'édition */
  setSelectedShotId: (id: string | null) => void;

  /** Obtenir un shot par son ID */
  getShotById: (id: string) => Shot | undefined;
}

export const useShotLibraryStore = create<ShotLibraryStoreState>()(
  persist(
    (set, get) => ({
      shots: [],
      currentShot: null,
      selectedShotId: null,

      addShot: (shot) =>
        set((state) => {
          // Éviter les doublons
          if (state.shots.some((s) => s.id === shot.id)) {
            console.warn(`Shot ${shot.id} already exists`);
            return state;
          }
          return {
            shots: [...state.shots, shot],
          };
        }),

      updateShot: (id, updates) =>
        set((state) => ({
          shots: state.shots.map((s) => (s.id === id ? { ...s, ...updates } : s)),
          currentShot:
            state.currentShot?.id === id
              ? { ...state.currentShot, ...updates }
              : state.currentShot,
        })),

      deleteShot: (id) =>
        set((state) => ({
          shots: state.shots.filter((s) => s.id !== id),
          currentShot: state.currentShot?.id === id ? null : state.currentShot,
        })),

      setCurrentShot: (shot) => set({ currentShot: shot }),

      setSelectedShotId: (id) => set({ selectedShotId: id }),

      getShotById: (id) => get().shots.find((s) => s.id === id),
    }),
    {
      name: "shot-library-storage",
    },
  ),
);
