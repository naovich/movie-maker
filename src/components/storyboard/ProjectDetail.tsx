import { useSearchParams } from "react-router-dom";
import { ArrowLeft, Users, MapPin, Film, Download } from "lucide-react";
import { Button } from "../ui";
import { useProjectStore } from "../../stores/projectStore";
import { useProjectImportExport } from "../../hooks/useProjectImportExport";
import CharactersTab from "./CharactersTab";
import LocationsTab from "./LocationsTab";
import StoryboardEditorTab from "./StoryboardEditorTab";

interface ProjectDetailProps {
  onBack: () => void;
}

type ProjectSubTab = "characters" | "locations" | "editor";

export default function ProjectDetail({ onBack }: Readonly<ProjectDetailProps>) {
  const currentProject = useProjectStore((state) => state.currentProject);
  const [searchParams, setSearchParams] = useSearchParams();
  const { exportCurrentProject, isExporting } = useProjectImportExport();

  // Si pas de projet sélectionné, retourner null
  if (!currentProject) {
    return null;
  }

  const project = currentProject;

  const handleExport = async () => {
    await exportCurrentProject();
  };

  // Récupérer l'onglet actif depuis l'URL, par défaut "editor"
  const activeTab = (searchParams.get("tab") as ProjectSubTab) || "editor";

  const setActiveTab = (tab: ProjectSubTab) => {
    setSearchParams({ tab });
  };

  const tabs = [
    {
      id: "editor" as ProjectSubTab,
      label: "Éditeur Storyboard",
      icon: Film,
      component: StoryboardEditorTab,
    },
    {
      id: "characters" as ProjectSubTab,
      label: "Personnages",
      icon: Users,
      component: CharactersTab,
    },
    {
      id: "locations" as ProjectSubTab,
      label: "Lieux",
      icon: MapPin,
      component: LocationsTab,
    },
  ];

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component;

  return (
    <div className="h-full flex flex-col">
      {/* Header avec bouton retour */}
      <div className="mb-6">
        <Button variant="ghost" size="sm" onClick={onBack} className="mb-4">
          <ArrowLeft className="w-4 h-4" />
          Retour aux projets
        </Button>

        <div className="flex items-start justify-between">
          <div className="flex gap-2">
            <h2 className="text-3xl font-bold text-foreground mb-2">
              {project.title}
            </h2>
            {project.description && (
              <p className="text-foreground-secondary mb-4">
                {project.description}
              </p>
            )}
            <div className="flex items-center gap-3">
              <div className="px-3 py-1.5 bg-background-secondary rounded-md">
                <span className="text-xs font-medium text-foreground-tertiary">
                  Univers:{" "}
                </span>
                <span className="text-sm font-semibold text-foreground">
                  {project.universe.title}
                </span>
              </div>
              {project.universe.style && (
                <div className="px-3 py-1.5 bg-primary/10 text-primary text-sm font-medium rounded-md">
                  {project.universe.style}
                </div>
              )}
            </div>
          </div>
          <Button
            variant="secondary"
            onClick={handleExport}
            disabled={isExporting}
          >
            <Download className="w-4 h-4" />
            {isExporting ? "Export en cours..." : "Exporter le projet"}
          </Button>
        </div>
      </div>

      {/* Navigation des sous-onglets */}
      <div className="border-b border-border mb-6">
        <nav className="flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 font-medium text-sm transition-colors
                  border-b-2 -mb-[1px]
                  ${
                    isActive
                      ? "border-primary text-primary"
                      : "border-transparent text-foreground-secondary hover:text-foreground hover:border-border"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Contenu de l'onglet actif */}
      <div className="flex-1 overflow-auto">
        {ActiveComponent && <ActiveComponent />}
      </div>
    </div>
  );
}
