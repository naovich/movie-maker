import type { Project } from "../../type/project";
import type { LibraryItem } from "../../type/library";
import type { Character } from "../../type/personne";
import { ENABLE_MOCK_DATA } from "../config/mock.config";

// Mock Characters - Disabled until proper Character data structure is implemented
const mockCharactersData: Character[] = [];

// Mock Environments - Environment type doesn't support id/name/tags/prompt
// These properties should be in LibraryItems instead

// Mock Library Items
const mockLibraryItemsData: LibraryItem[] = [
  {
    id: "lib-1",
    type: "image",
    url: "https://placehold.co/600x400/8b5cf6/white?text=Alice+Portrait",
    thumbnailUrl: "https://placehold.co/200x200/8b5cf6/white?text=Alice",
    tags: ["personnage", "Alice", "portrait"],
    name: "Alice - Portrait principal",
    description: "Portrait d'Alice pour le storyboard",
    createdAt: new Date("2024-01-15"),
    source: "generated",
    usageCount: 5,
  },
  {
    id: "lib-2",
    type: "image",
    url: "https://placehold.co/600x400/f97316/white?text=Bureau+Moderne",
    thumbnailUrl: "https://placehold.co/200x200/f97316/white?text=Bureau",
    tags: ["environnement", "bureau", "moderne"],
    name: "Bureau moderne - Vue d'ensemble",
    description: "Vue d'ensemble du bureau moderne",
    createdAt: new Date("2024-01-16"),
    source: "generated",
    usageCount: 3,
  },
  {
    id: "lib-3",
    type: "video",
    url: "https://placehold.co/600x400/16a34a/white?text=Video+1",
    thumbnailUrl: "https://placehold.co/200x200/16a34a/white?text=Vid1",
    tags: ["scène", "introduction"],
    name: "Scène d'introduction",
    description: "Vidéo d'introduction générée",
    createdAt: new Date("2024-01-17"),
    source: "generated",
    usageCount: 2,
  },
  {
    id: "lib-4",
    type: "image",
    url: "https://placehold.co/600x400/ef4444/white?text=Imported+Image",
    thumbnailUrl: "https://placehold.co/200x200/ef4444/white?text=Import",
    tags: ["import", "custom"],
    name: "Image importée",
    description: "Image importée par l'utilisateur",
    createdAt: new Date("2024-01-18"),
    source: "imported",
    usageCount: 1,
  },
];

// Mock Projects
const mockProjectsData: Project[] = [
  {
    id: "proj-1",
    title: "Court-métrage - La Rencontre",
    description: "Un court-métrage sur une rencontre inattendue dans un café",
    universe: {
      id: "univ-1",
      title: "Univers Réaliste",
      description: "Style réaliste et cinématique",
      style: "photorealistic",
    },
  },
  {
    id: "proj-2",
    title: "Publicité - Nouveau produit",
    description:
      "Vidéo publicitaire pour le lancement d'un nouveau produit tech",
    universe: {
      id: "univ-2",
      title: "Univers Moderne",
      description: "Style moderne et professionnel",
      style: "realistic",
    },
  },
  {
    id: "proj-3",
    title: "Tutoriel - Utilisation de l'app",
    description: "Vidéo tutoriel expliquant comment utiliser l'application",
    universe: {
      id: "univ-3",
      title: "Univers Pédagogique",
      description: "Style clair et accessible",
      style: "realistic",
    },
  },
];

export const mockCharacters: Character[] = ENABLE_MOCK_DATA
  ? mockCharactersData
  : [];
export const mockLibraryItems: LibraryItem[] = ENABLE_MOCK_DATA
  ? mockLibraryItemsData
  : [];
export const mockProjects: Project[] = ENABLE_MOCK_DATA ? mockProjectsData : [];
