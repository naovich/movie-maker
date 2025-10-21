import { create } from "zustand"
import type { LibraryItem, LibraryFilters } from "../../type/library"

interface LibraryState {
  items: LibraryItem[]
  filters: LibraryFilters
  setFilters: (filters: LibraryFilters) => void
  addItem: (item: LibraryItem) => void
  updateItem: (id: string, updates: Partial<LibraryItem>) => void
  deleteItem: (id: string) => void
  getFilteredItems: () => LibraryItem[]
}

export const useLibraryStore = create<LibraryState>((set, get) => ({
  items: [],
  filters: {},

  setFilters: (filters) => set({ filters }),

  addItem: (item) =>
    set((state) => ({
      items: [...state.items, item],
    })),

  updateItem: (id, updates) =>
    set((state) => ({
      items: state.items.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    })),

  deleteItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),

  getFilteredItems: () => {
    const { items, filters } = get()
    let filtered = items

    if (filters.types && filters.types.length > 0) {
      filtered = filtered.filter((item) => filters.types!.includes(item.type))
    }

    if (filters.tags && filters.tags.length > 0) {
      filtered = filtered.filter((item) =>
        filters.tags!.some((tag) => item.tags.includes(tag))
      )
    }

    if (filters.projectIds && filters.projectIds.length > 0) {
      filtered = filtered.filter(
        (item) => item.projectId && filters.projectIds!.includes(item.projectId)
      )
    }

    if (filters.source) {
      filtered = filtered.filter((item) => item.source === filters.source)
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase()
      filtered = filtered.filter(
        (item) =>
          item.name?.toLowerCase().includes(query) ||
          item.description?.toLowerCase().includes(query) ||
          item.tags.some((tag) => tag.toLowerCase().includes(query))
      )
    }

    return filtered
  },
}))
