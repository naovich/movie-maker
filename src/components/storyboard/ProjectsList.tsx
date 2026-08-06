import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, FolderOpen, Edit2, Trash2, ChevronRight, Download, Upload } from "lucide-react";
import { Button, Card } from "../ui";
import { useProjectStore } from "../../stores/projectStore";
import { mockProjects } from "../../mocks/projects";
import { useProjectImportExport } from "../../hooks/useProjectImportExport";
import { ProjectLifecycleService } from "../../services/projectLifecycle";
import { useConfirmDialog } from "../../hooks/useConfirmDialog";
import type { Project } from "../../../type/project";

interface ProjectsListProps {
  onSelectProject: (project: Project) => void;
}

export default function ProjectsList({ onSelectProject }: Readonly<ProjectsListProps>) {
  const navigate = useNavigate();
  const projects = useProjectStore((state) => state.projects);
  const currentProject = useProjectStore((state) => state.currentProject);
  const addProject = useProjectStore((state) => state.addProject);
  const setCurrentProject = useProjectStore((state) => state.setCurrentProject);

  const { exportProjectById, importProject, isExporting, isImporting } = useProjectImportExport();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { requestConfirmation, confirmationDialog } = useConfirmDialog();

  // Initialiser avec les données mockées si activées
  useEffect(() => {
    if (projects.length === 0 && mockProjects.length > 0) {
      for (const project of mockProjects) {
        addProject(project);
      }
    }
  }, [projects.length, addProject]);

  const handleSelectProject = (project: Project) => {
    setCurrentProject(project);
    onSelectProject(project);
  };

  const handleDeleteProject = (e: React.MouseEvent, projectId: string) => {
    e.stopPropagation();
    requestConfirmation(
      {
        title: "Supprimer le projet",
        description: "Le projet et ses données associées seront supprimés définitivement.",
      },
      () => {
      ProjectLifecycleService.deleteProject(projectId);
      if (currentProject?.id === projectId) {
        setCurrentProject(null);
      }
      },
    );
  };

  const handleExportProject = async (e: React.MouseEvent, projectId: string) => {
    e.stopPropagation();
    await exportProjectById(projectId);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      await importProject(file, {
        generateNewIds: true,
        setAsCurrent: true,
      });
      // Réinitialiser l'input pour permettre de réimporter le même fichier
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <FolderOpen className="w-8 h-8" />
              Mes Projets
            </h2>
            <p className="text-foreground-secondary mt-2">
              Sélectionnez un projet pour gérer ses storyboards, personnages et
              lieux
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={handleImportClick}
              size="lg"
              disabled={isImporting}
            >
              <Upload className="w-5 h-5" />
              {isImporting ? "Import en cours..." : "Importer"}
            </Button>
            <Button onClick={() => navigate("/storyboard/project/new")} size="lg">
              <Plus className="w-5 h-5" />
              Nouveau Projet
            </Button>
          </div>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept=".json"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Liste des projets */}
      {projects.length === 0 ? (
        <Card className="text-center py-12">
          <FolderOpen className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
          <h3 className="text-lg font-semibold mb-2">Aucun projet</h3>
          <p className="text-foreground-secondary mb-6">
            Créez votre premier projet pour commencer
          </p>
          <Button onClick={() => navigate("/storyboard/project/new")}>
            <Plus className="w-4 h-4" />
            Créer un projet
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card
              key={project.id}
              className={`
                cursor-pointer transition-all hover:shadow-lg
                ${currentProject?.id === project.id ? "ring-2 ring-primary" : ""}
              `}
              onClick={() => handleSelectProject(project)}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground mb-1 flex items-center gap-2">
                    {project.title}
                    <ChevronRight className="w-5 h-5 text-foreground-tertiary" />
                  </h3>
                  {project.description && (
                    <p className="text-sm text-foreground-secondary line-clamp-2">
                      {project.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Univers */}
              <div className="mb-4 p-3 bg-background-secondary rounded-md">
                <div className="text-xs font-medium text-foreground-tertiary mb-1">
                  Univers
                </div>
                <div className="font-semibold text-foreground">
                  {project.universe.title}
                </div>
                {project.universe.description && (
                  <div className="text-sm text-foreground-secondary mt-1 line-clamp-2">
                    {project.universe.description}
                  </div>
                )}
                {project.universe.style && (
                  <div className="mt-2">
                    <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs rounded-md">
                      {project.universe.style}
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-2 pt-3 border-t border-border">
                <Button
                  variant="ghost"
                  size="sm"
                  className="flex-1"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/storyboard/project/${project.id}/edit`);
                  }}
                >
                  <Edit2 className="w-4 h-4" />
                  Éditer
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={(e) => handleExportProject(e, project.id)}
                  disabled={isExporting}
                  title="Exporter le projet"
                  aria-label={`Exporter ${project.title}`}
                >
                  <Download className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive hover:bg-destructive/10"
                  onClick={(e) => handleDeleteProject(e, project.id)}
                  aria-label={`Supprimer ${project.title}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      {confirmationDialog}
    </div>
  );
}
