import { useState } from "react"
import { Button, Input, Textarea, Card, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui"
import { Sparkles, Image as ImageIcon } from "lucide-react"

export default function ImagesPage() {
  const [prompt, setPrompt] = useState("")
  const [negativePrompt, setNegativePrompt] = useState("")
  const [width, setWidth] = useState("1024")
  const [height, setHeight] = useState("1024")
  const [model, setModel] = useState("")
  const [seed, setSeed] = useState("")

  const handleGenerate = () => {
    console.log("Génération d'image avec:", { prompt, negativePrompt, width, height, model, seed })
    // TODO: Intégration avec le store et l'API
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground">Création d'Images</h2>
        <p className="text-sm text-foreground-secondary mt-1">
          Générez des images avec l'IA à partir de vos descriptions
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulaire principal */}
        <div className="lg:col-span-2">
          <Card>
            <div className="space-y-4">
              <div>
                <label className="form-label">Description de l'image (Prompt)</label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Décrivez l'image que vous souhaitez générer... Ex: A beautiful sunset over mountains, cinematic lighting, photorealistic"
                  className="min-h-[120px]"
                />
                <span className="form-hint">
                  Soyez le plus précis possible pour obtenir de meilleurs résultats
                </span>
              </div>

              <div>
                <label className="form-label">Prompt négatif (optionnel)</label>
                <Textarea
                  value={negativePrompt}
                  onChange={(e) => setNegativePrompt(e.target.value)}
                  placeholder="Éléments à éviter... Ex: blurry, low quality, distorted"
                  className="min-h-[80px]"
                />
                <span className="form-hint">
                  Indiquez ce que vous ne voulez pas voir dans l'image
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Largeur</label>
                  <Select value={width} onValueChange={setWidth}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="512">512px</SelectItem>
                      <SelectItem value="768">768px</SelectItem>
                      <SelectItem value="1024">1024px</SelectItem>
                      <SelectItem value="1536">1536px</SelectItem>
                      <SelectItem value="2048">2048px</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <label className="form-label">Hauteur</label>
                  <Select value={height} onValueChange={setHeight}>
                    <SelectTrigger>
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="512">512px</SelectItem>
                      <SelectItem value="768">768px</SelectItem>
                      <SelectItem value="1024">1024px</SelectItem>
                      <SelectItem value="1536">1536px</SelectItem>
                      <SelectItem value="2048">2048px</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Modèle d'IA</label>
                <Select value={model} onValueChange={setModel}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner un modèle" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="stable-diffusion-xl">Stable Diffusion XL</SelectItem>
                    <SelectItem value="dalle-3">DALL-E 3</SelectItem>
                    <SelectItem value="midjourney">Midjourney</SelectItem>
                    <SelectItem value="firefly">Adobe Firefly</SelectItem>
                  </SelectContent>
                </Select>
                <span className="form-hint">
                  Choisissez le modèle d'IA pour la génération
                </span>
              </div>

              <div className="form-group">
                <label className="form-label">Seed (optionnel)</label>
                <Input
                  type="number"
                  value={seed}
                  onChange={(e) => setSeed(e.target.value)}
                  placeholder="Nombre aléatoire pour reproduire le résultat"
                />
                <span className="form-hint">
                  Utilisez le même seed pour reproduire une image
                </span>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  variant="primary"
                  onClick={handleGenerate}
                  disabled={!prompt || !model}
                >
                  <Sparkles className="w-4 h-4" />
                  Générer l'image
                </Button>
                <Button variant="secondary" onClick={() => {
                  setPrompt("")
                  setNegativePrompt("")
                  setSeed("")
                }}>
                  Réinitialiser
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Panneau latéral - Aperçu */}
        <div className="lg:col-span-1">
          <Card>
            <h3 className="font-semibold mb-4 text-foreground">Aperçu</h3>
            <div className="aspect-square bg-background-secondary rounded-md flex items-center justify-center mb-4">
              <div className="text-center">
                <ImageIcon className="w-12 h-12 text-foreground-tertiary mx-auto mb-2" />
                <p className="text-sm text-foreground-tertiary">
                  L'image générée apparaîtra ici
                </p>
              </div>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-foreground-secondary">Dimensions:</span>
                <span className="text-foreground font-medium">{width} × {height}px</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground-secondary">Modèle:</span>
                <span className="text-foreground font-medium">{model || "Non sélectionné"}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
