export type LibraryItemType = 'image' | 'video' | 'character' | 'location';
export type LibraryItemSource = 'generated' | 'imported';

export interface LibraryItem {
  id: string;
  type: LibraryItemType;
  url: string;
  thumbnailUrl?: string;

  // Organisation
  tags: string[];
  projectId?: string;
  sceneId?: string;
  characterId?: string;
  locationId?: string;

  // Métadonnées
  name?: string;              // Nom donné par l'utilisateur
  description?: string;
  createdAt: string;
  source: LibraryItemSource;
  originalPrompt?: string;    // Si généré par AI, le prompt utilisé

  // Statistiques d'utilisation
  usageCount?: number;
  lastUsedAt?: string;
}

export interface LibraryFilters {
  tags?: string[];
  projectIds?: string[];
  sceneIds?: string[];
  characterIds?: string[];
  locationIds?: string[];
  types?: LibraryItemType[];
  source?: LibraryItemSource;
  dateRange?: {
    from: string;
    to: string;
  };
  searchQuery?: string;       // Recherche textuelle dans name/description
}

export interface LibraryState {
  items: LibraryItem[];
  filters: LibraryFilters;
  selectedItems: string[];    // IDs des items sélectionnés
  viewMode: 'grid' | 'list';
  sortBy: 'date' | 'name' | 'usage' | 'type';
  sortOrder: 'asc' | 'desc';
}
