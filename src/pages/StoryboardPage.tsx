import { useState } from "react"
import { Folder, Users, Film } from "lucide-react"

// Sous-pages (à créer)
import ProjectTab from "../components/storyboard/ProjectTab"
import CharactersLocationsTab from "../components/storyboard/CharactersLocationsTab"
import StoryboardEditorTab from "../components/storyboard/StoryboardEditorTab"

type StoryboardTab = "project" | "characters-locations" | "editor"

export default function StoryboardPage() {
  const [activeTab, setActiveTab] = useState<StoryboardTab>("project")

  const tabs = [
    {
      id: "project" as StoryboardTab,
      label: "Projet",
      icon: Folder,
      component: ProjectTab,
    },
    {
      id: "characters-locations" as StoryboardTab,
      label: "Personnages & Lieux",
      icon: Users,
      component: CharactersLocationsTab,
    },
    {
      id: "editor" as StoryboardTab,
      label: "Éditeur Storyboard",
      icon: Film,
      component: StoryboardEditorTab,
    },
  ]

  const ActiveComponent = tabs.find((tab) => tab.id === activeTab)?.component

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground">Storyboard</h2>
        <p className="text-sm text-foreground-secondary mt-1">
          Créez et gérez vos storyboards, personnages et environnements
        </p>
      </div>

      {/* Navigation des sous-onglets */}
      <div className="border-b border-border mb-6">
        <nav className="flex gap-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id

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
            )
          })}
        </nav>
      </div>

      {/* Contenu de l'onglet actif */}
      <div className="flex-1 overflow-auto">
        {ActiveComponent && <ActiveComponent />}
      </div>
    </div>
  )
}
