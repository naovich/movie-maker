import { LangCode } from "./project"
import { Scene } from "./scene"

export interface Story {
  id: string
  title: string
  synopsis?: string
  scenes: Scene[]
  language?: LangCode
}

