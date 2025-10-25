import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Scene } from "../../type/scene";

/**
 * Store pour la gestion des scènes (lignes de timeline)
 *
 * Règles:
 * - Les scènes sont des lignes de timeline contenant des shots
 * - Les scènes peuvent être réutilisées dans plusieurs storyboards
 * - Supprimer une scène d'un storyboard ne la supprime pas du store
 * - Les scènes sont persistées dans localStorage via "scene-storage"
 */
interface SceneStoreState {
  /** Liste de toutes les scènes créées */
  scenes: Scene[];

  /** Scène actuellement en cours d'édition */
  currentScene: Scene | null;

  // Actions
  /** Ajouter une nouvelle scène */
  addScene: (scene: Scene) => void;

  /** Mettre à jour une scène existante */
  updateScene: (id: string, updates: Partial<Scene>) => void;

  /** Supprimer une scène (attention: peut casser les références dans les storyboards) */
  deleteScene: (id: string) => void;

  /** Définir la scène en cours d'édition */
  setCurrentScene: (scene: Scene | null) => void;

  /** Obtenir une scène par son ID */
  getSceneById: (id: string) => Scene | undefined;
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
      name: "scene-storage",
    },
  ),
);
