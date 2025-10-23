import { useState } from "react";
import { useProjectStore } from "../stores/projectStore";
import ProjectsList from "../components/storyboard/ProjectsList";
import ProjectDetail from "../components/storyboard/ProjectDetail";
import type { Project } from "../../type/project";

export default function StoryboardPage() {
  const { currentProject } = useProjectStore();
  const [selectedProject, setSelectedProject] = useState<Project | null>(
    currentProject,
  );

  const handleSelectProject = (project: Project) => {
    setSelectedProject(project);
  };

  const handleBack = () => {
    setSelectedProject(null);
  };

  return (
    <div className="h-full">
      {selectedProject ? (
        <ProjectDetail project={selectedProject} onBack={handleBack} />
      ) : (
        <ProjectsList onSelectProject={handleSelectProject} />
      )}
    </div>
  );
}
