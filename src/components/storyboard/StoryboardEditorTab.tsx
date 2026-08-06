import { useState, useEffect } from "react";
import { Plus, Save, Download, Play, Grid3x3, Edit3, Layout } from "lucide-react";
import { Button, Card } from "../ui";
import { useStoryboardStore } from "../../stores/storyboardStore";
import { useProjectStore } from "../../stores/projectStore";
import { useShotLibraryStore } from "../../stores/shotLibraryStore";
import { mockStoryboards } from "../../mocks/storyboards";
import StoryboardCanvas from "./StoryboardCanvas";
import ShotLibraryPanel from "./ShotLibraryPanel";
import ShotEditorPanel from "./ShotEditorPanel";

export default function StoryboardEditorTab() {
  const storyboards = useStoryboardStore((state) => state.storyboards);
  const currentStoryboard = useStoryboardStore((state) => state.currentStoryboard);
  const setCurrentStoryboard = useStoryboardStore((state) => state.setCurrentStoryboard);
  const addStoryboard = useStoryboardStore((state) => state.addStoryboard);
  const currentProject = useProjectStore((state) => state.currentProject);
  const selectedShotId = useShotLibraryStore((state) => state.selectedShotId);
  const setSelectedShotId = useShotLibraryStore((state) => state.setSelectedShotId);
  const [showLibrary, setShowLibrary] = useState(true);
  const [showStoryboard, setShowStoryboard] = useState(true);
  const [showEditor, setShowEditor] = useState(true);
  const [expandedEditor, setExpandedEditor] = useState(false);

  // Constante pour la classe CSS répétée
  const ACTIVE_BUTTON_CLASS = "bg-primary/10 text-primary";

  // Calculer le nombre de panneaux visibles
  const visiblePanelsCount = [showLibrary, showStoryboard, showEditor].filter(Boolean).length;

  // Déterminer les classes CSS pour chaque panneau
  const getLibraryClasses = () => {
    if (visiblePanelsCount === 1) return 'flex-1';
    if (visiblePanelsCount === 2) {
      // 2 panneaux : si l'éditeur est présent et étendu, bibliothèque = flex-1, sinon largeur fixe
      if (showEditor && expandedEditor) return 'flex-1';
      return 'w-80 flex-shrink-0';
    }
    // 3 panneaux : bibliothèque a toujours une largeur fixe
    return 'w-80 flex-shrink-0';
  };

  const getEditorClasses = () => {
    if (visiblePanelsCount === 1) return 'flex-1';
    // 2 ou 3 panneaux : l'éditeur peut être soit fixe (w-96) soit étendu (flex-1)
    return expandedEditor ? 'flex-1' : 'w-96 flex-shrink-0';
  };

  // Filtrer les storyboards par projet actuel
  const projectStoryboards = storyboards.filter(
    (sb) => sb.projectId === currentProject?.id
  );

  // Initialiser avec les données mockées si activées
  useEffect(() => {
    if (storyboards.length === 0 && mockStoryboards.length > 0) {
      for (const sb of mockStoryboards) {
        addStoryboard(sb);
      }
    }
  }, [addStoryboard, storyboards.length]);

  // Sélectionner automatiquement le premier storyboard du projet si aucun n'est sélectionné
  // Et réinitialiser le shot sélectionné quand on change de projet
  useEffect(() => {
    if (currentProject) {
      // Si le storyboard actuel n'appartient pas au projet actuel, le désélectionner
      if (currentStoryboard && currentStoryboard.projectId !== currentProject.id) {
        setCurrentStoryboard(null);
        setSelectedShotId(null); // Réinitialiser le shot sélectionné
        return;
      }
      // Si aucun storyboard n'est sélectionné et qu'il y en a pour ce projet, sélectionner le premier
      const filtered = storyboards.filter((sb) => sb.projectId === currentProject.id);
      if (!currentStoryboard && filtered.length > 0) {
        setCurrentStoryboard(filtered[0]);
      }

      // Vérifier si le shot sélectionné appartient au projet actuel
      if (selectedShotId) {
        const { getShotById } = useShotLibraryStore.getState();
        const selectedShot = getShotById(selectedShotId);
        if (selectedShot && selectedShot.projectId !== currentProject.id) {
          setSelectedShotId(null); // Désélectionner le shot s'il n'appartient pas au projet actuel
        }
      }
    }
  }, [currentProject, currentStoryboard, setCurrentStoryboard, storyboards, selectedShotId, setSelectedShotId]);

  const handleCreateStoryboard = () => {
    const newStoryboard = {
      id: `storyboard_${Date.now()}`,
      title: `Nouveau Storyboard ${projectStoryboards.length + 1}`,
      description: "",
      projectId: currentProject?.id,
      sceneIds: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      tags: [],
    };

    addStoryboard(newStoryboard);
    setCurrentStoryboard(newStoryboard);
  };

  return (
    <div className="h-full flex flex-col">
      {/* Toolbar */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-border">
        <div className="flex items-center gap-3">
          {/* Sélection du storyboard */}
          <select
            value={currentStoryboard?.id || ""}
            onChange={(e) => {
              const sb = projectStoryboards.find((s) => s.id === e.target.value);
              if (sb) setCurrentStoryboard(sb);
            }}
            className="px-3 py-2 bg-background border border-border rounded text-sm font-medium text-foreground"
          >
            <option value="" disabled>
              Sélectionner un storyboard
            </option>
            {projectStoryboards.map((sb) => (
              <option key={sb.id} value={sb.id}>
                {sb.title}
              </option>
            ))}
          </select>

          <Button size="sm" onClick={handleCreateStoryboard}>
            <Plus className="w-4 h-4 mr-2" />
            Nouveau
          </Button>
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowLibrary(!showLibrary)}
            className={showLibrary ? ACTIVE_BUTTON_CLASS : ""}
          >
            <Grid3x3 className="w-4 h-4 mr-2" />
            Bibliothèque
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowStoryboard(!showStoryboard)}
            className={showStoryboard ? ACTIVE_BUTTON_CLASS : ""}
          >
            <Layout className="w-4 h-4 mr-2" />
            Storyboard
          </Button>

          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowEditor(!showEditor)}
            className={showEditor ? ACTIVE_BUTTON_CLASS : ""}
          >
            <Edit3 className="w-4 h-4 mr-2" />
            Éditeur
          </Button>

          <Button size="sm" variant="ghost">
            <Play className="w-4 h-4 mr-2" />
            Prévisualiser
          </Button>

          <Button size="sm" variant="secondary">
            <Save className="w-4 h-4 mr-2" />
            Sauvegarder
          </Button>

          <Button size="sm">
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>
      </div>

      {/* Zone principale */}
      <div className="flex-1 flex gap-4 overflow-hidden min-h-0">
        {/* Panneau gauche - Bibliothèque de shots */}
        {showLibrary && (
          <div className={`h-full transition-all ${getLibraryClasses()}`}>
            <ShotLibraryPanel />
          </div>
        )}

        {/* Canvas central - Storyboard */}
        {showStoryboard && (
          <div className="overflow-auto transition-all flex-1">
            {currentStoryboard ? (
              <StoryboardCanvas storyboard={currentStoryboard} />
            ) : (
              <Card className="p-12 text-center">
                <div className="max-w-md mx-auto">
                  <Grid3x3 className="w-16 h-16 text-foreground-secondary mx-auto mb-4" />
                  <h4 className="text-lg font-semibold text-foreground mb-2">
                    Aucun storyboard sélectionné
                  </h4>
                  <p className="text-foreground-secondary mb-6">
                    Sélectionnez un storyboard existant ou créez-en un nouveau
                    pour commencer.
                  </p>
                  <Button onClick={handleCreateStoryboard}>
                    <Plus className="w-4 h-4 mr-2" />
                    Créer un storyboard
                  </Button>
                </div>
              </Card>
            )}
          </div>
        )}

        {/* Panneau droit - Éditeur de shot */}
        {showEditor && (
          <div className={`h-full transition-all ${getEditorClasses()}`}>
            <ShotEditorPanel
              shotId={selectedShotId}
              onClose={() => setSelectedShotId(null)}
              isExpanded={expandedEditor}
              onToggleExpand={() => setExpandedEditor(!expandedEditor)}
            />
          </div>
        )}
      </div>
    </div>
  );
}
