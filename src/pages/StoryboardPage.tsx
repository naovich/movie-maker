import { useProjectStore } from "../stores/projectStore";
import ProjectsList from "../components/storyboard/ProjectsList";
import ProjectDetail from "../components/storyboard/ProjectDetail";
import type { Project } from "../../type/project";

export default function StoryboardPage() {
  const currentProject = useProjectStore((state) => state.currentProject);
  const setCurrentProject = useProjectStore((state) => state.setCurrentProject);

  const handleSelectProject = (project: Project) => {
    setCurrentProject(project);
  };

  const handleBack = () => {
    setCurrentProject(null);
  };

  return (
    <div className="h-full">
      {currentProject ? (
        <ProjectDetail onBack={handleBack} />
      ) : (
        <ProjectsList onSelectProject={handleSelectProject} />
      )}
    </div>
  );
}
