import { Shot } from "./shot";
import { Storyboard } from "./storyboard";

interface Image
  extends Omit<Shot, "id" | "dialogue" | "sound" | "generation"> {
  id: string;
}
export interface CreateImage {
  id: string;
  title: string;
  scene: Image;
}

export interface CreateShot {
  id: string;
  title: string;
  shot: Shot;
}

export interface CreateStoryboard {
  id: string;
  storyboard: Storyboard;
}
