import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Save, FolderOpen } from "lucide-react";
import {
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui";
import { useProjectStore } from "../stores/projectStore";
import type { Project, VisualStyleType } from "../../type/project";

const STORYBOARD_ROUTE = "/storyboard";

const getEmptyProject = (): Omit<Project, "id"> => ({
  title: "",
  description: "",
  universe: {
    id: "",
    title: "",
    description: "",
    style: "cinematic",
  },
});

export default function ProjectFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, addProject, updateProject, setCurrentProject } = useProjectStore();
  const [formData, setFormData] =
    useState<Omit<Project, "id">>(getEmptyProject());

  const isEdit = id && id !== "new";
  const existingProject = isEdit ? projects.find((p) => p.id === id) : null;

  useEffect(() => {
    if (existingProject) {
      const { id: _, ...rest } = existingProject;
      setFormData(rest);
    }
  }, [existingProject]);

  const handleSave = () => {
    if (!formData.title.trim() || !formData.universe.title.trim()) {
      alert("Le titre du projet et de l'univers sont obligatoires");
      return;
    }

    const projectToSave: Project = {
      id: existingProject?.id || `proj_${Date.now()}`,
      ...formData,
      universe: {
        ...formData.universe,
        id: existingProject?.universe.id || `univ_${Date.now()}`,
      },
    };

    if (isEdit) {
      updateProject(projectToSave.id, projectToSave);
      setCurrentProject(projectToSave);
    } else {
      addProject(projectToSave);
      setCurrentProject(projectToSave);
    }

    navigate(STORYBOARD_ROUTE);
  };

  const updateField = <K extends keyof Omit<Project, "id">>(
    field: K,
    value: Omit<Project, "id">[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateUniverse = (
    field: keyof typeof formData.universe,
    value: (typeof formData.universe)[keyof typeof formData.universe],
  ) => {
    setFormData((prev) => ({
      ...prev,
      universe: { ...prev.universe, [field]: value },
    }));
  };

  return (
    <div className="max-w-4xl mx-auto pb-8">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate(STORYBOARD_ROUTE)}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour aux projets
        </Button>

        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold text-foreground flex items-center gap-3">
              <FolderOpen className="w-8 h-8" />
              {isEdit ? "Modifier le projet" : "Nouveau projet"}
            </h2>
            <p className="text-foreground-secondary mt-2">
              {isEdit
                ? `Modification de ${existingProject?.title}`
                : "Créez un nouveau projet avec son univers"}
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" onClick={() => navigate(STORYBOARD_ROUTE)}>
              Annuler
            </Button>
            <Button onClick={handleSave}>
              <Save className="w-4 h-4" />
              {isEdit ? "Mettre à jour" : "Créer"}
            </Button>
          </div>
        </div>
      </div>

      {/* Formulaire */}
      <div className="space-y-6">
        {/* Informations du projet */}
        <div className="bg-background-elevated rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Informations du projet</h3>
          <div className="space-y-4">
            <Input
              label="Titre du projet *"
              value={formData.title}
              onChange={(e) => updateField("title", e.target.value)}
              placeholder="Ex: Mon Film d'Action"
            />

            <Textarea
              label="Description"
              value={formData.description || ""}
              onChange={(e) => updateField("description", e.target.value)}
              placeholder="Décrivez votre projet..."
              className="min-h-[100px]"
            />
          </div>
        </div>

        {/* Univers */}
        <div className="bg-background-elevated rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Univers</h3>
          <div className="space-y-4">
            <Input
              label="Titre de l'univers *"
              value={formData.universe.title}
              onChange={(e) => updateUniverse("title", e.target.value)}
              placeholder="Ex: Monde Cyberpunk 2077"
            />

            <Textarea
              label="Description de l'univers"
              value={formData.universe.description || ""}
              onChange={(e) => updateUniverse("description", e.target.value)}
              placeholder="Décrivez l'univers de votre projet..."
              className="min-h-[100px]"
            />

            <div className="form-group">
              <label className="form-label">Style visuel</label>
              <Select
                value={formData.universe.style || "cinematic"}
                onValueChange={(v) =>
                  updateUniverse("style", v as VisualStyleType)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cinematic">Cinématique</SelectItem>
                  <SelectItem value="photorealistic">Photoréaliste</SelectItem>
                  <SelectItem value="anime">Anime</SelectItem>
                  <SelectItem value="cartoon">Cartoon</SelectItem>
                  <SelectItem value="3d_render">Rendu 3D</SelectItem>
                  <SelectItem value="illustration">Illustration</SelectItem>
                  <SelectItem value="comic_book">Bande dessinée</SelectItem>
                  <SelectItem value="noir">Film noir</SelectItem>
                  <SelectItem value="vintage">Vintage</SelectItem>
                  <SelectItem value="futuristic">Futuriste</SelectItem>
                  <SelectItem value="fantasy">Fantasy</SelectItem>
                  <SelectItem value="sci_fi">Science-fiction</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
