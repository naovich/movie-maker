import type { Location } from "../../type/location";
import { ENABLE_MOCK_DATA } from "../config/mock.config";

const mockLocationsData: Location[] = [
  {
    id: "loc_office_001",
    name: "Bureau du Détective",
    description:
      "Un bureau sombre avec des piles de dossiers et une lampe de bureau vintage",
    type: "interior",
    tags: ["bureau", "intérieur", "sombre", "professionnel"],
  },
  {
    id: "loc_street_002",
    name: "Ruelle de Chinatown",
    description:
      "Une ruelle étroite avec des néons rouges et des enseignes en chinois",
    type: "urban",
    tags: ["extérieur", "urbain", "nuit", "néons"],
  },
  {
    id: "loc_apartment_003",
    name: "Appartement Luxueux",
    description: "Un penthouse moderne avec vue panoramique sur la ville",
    type: "interior",
    tags: ["intérieur", "moderne", "luxe", "vue"],
  },
  {
    id: "loc_park_004",
    name: "Parc Central",
    description: "Un grand parc verdoyant avec des allées bordées d'arbres",
    type: "nature",
    tags: ["extérieur", "nature", "jour", "paisible"],
  },
  {
    id: "loc_warehouse_005",
    name: "Entrepôt Abandonné",
    description: "Un vieux entrepôt industriel avec des machines rouillées",
    type: "interior",
    tags: ["intérieur", "industriel", "abandonné", "sombre"],
  },
  {
    id: "loc_restaurant_006",
    name: "Restaurant Japonais",
    description:
      "Un restaurant traditionnel avec des lanternes et des tables basses",
    type: "interior",
    tags: ["intérieur", "restaurant", "japonais", "traditionnel"],
  },
  {
    id: "loc_rooftop_007",
    name: "Toit d'Immeuble",
    description: "Le toit d'un gratte-ciel avec vue sur la skyline urbaine",
    type: "exterior",
    tags: ["extérieur", "urbain", "hauteur", "nuit"],
  },
  {
    id: "loc_lab_008",
    name: "Laboratoire Médical",
    description: "Un laboratoire moderne avec équipement high-tech",
    type: "interior",
    tags: ["intérieur", "scientifique", "moderne", "propre"],
  },
];

export const mockLocations: Location[] = ENABLE_MOCK_DATA
  ? mockLocationsData
  : [];
