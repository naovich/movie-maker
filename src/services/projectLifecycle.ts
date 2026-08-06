import {
  deleteProjectGraph,
  findMediaReferences,
  type ProjectGraphState,
} from "@/domain/projectGraph";
import { useLibraryStore } from "@/stores/libraryStore";
import { useProjectStore } from "@/stores/projectStore";
import { useSceneStore } from "@/stores/sceneStore";
import { useShotLibraryStore } from "@/stores/shotLibraryStore";
import { useStoryboardStore } from "@/stores/storyboardStore";

function snapshot(): ProjectGraphState {
  return {
    projects: useProjectStore.getState().projects,
    storyboards: useStoryboardStore.getState().storyboards,
    characters: useStoryboardStore.getState().characters,
    locations: useStoryboardStore.getState().locations,
    scenes: useSceneStore.getState().scenes,
    shots: useShotLibraryStore.getState().shots,
    libraryItems: useLibraryStore.getState().items,
  };
}

export class ProjectLifecycleService {
  static deleteProject(projectId: string): void {
    const result = deleteProjectGraph(projectId, snapshot());

    useProjectStore.setState((state) => ({
      projects: result.next.projects,
      currentProject: state.currentProject?.id === projectId ? null : state.currentProject,
    }));
    useStoryboardStore.setState((state) => ({
      storyboards: result.next.storyboards,
      characters: result.next.characters,
      locations: result.next.locations,
      currentStoryboard: result.deleted.storyboards.some(
        (item) => item.id === state.currentStoryboard?.id,
      )
        ? null
        : state.currentStoryboard,
    }));
    useSceneStore.setState((state) => ({
      scenes: result.next.scenes,
      currentScene: result.deleted.scenes.some((item) => item.id === state.currentScene?.id)
        ? null
        : state.currentScene,
    }));
    useShotLibraryStore.setState((state) => ({
      shots: result.next.shots,
      currentShot: result.deleted.shots.some((item) => item.id === state.currentShot?.id)
        ? null
        : state.currentShot,
      selectedShotId: result.deleted.shots.some((item) => item.id === state.selectedShotId)
        ? null
        : state.selectedShotId,
    }));
    useLibraryStore.setState((state) => ({
      items: result.next.libraryItems,
      selectedItems: state.selectedItems.filter((id) =>
        result.next.libraryItems.some((item) => item.id === id),
      ),
    }));
  }

  static deleteMedia(mediaId: string): void {
    const references = findMediaReferences(mediaId, snapshot());
    if (references.length > 0) {
      throw new Error(
        `Ce média est encore utilisé par ${references.length} élément(s) : ${references.join(", ")}`,
      );
    }
    useLibraryStore.getState().deleteItem(mediaId);
  }
}
