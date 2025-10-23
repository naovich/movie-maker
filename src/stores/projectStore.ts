import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Project } from "../../type/project";

interface ProjectState {
  projects: Project[];
  currentProject: Project | null;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
}

export const useProjectStore = create<ProjectState>()(
  persist(
    (set) => ({
      projects: [],
      currentProject: null,

      setCurrentProject: (project) => set({ currentProject: project }),

      addProject: (project) =>
        set((state) => {
          // Éviter les doublons
          if (state.projects.some((p) => p.id === project.id)) {
            return state;
          }
          return {
            projects: [...state.projects, project],
          };
        }),

      updateProject: (id, updates) =>
        set((state) => ({
          projects: state.projects.map((p) =>
            p.id === id ? { ...p, ...updates } : p,
          ),
          currentProject:
            state.currentProject?.id === id
              ? { ...state.currentProject, ...updates }
              : state.currentProject,
        })),

      deleteProject: (id) =>
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
          currentProject:
            state.currentProject?.id === id ? null : state.currentProject,
        })),
    }),
    {
      name: "project-storage",
    },
  ),
);
