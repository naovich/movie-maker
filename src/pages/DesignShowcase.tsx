import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/Select";

export default function DesignShowcase() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-5xl px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2 text-foreground">
            Design System
          </h1>
          <p className="text-foreground-secondary">
            Thème light inspiré de VEED.io - Moderne, épuré et professionnel
          </p>
        </div>

        {/* Palette de couleurs */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Couleurs
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card p-4">
              <div className="w-full h-20 bg-primary rounded-md mb-3"></div>
              <p className="text-sm font-medium">Primary</p>
              <p className="text-xs text-foreground-tertiary">#8b5cf6</p>
            </div>
            <div className="card p-4">
              <div className="w-full h-20 bg-success rounded-md mb-3"></div>
              <p className="text-sm font-medium">Success</p>
              <p className="text-xs text-foreground-tertiary">#16a34a</p>
            </div>
            <div className="card p-4">
              <div className="w-full h-20 bg-warning rounded-md mb-3"></div>
              <p className="text-sm font-medium">Warning</p>
              <p className="text-xs text-foreground-tertiary">#f97316</p>
            </div>
            <div className="card p-4">
              <div className="w-full h-20 bg-error rounded-md mb-3"></div>
              <p className="text-sm font-medium">Error</p>
              <p className="text-xs text-foreground-tertiary">#ef4444</p>
            </div>
          </div>
        </section>

        {/* Boutons */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Boutons
          </h2>
          <div className="space-y-6">
            <div>
              <p className="text-sm font-medium text-foreground-secondary mb-3">
                Variantes
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="btn-primary">Primary</button>
                <button className="btn-secondary">Secondary</button>
                <button className="btn-ghost">Ghost</button>
                <button className="btn-destructive">Destructive</button>
                <button className="btn-success">Success</button>
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground-secondary mb-3">
                États
              </p>
              <div className="flex flex-wrap gap-3">
                <button className="btn-primary">Normal</button>
                <button className="btn-primary" disabled>
                  Disabled (gris)
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Inputs */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Formulaires
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-group">
              <label className="form-label">Text Input</label>
              <input
                type="text"
                className="input"
                placeholder="Entrez du texte..."
              />
              <span className="form-hint">Ceci est une indication</span>
            </div>
            <div className="form-group">
              <label className="form-label">
                Select (options violet clair)
              </label>
              <Select>
                <SelectTrigger className="select">
                  <SelectValue placeholder="Sélectionnez une option" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="option1">
                    Option 1 - Hover pour voir violet clair
                  </SelectItem>
                  <SelectItem value="option2">Option 2</SelectItem>
                  <SelectItem value="option3">Option 3</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="form-group md:col-span-2">
              <label className="form-label">Textarea</label>
              <textarea
                className="textarea"
                placeholder="Description..."
              ></textarea>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="card">
              <h3 className="font-semibold mb-2">Basic Card</h3>
              <p className="text-sm text-foreground-secondary">
                Une card basique avec bordure et ombre légère.
              </p>
            </div>
            <div className="card-interactive">
              <h3 className="font-semibold mb-2">Interactive Card</h3>
              <p className="text-sm text-foreground-secondary">
                Passez la souris pour voir l'effet hover.
              </p>
            </div>
            <div className="card">
              <h3 className="font-semibold mb-3">Card avec badges</h3>
              <div className="flex flex-wrap gap-2">
                <span className="badge-primary">Primary</span>
                <span className="badge-success">Success</span>
                <span className="badge-error">Error</span>
              </div>
            </div>
          </div>
        </section>

        {/* Badges */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Badges
          </h2>
          <div className="flex flex-wrap gap-2">
            <span className="badge-primary">Primary</span>
            <span className="badge-secondary">Secondary</span>
            <span className="badge-success">Success</span>
            <span className="badge-error">Error</span>
          </div>
        </section>

        {/* Drag Zone */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Drag & Drop Zone
          </h2>
          <div className="drag-zone p-12 flex flex-col items-center justify-center">
            <svg
              className="text-foreground-tertiary mb-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p className="text-sm font-medium text-foreground-secondary mb-1">
              Glissez-déposez vos fichiers ici
            </p>
            <p className="text-xs text-foreground-tertiary">
              ou cliquez pour parcourir
            </p>
          </div>
        </section>

        {/* Typographie */}
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 text-foreground">
            Typographie
          </h2>
          <div className="space-y-3">
            <p className="text-4xl font-bold">Heading 1 - 32px</p>
            <p className="text-3xl font-semibold">Heading 2 - 24px</p>
            <p className="text-2xl font-semibold">Heading 3 - 20px</p>
            <p className="text-xl font-medium">Heading 4 - 18px</p>
            <p className="text-base">
              Base Text - 14px (le texte par défaut de l'app)
            </p>
            <p className="text-sm text-foreground-secondary">
              Small Text - 13px
            </p>
            <p className="text-xs text-foreground-tertiary">
              Extra Small - 12px
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
