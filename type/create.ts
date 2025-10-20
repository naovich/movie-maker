import { Video } from "./video";
import { Storyboard } from "./storyboard";

interface Image
  extends Omit<Video, "id" | "dialogues" | "sounds" | "generation"> {
  id: string;
}
export interface CreateImage {
  id: string;
  title: string;
  scene: Image;
}

export interface CreateVideo {
  id: string;
  title: string;
  video: Video;
}

export interface CreateStoryboard {
  id: string;
  storyboard: Storyboard;
}
