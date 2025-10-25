import type { Storyboard } from "../../type/storyboard";
import { ENABLE_MOCK_DATA } from "../config/mock.config";

// Mock data désactivé pour l'instant car nouvelle architecture (Shot/Scene/Storyboard)
// TODO: Créer des mocks pour shots + scenes si nécessaire

const mockStoryboardsData: Storyboard[] = [];

export const mockStoryboards: Storyboard[] = ENABLE_MOCK_DATA
  ? mockStoryboardsData
  : [];
