import type { Project } from "../../type/project";
import { ENABLE_MOCK_DATA } from "../config/mock.config";

const mockProjectsData: Project[] = [
  {
    id: "proj_001",
    title: "Dark City Chronicles",
    description:
      "Une série de films noirs se déroulant dans une métropole futuriste",
    universe: {
      id: "univ_001",
      title: "Neo-Noir Metropolis",
      description:
        "Un univers cyberpunk mêlant néon et ombres, technologie et corruption",
      style: "cinematic",
    },
  },
  {
    id: "proj_002",
    title: "The Last Investigation",
    description: "L'ultime enquête d'un détective avant sa retraite",
    universe: {
      id: "univ_002",
      title: "Classic Detective World",
      description:
        "Un univers réaliste dans le style des grands polars classiques",
      style: "photorealistic",
    },
  },
];

export const mockProjects: Project[] = ENABLE_MOCK_DATA ? mockProjectsData : [];
