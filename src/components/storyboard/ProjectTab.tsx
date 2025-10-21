import { useState, useEffect } from "react"
import { Plus, Edit2, Trash2, FolderOpen } from "lucide-react"
import { Button, Input, Textarea, Card, Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "../ui"
import { useProjectStore } from "../../stores/projectStore"
import { mockProjects } from "../../mocks/projects"
import type { Project, VisualStyleType } from "../../../type/project"

export default function ProjectTab() {
  const { projects, currentProject, addProject, updateProject, deleteProject, setCurrentProject } = useProjectStore()
  const [isCreating, setIsCreating] = useState(false)
  const [formData, setFormData] = useState<Partial<Project>>({
    title: "",
    description: "",
    universe: {
      id: "",
      title: "",
      description: "",
      style: "cinematic",
    },
  })

  // Initialiser avec les données mockées
  useEffect(() => {
    if (projects.length === 0) {
      mockProjects.forEach((project) => addProject(project))
    }
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.title || !formData.universe?.title) {
      alert("Veuillez remplir tous les champs obligatoires")
      return
    }

    const newProject: Project = {
      id: `proj_${Date.now()}`,
      title: formData.title,
      description: formData.description,
      universe: {
        id: `univ_${Date.now()}`,
        title: formData.universe.title,
        description: formData.universe.description,
        style: formData.universe.style,
      },
    }

    addProject(newProject)
    setCurrentProject(newProject)
    setIsCreating(false)
    resetForm()
  }

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      universe: {
        id: "",
        title: "",
        description: "",
        style: "cinematic",
      },
    })
  }

  const visualStyles: VisualStyleType[] = [
    "cinematic",
    "photorealistic",
    "illustration",
    "anime",
    "cartoon",
    "3d_render",
    "cyberpunk_style",
    "fantasy",
    "sci_fi",
    "noir",
  ]

  return (
    <div className="space-y-6">
      {/* Header avec bouton de création */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-foreground">Mes Projets</h3>
          <p className="text-sm text-foreground-secondary">
            Gérez vos projets et leurs univers
          </p>
        </div>
        <Button onClick={() => setIsCreating(!isCreating)}>
          <Plus className="w-4 h-4 mr-2" />
          Nouveau Projet
        </Button>
      </div>

      {/* Formulaire de création/édition */}
      {isCreating && (
        <Card>
          <form onSubmit={handleSubmit} className="space-y-4">
            <h4 className="font-semibold text-foreground mb-4">Créer un nouveau projet</h4>

            {/* Informations du projet */}
            <div className="space-y-3">
              <h5 className="text-sm font-medium text-foreground">Informations du projet</h5>

              <Input
                label="Titre du projet *"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Ex: Dark City Chronicles"
                required
              />

              <Textarea
                label="Description"
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Description du projet..."
                className="min-h-[80px]"
              />
            </div>

            {/* Configuration de l'univers */}
            <div className="space-y-3 pt-4 border-t border-border">
              <h5 className="text-sm font-medium text-foreground">Univers</h5>

              <Input
                label="Titre de l'univers *"
                value={formData.universe?.title || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    universe: { ...formData.universe!, title: e.target.value },
                  })
                }
                placeholder="Ex: Neo-Noir Metropolis"
                required
              />

              <Textarea
                label="Description de l'univers"
                value={formData.universe?.description || ""}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    universe: { ...formData.universe!, description: e.target.value },
                  })
                }
                placeholder="Description de l'univers..."
                className="min-h-[80px]"
              />

              <div className="form-group">
                <label className="form-label">Style visuel</label>
                <Select
                  value={formData.universe?.style || "cinematic"}
                  onValueChange={(value) =>
                    setFormData({
                      ...formData,
                      universe: { ...formData.universe!, style: value as VisualStyleType },
                    })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {visualStyles.map((style) => (
                      <SelectItem key={style} value={style}>
                        {style.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2 pt-4">
              <Button type="submit">Créer le projet</Button>
              <Button
                type="button"
                variant="ghost"
                onClick={() => {
                  setIsCreating(false)
                  resetForm()
                }}
              >
                Annuler
              </Button>
            </div>
          </form>
        </Card>
      )}

      {/* Liste des projets */}
      {projects.length === 0 ? (
        <Card className="p-12 text-center">
          <FolderOpen className="w-12 h-12 text-foreground-secondary mx-auto mb-4" />
          <p className="text-foreground-secondary">
            Aucun projet pour le moment. Créez-en un pour commencer !
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <Card
              key={project.id}
              className={`p-4 cursor-pointer transition-all hover:shadow-md ${
                currentProject?.id === project.id ? "ring-2 ring-primary" : ""
              }`}
              onClick={() => setCurrentProject(project)}
            >
              <div className="flex items-start justify-between mb-3">
                <h4 className="font-semibold text-foreground">{project.title}</h4>
                <div className="flex gap-1">
                  <button className="p-1 hover:bg-background-secondary rounded">
                    <Edit2 className="w-4 h-4 text-foreground-secondary" />
                  </button>
                  <button
                    className="p-1 hover:bg-background-secondary rounded"
                    onClick={(e) => {
                      e.stopPropagation()
                      if (confirm("Supprimer ce projet ?")) {
                        deleteProject(project.id)
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4 text-error" />
                  </button>
                </div>
              </div>

              {project.description && (
                <p className="text-sm text-foreground-secondary mb-3 line-clamp-2">
                  {project.description}
                </p>
              )}

              <div className="space-y-2 pt-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-foreground-secondary">Univers:</span>
                  <span className="text-xs font-medium text-foreground">{project.universe.title}</span>
                </div>
                {project.universe.style && (
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-foreground-secondary">Style:</span>
                    <span className="text-xs font-medium text-primary">
                      {project.universe.style.replace(/_/g, " ")}
                    </span>
                  </div>
                )}
              </div>

              {currentProject?.id === project.id && (
                <div className="mt-3 pt-3 border-t border-border">
                  <span className="text-xs font-medium text-primary">✓ Projet actif</span>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
