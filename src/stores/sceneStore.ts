import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Video } from "../../type/video";

/**
 * Store pour la bibliothèque de scènes
 *
 * Règles:
 * - Les scènes sont indépendantes des storyboards
 * - Une scène peut être utilisée dans plusieurs storyboards
 * - Supprimer une scène d'un storyboard ne la supprime pas de la bibliothèque
 * - Les scènes sont persistées dans localStorage via "scene-library-storage"
 */
interface SceneStoreState {
  /** Bibliothèque de toutes les scènes créées */
  scenes: Video[];

  /** Scène actuellement en cours d'édition */
  currentScene: Video | null;

  // Actions
  /** Ajouter une nouvelle scène à la bibliothèque */
  addScene: (scene: Video) => void;

  /** Mettre à jour une scène existante */
  updateScene: (id: string, updates: Partial<Video>) => void;

  /** Supprimer une scène de la bibliothèque (attention: peut casser les références) */
  deleteScene: (id: string) => void;

  /** Définir la scène en cours d'édition */
  setCurrentScene: (scene: Video | null) => void;

  /** Obtenir une scène par son ID */
  getSceneById: (id: string) => Video | undefined;
}

export const useSceneStore = create<SceneStoreState>()(
  persist(
    (set, get) => ({
      scenes: [],
      currentScene: null,

      addScene: (scene) =>
        set((state) => {
          // Éviter les doublons
          if (state.scenes.some((s) => s.id === scene.id)) {
            console.warn(`Scene ${scene.id} already exists`);
            return state;
          }
          return {
            scenes: [...state.scenes, scene],
          };
        }),

      updateScene: (id, updates) =>
        set((state) => ({
          scenes: state.scenes.map((s) => (s.id === id ? { ...s, ...updates } : s)),
          currentScene:
            state.currentScene?.id === id
              ? { ...state.currentScene, ...updates }
              : state.currentScene,
        })),

      deleteScene: (id) =>
        set((state) => ({
          scenes: state.scenes.filter((s) => s.id !== id),
          currentScene: state.currentScene?.id === id ? null : state.currentScene,
        })),

      setCurrentScene: (scene) => set({ currentScene: scene }),

      getSceneById: (id) => get().scenes.find((s) => s.id === id),
    }),
    {
      name: "scene-library-storage",
    },
  ),
);
