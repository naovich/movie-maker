import type { Character, PsychologyTrait } from "../../type/personne";
import { ENABLE_MOCK_DATA } from "../config/mock.config";

// Constantes pour les vêtements communs
const CHEMISE_BLANCHE = "Chemise blanche";
const PANTALON_NOIR = "Pantalon noir";

// Helper pour créer des traits psychologiques avec IDs
const createTraits = (values: string[]): PsychologyTrait[] =>
  values.map((value) => ({ id: crypto.randomUUID(), value }));

const mockCharactersData: Character[] = [
  {
    id: "char_hero_001",
    name: "Alex Chen",
    gender: "male",
    age: "thirty_years",
    ethnicity: "asian",
    description:
      "Un détective privé au regard perçant et à l'intuition affûtée",
    physical: {
      gender: "male",
      ageExact: "thirty_years",
      ethnicity: "asian",
      immutableTraits: [
        "Cicatrice sur la joue gauche",
        "Yeux noisette",
        "1m80",
      ],
      defaultOutfit: {
        id: "outfit_001",
        name: "Tenue de détective",
        elements: [
          "Trench coat beige",
          CHEMISE_BLANCHE,
          PANTALON_NOIR,
          "Chaussures en cuir",
        ],
      },
    },
    hair: {
      type: "straight",
      color: "black",
      length: "short",
      styleCut: "slicked_back",
    },
    psychology: {
      personality: createTraits(["Méthodique", "Obstiné", "Protecteur"]),
      flaws: createTraits(["Têtu", "Solitaire"]),
      motivations: createTraits(["Rechercher la vérité", "Protéger les innocents"]),
    },
    clothes: [
      {
        id: "outfit_001",
        name: "Tenue de détective",
        elements: ["Trench coat beige", CHEMISE_BLANCHE, PANTALON_NOIR],
      },
      {
        id: "outfit_002",
        name: "Tenue décontractée",
        elements: ["T-shirt gris", "Jeans", "Baskets"],
      },
    ],
  },
  {
    id: "char_companion_002",
    name: "Luna Martinez",
    gender: "female",
    age: "twenty_five_years",
    ethnicity: "latina_latino",
    description: "Une journaliste d'investigation courageuse et déterminée",
    physical: {
      gender: "female",
      ageExact: "twenty_five_years",
      ethnicity: "latina_latino",
      immutableTraits: [
        "Tatouage d'oiseau sur l'avant-bras",
        "Yeux marron foncé",
        "1m65",
      ],
      defaultOutfit: {
        id: "outfit_luna_001",
        name: "Style professionnel",
        elements: ["Chemisier blanc", "Pantalon tailleur", "Bottines"],
      },
    },
    hair: {
      type: "wavy",
      color: "dark_brown",
      length: "medium_length",
      styleCut: "ponytail",
    },
    psychology: {
      personality: createTraits(["Curieuse", "Courageuse", "Empathique"]),
      flaws: createTraits(["Impulsive", "Trop confiante"]),
      motivations: createTraits(["Révéler la vérité", "Aider les opprimés"]),
    },
    clothes: [
      {
        id: "outfit_luna_001",
        name: "Style professionnel",
        elements: ["Chemisier blanc", "Pantalon tailleur", "Bottines"],
      },
      {
        id: "outfit_luna_002",
        name: "Tenue infiltration",
        elements: ["Veste en cuir", "Jean noir", "Baskets discrètes"],
      },
    ],
  },
  {
    id: "char_villain_003",
    name: "Victor Stone",
    gender: "male",
    age: "fifty_years",
    ethnicity: "caucasian",
    description: "Un homme d'affaires impitoyable avec des secrets sombres",
    physical: {
      gender: "male",
      ageExact: "fifty_years",
      ethnicity: "caucasian",
      immutableTraits: [
        "Cheveux grisonnants",
        "Regard froid",
        "1m85",
        "Posture autoritaire",
      ],
      defaultOutfit: {
        id: "outfit_victor_001",
        name: "Costume de luxe",
        elements: [
          "Costume trois-pièces noir",
          CHEMISE_BLANCHE,
          "Cravate rouge",
          "Chaussures italiennes",
        ],
      },
    },
    hair: {
      type: "straight",
      color: "grey",
      length: "short",
      styleCut: "slicked_back",
    },
    psychology: {
      personality: createTraits(["Calculateur", "Charismatique", "Impitoyable"]),
      flaws: createTraits(["Arrogant", "Paranoïaque"]),
      motivations: createTraits(["Pouvoir absolu", "Dominer le marché"]),
    },
    clothes: [
      {
        id: "outfit_victor_001",
        name: "Costume de luxe",
        elements: [
          "Costume trois-pièces noir",
          CHEMISE_BLANCHE,
          "Cravate rouge",
        ],
      },
    ],
  },
  {
    id: "char_support_004",
    name: "Dr. Sarah Kim",
    gender: "female",
    age: "forty_years",
    ethnicity: "asian",
    description: "Une médecin légiste brillante et méthodique",
    physical: {
      gender: "female",
      ageExact: "forty_years",
      ethnicity: "asian",
      immutableTraits: ["Lunettes rondes", "Sourire rassurant", "1m70"],
      defaultOutfit: {
        id: "outfit_sarah_001",
        name: "Tenue médicale",
        elements: [
          "Blouse blanche",
          "Chemise bleue",
          PANTALON_NOIR,
          "Chaussures plates",
        ],
      },
    },
    hair: {
      type: "straight",
      color: "black",
      length: "medium_length",
      styleCut: "bun",
    },
    psychology: {
      personality: createTraits(["Analytique", "Calme", "Compassionnelle"]),
      flaws: createTraits(["Perfectionniste", "Réservée"]),
      motivations: createTraits(["Comprendre la science", "Aider à la justice"]),
    },
    clothes: [
      {
        id: "outfit_sarah_001",
        name: "Tenue médicale",
        elements: ["Blouse blanche", "Chemise bleue", PANTALON_NOIR],
      },
    ],
  },
  {
    id: "char_friend_005",
    name: "Marcus Johnson",
    gender: "male",
    age: "thirty_five_years",
    ethnicity: "black_american",
    description: "Un ancien flic devenu informateur",
    physical: {
      gender: "male",
      ageExact: "thirty_five_years",
      ethnicity: "black_american",
      immutableTraits: ["Carrure athlétique", "Barbe bien taillée", "1m88"],
      defaultOutfit: {
        id: "outfit_marcus_001",
        name: "Style décontracté",
        elements: [
          "Veste en jean",
          "T-shirt blanc",
          "Pantalon cargo",
          "Bottines",
        ],
      },
    },
    hair: {
      type: "coiled",
      color: "black",
      length: "short",
      styleCut: "fade",
    },
    psychology: {
      personality: createTraits(["Loyal", "Courageux", "Street-smart"]),
      flaws: createTraits(["Imprudent", "Rancunier"]),
      motivations: createTraits(["Protéger ses amis", "Racheter le passé"]),
    },
    clothes: [
      {
        id: "outfit_marcus_001",
        name: "Style décontracté",
        elements: ["Veste en jean", "T-shirt blanc", "Pantalon cargo"],
      },
    ],
  },
];

export const mockCharacters: Character[] = ENABLE_MOCK_DATA
  ? mockCharactersData
  : [];
