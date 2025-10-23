import type { Storyboard } from "../../type/storyboard";
import type { Video } from "../../type/video";
import { ENABLE_MOCK_DATA } from "../config/mock.config";

// Données video mockées simplifiées (images statiques pour storyboard)
const createMockVideo = (
  id: string,
  title: string,
  imageUrl?: string,
): Video => ({
  id,
  title,
  description: `Scene mock ${id}`,
  location: "urban",
  environment: {
    weather: "sunny",
    atmosphere: "clear",
  },
  time: "afternoon",
  figuresCount: "two",
  characters: [],
  camera: {
    cameraAngle: "eye_level",
    cameraType: "cinema_camera",
    cameraStyle: "cinematic",
    colorGrading: "cinematic_teal_orange",
    movement: "static",
  },
  sound: {
    id: `sound_${id}`,
    type: "cinematic",
    description: "Musique d'ambiance",
  },
  dialogue: [],
  startImageUrl: imageUrl,
  generation: {
    imageOnly: true, // Pour l'instant, ce sont juste des images statiques
  },
});

const mockStoryboardsData: Storyboard[] = [
  {
    id: "storyboard_001",
    title: "Opening Sequence",
    description: "La séquence d'ouverture montrant la découverte du crime",
    projectId: "proj_001",
    createdAt: new Date("2025-01-15"),
    updatedAt: new Date("2025-01-20"),
    thumbnailUrl:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=400",
    tags: ["ouverture", "crime", "découverte"],
    video: [
      createMockVideo(
        "scene_001_01",
        "Plan d'établissement - Ville de nuit",
        "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800",
      ),
      createMockVideo(
        "scene_001_02",
        "Ruelle sombre",
        "https://images.unsplash.com/photo-1578070181910-f1e514afdd08?w=800",
      ),
      createMockVideo(
        "scene_001_03",
        "Découverte du corps",
        "https://images.unsplash.com/photo-1554415707-6e8cfc93fe23?w=800",
      ),
      createMockVideo(
        "scene_001_04",
        "Arrivée du détective",
        "https://images.unsplash.com/photo-1565632963708-60b2ce11ed92?w=800",
      ),
    ],
    metadata: {
      characterIds: ["char_hero_001"],
      locationIds: ["loc_street_002"],
      sceneIds: ["scene_001"],
    },
  },
  {
    id: "storyboard_002",
    title: "Investigation au Bureau",
    description: "Le détective examine les preuves dans son bureau",
    projectId: "proj_001",
    createdAt: new Date("2025-01-16"),
    updatedAt: new Date("2025-01-21"),
    thumbnailUrl:
      "https://images.unsplash.com/photo-1565632963708-60b2ce11ed92?w=400",
    tags: ["investigation", "bureau", "preuves"],
    video: [
      createMockVideo(
        "scene_002_01",
        "Bureau du détective - Vue d'ensemble",
        "https://images.unsplash.com/photo-1565632963708-60b2ce11ed92?w=800",
      ),
      createMockVideo(
        "scene_002_02",
        "Examen des photos",
        "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
      ),
      createMockVideo(
        "scene_002_03",
        "Rencontre avec Luna",
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
      ),
    ],
    metadata: {
      characterIds: ["char_hero_001", "char_companion_002"],
      locationIds: ["loc_office_001"],
      sceneIds: ["scene_002"],
    },
  },
  {
    id: "storyboard_003",
    title: "Confrontation",
    description: "Confrontation finale sur le toit",
    projectId: "proj_002",
    createdAt: new Date("2025-01-18"),
    updatedAt: new Date("2025-01-22"),
    thumbnailUrl:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=400",
    tags: ["action", "confrontation", "finale"],
    video: [
      createMockVideo(
        "scene_003_01",
        "Montée vers le toit",
        "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?w=800",
      ),
      createMockVideo(
        "scene_003_02",
        "Face à face",
        "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800",
      ),
      createMockVideo(
        "scene_003_03",
        "Révélation",
        "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800",
      ),
    ],
    metadata: {
      characterIds: ["char_hero_001", "char_villain_003"],
      locationIds: ["loc_rooftop_007"],
      sceneIds: ["scene_003"],
    },
  },
];

export const mockStoryboards: Storyboard[] = ENABLE_MOCK_DATA
  ? mockStoryboardsData
  : [];
