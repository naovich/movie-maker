import { create } from "zustand";

interface UIState {
  sidebarOpen: boolean;
  libraryPanelOpen: boolean;
  selectedTab: string;
  toggleSidebar: () => void;
  toggleLibraryPanel: () => void;
  setSelectedTab: (tab: string) => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  libraryPanelOpen: false,
  selectedTab: "images",

  toggleSidebar: () =>
    set((state) => ({
      sidebarOpen: !state.sidebarOpen,
    })),

  toggleLibraryPanel: () =>
    set((state) => ({
      libraryPanelOpen: !state.libraryPanelOpen,
    })),

  setSelectedTab: (tab) => set({ selectedTab: tab }),
}));
