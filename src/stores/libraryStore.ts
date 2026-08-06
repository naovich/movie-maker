import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { LibraryItem, LibraryFilters } from "../../type/library";

interface LibraryState {
  items: LibraryItem[];
  filters: LibraryFilters;
  selectedItems: string[];
  viewMode: "grid" | "list";

  // Actions de base
  setFilters: (filters: LibraryFilters) => void;
  clearFilters: () => void;
  addItem: (
    item: Omit<LibraryItem, "id" | "createdAt" | "usageCount" | "lastUsedAt">,
  ) => string; // Retourne l'ID de l'item créé
  updateItem: (id: string, updates: Partial<LibraryItem>) => void;
  deleteItem: (id: string) => void;
  getItem: (id: string) => LibraryItem | undefined;

  // Actions pour les tags
  addTag: (itemId: string, tag: string) => void;
  removeTag: (itemId: string, tag: string) => void;

  // Actions pour les associations
  linkCharacter: (itemId: string, characterId: string) => void;
  unlinkCharacter: (itemId: string) => void;
  linkLocation: (itemId: string, locationId: string) => void;
  unlinkLocation: (itemId: string) => void;

  // Actions de sélection
  selectItem: (id: string) => void;
  deselectItem: (id: string) => void;
  toggleSelection: (id: string) => void;
  clearSelection: () => void;

  // Actions de vue
  setViewMode: (mode: "grid" | "list") => void;

  // Statistiques
  incrementUsage: (id: string) => void;

  // Utilitaires
  getFilteredItems: () => LibraryItem[];
  getItemsByCharacter: (characterId: string) => LibraryItem[];
  getItemsByLocation: (locationId: string) => LibraryItem[];
  getAllTags: () => string[];

  // Import/Export
  addItemWithId: (item: LibraryItem) => void; // Pour l'import avec ID existant
}

const defaultFilters: LibraryFilters = {};

export const useLibraryStore = create<LibraryState>()(
  persist(
    (set, get) => ({
      items: [],
      filters: defaultFilters,
      selectedItems: [],
      viewMode: "grid",

      setFilters: (filters) => set({ filters }),

      clearFilters: () => set({ filters: defaultFilters }),

      addItem: (itemData) => {
        const newItem: LibraryItem = {
          ...itemData,
          id: `lib_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          createdAt: new Date().toISOString(),
          usageCount: 0,
        };
        set((state) => ({ items: [...state.items, newItem] }));
        return newItem.id; // Retourner l'ID de l'item créé
      },

      updateItem: (id, updates) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, ...updates } : item,
          ),
        })),

      deleteItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
          selectedItems: state.selectedItems.filter((itemId) => itemId !== id),
        })),

      getItem: (id) => get().items.find((item) => item.id === id),

      // Tags
      addTag: (itemId, tag) => {
        const item = get().getItem(itemId);
        if (item) {
          get().updateItem(itemId, {
            tags: [...new Set([...item.tags, tag])],
          });
        }
      },

      removeTag: (itemId, tag) => {
        const item = get().getItem(itemId);
        if (item) {
          get().updateItem(itemId, {
            tags: item.tags.filter((t) => t !== tag),
          });
        }
      },

      // Associations
      linkCharacter: (itemId, characterId) => {
        get().updateItem(itemId, { characterId });
      },

      unlinkCharacter: (itemId) => {
        get().updateItem(itemId, { characterId: undefined });
      },

      linkLocation: (itemId, locationId) => {
        get().updateItem(itemId, { locationId });
      },

      unlinkLocation: (itemId) => {
        get().updateItem(itemId, { locationId: undefined });
      },

      // Sélection
      selectItem: (id) => {
        set((state) => ({
          selectedItems: [...state.selectedItems, id],
        }));
      },

      deselectItem: (id) => {
        set((state) => ({
          selectedItems: state.selectedItems.filter((itemId) => itemId !== id),
        }));
      },

      toggleSelection: (id) => {
        const { selectedItems } = get();
        if (selectedItems.includes(id)) {
          get().deselectItem(id);
        } else {
          get().selectItem(id);
        }
      },

      clearSelection: () => set({ selectedItems: [] }),

      // Vue
      setViewMode: (mode) => set({ viewMode: mode }),

      // Statistiques
      incrementUsage: (id) => {
        const item = get().getItem(id);
        if (item) {
          get().updateItem(id, {
            usageCount: (item.usageCount || 0) + 1,
            lastUsedAt: new Date().toISOString(),
          });
        }
      },

      // Utilitaires
      getFilteredItems: () => {
        const { items, filters } = get();
        let filtered = [...items];

        if (filters.types && filters.types.length > 0) {
          filtered = filtered.filter((item) =>
            filters.types!.includes(item.type),
          );
        }

        if (filters.tags && filters.tags.length > 0) {
          filtered = filtered.filter((item) =>
            filters.tags!.some((tag) => item.tags.includes(tag)),
          );
        }

        if (filters.characterIds && filters.characterIds.length > 0) {
          filtered = filtered.filter(
            (item) =>
              item.characterId &&
              filters.characterIds!.includes(item.characterId),
          );
        }

        if (filters.locationIds && filters.locationIds.length > 0) {
          filtered = filtered.filter(
            (item) =>
              item.locationId && filters.locationIds!.includes(item.locationId),
          );
        }

        if (filters.projectIds && filters.projectIds.length > 0) {
          filtered = filtered.filter(
            (item) =>
              item.projectId && filters.projectIds!.includes(item.projectId),
          );
        }

        if (filters.source) {
          filtered = filtered.filter((item) => item.source === filters.source);
        }

        if (filters.searchQuery) {
          const query = filters.searchQuery.toLowerCase();
          filtered = filtered.filter(
            (item) =>
              item.name?.toLowerCase().includes(query) ||
              item.description?.toLowerCase().includes(query) ||
              item.tags.some((tag) => tag.toLowerCase().includes(query)),
          );
        }

        return filtered;
      },

      getItemsByCharacter: (characterId) => {
        return get().items.filter((item) => item.characterId === characterId);
      },

      getItemsByLocation: (locationId) => {
        return get().items.filter((item) => item.locationId === locationId);
      },

      getAllTags: () => {
        const allTags = get().items.flatMap((item) => item.tags);
        return [...new Set(allTags)].sort();
      },

      // Import/Export - Ajouter un item avec un ID existant
      addItemWithId: (item) => {
        set((state) => ({
          items: [...state.items, item],
        }));
      },
    }),
    {
      name: "library-storage",
    },
  ),
);
