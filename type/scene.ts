import { Video } from "./video"

export interface Scene {
  id: string
  title: string
  description?: string
  video: Video
}
