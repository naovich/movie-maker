import { create } from "zustand";
import { persist } from "zustand/middleware";

interface NavigationState {
  lastStoryboardPath: string;
  setLastStoryboardPath: (path: string) => void;
}

export const useNavigationStore = create<NavigationState>()(
  persist(
    (set) => ({
      lastStoryboardPath: "/storyboard",
      setLastStoryboardPath: (path) => set({ lastStoryboardPath: path }),
    }),
    {
      name: "navigation-storage",
    },
  ),
);
