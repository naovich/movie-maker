import type { Project } from "../../type/project";
import type { LibraryItem } from "../../type/library";
import type { Personne } from "../../type/personne";
import type { Environment } from "../../type/environment";
import { ENABLE_MOCK_DATA } from "../config/mock.config";

// Mock Characters
const mockCharactersData: Personne[] = [
  {
    id: "char-1",
    name: "Alice",
    description: "Une jeune femme brune, cheveux longs, yeux verts, 25 ans",
    tags: ["protagoniste", "femme", "jeune"],
    prompt:
      "young woman with long brown hair, green eyes, casual modern clothing, photorealistic",
  },
  {
    id: "char-2",
    name: "Bob",
    description: "Un homme d'affaires, costume gris, lunettes, 40 ans",
    tags: ["antagoniste", "homme", "adulte"],
    prompt:
      "middle-aged businessman in grey suit, glasses, professional, photorealistic",
  },
  {
    id: "char-3",
    name: "Charlie",
    description: "Un enfant joueur, t-shirt rouge, souriant, 8 ans",
    tags: ["enfant", "garçon", "secondaire"],
    prompt:
      "8 year old boy with red t-shirt, playful expression, joyful, photorealistic",
  },
];

// Mock Environments
const mockEnvironmentsData: Environment[] = [
  {
    id: "env-1",
    name: "Bureau moderne",
    description: "Un bureau moderne avec grandes fenêtres, vue sur la ville",
    tags: ["intérieur", "professionnel", "moderne"],
    prompt:
      "modern office with large windows, city view, minimalist design, bright lighting, photorealistic",
  },
  {
    id: "env-2",
    name: "Parc ensoleillé",
    description: "Un parc verdoyant avec arbres et bancs, journée ensoleillée",
    tags: ["extérieur", "nature", "jour"],
    prompt:
      "sunny park with green trees, benches, blue sky, summer day, photorealistic",
  },
  {
    id: "env-3",
    name: "Café cosy",
    description:
      "Un petit café chaleureux avec tables en bois et décoration vintage",
    tags: ["intérieur", "café", "chaleureux"],
    prompt:
      "cozy coffee shop interior, wooden tables, vintage decoration, warm lighting, photorealistic",
  },
];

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
    name: "Court-métrage - La Rencontre",
    description: "Un court-métrage sur une rencontre inattendue dans un café",
    createdAt: new Date("2024-01-10"),
    updatedAt: new Date("2024-01-20"),
  },
  {
    id: "proj-2",
    name: "Publicité - Nouveau produit",
    description:
      "Vidéo publicitaire pour le lancement d'un nouveau produit tech",
    createdAt: new Date("2024-01-12"),
    updatedAt: new Date("2024-01-19"),
  },
  {
    id: "proj-3",
    name: "Tutoriel - Utilisation de l'app",
    description: "Vidéo tutoriel expliquant comment utiliser l'application",
    createdAt: new Date("2024-01-14"),
    updatedAt: new Date("2024-01-18"),
  },
];

export const mockCharacters: Personne[] = ENABLE_MOCK_DATA
  ? mockCharactersData
  : [];
export const mockEnvironments: Environment[] = ENABLE_MOCK_DATA
  ? mockEnvironmentsData
  : [];
export const mockLibraryItems: LibraryItem[] = ENABLE_MOCK_DATA
  ? mockLibraryItemsData
  : [];
export const mockProjects: Project[] = ENABLE_MOCK_DATA ? mockProjectsData : [];
