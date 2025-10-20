# Quick Start - Movie Maker Phase 0

## 🚀 Démarrage rapide

Vous êtes dans le dossier `d:\Dev\Project\movie-maker`. Voici les étapes pour démarrer le projet :

---

## Étape 1 : Initialiser le projet React + Vite

```bash
# Créer le projet Vite dans le dossier actuel
npm create vite@latest . -- --template react-ts

# Lorsque demandé : "Current directory is not empty. Please choose how to proceed:"
# Choisir : "y" (pour continuer)

# Installer les dépendances
npm install
```

---

## Étape 2 : Installer Tailwind CSS et plugins

```bash
# Installer Tailwind
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Installer les plugins Tailwind
npm install -D @tailwindcss/forms tailwindcss-animate
```

---

## Étape 3 : Configurer le Design System

### 3.1 Copier les fichiers de configuration

```bash
# Copier tailwind.config
cp tailwind.config.example.js tailwind.config.js

# Créer le dossier styles s'il n'existe pas
mkdir -p src/styles

# Copier le fichier CSS global
cp src/styles/globals.example.css src/styles/globals.css
```

### 3.2 Installer les polices

```bash
npm install @fontsource/inter @fontsource/jetbrains-mono
```

### 3.3 Importer le CSS global et les polices

Modifier `src/main.tsx` :

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'

// Design System
import '@fontsource/inter'
import '@fontsource/jetbrains-mono'
import './styles/globals.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

---

## Étape 4 : Installer les dépendances supplémentaires

```bash
# State management
npm install zustand

# Routing
npm install react-router-dom

# UI utilities
npm install lucide-react clsx tailwind-merge

# Forms et validation
npm install react-hook-form @hookform/resolvers zod

# Utilitaires
npm install date-fns
```

---

## Étape 5 : Configurer shadcn-ui (optionnel mais recommandé)

```bash
npx shadcn-ui@latest init
```

Répondre aux questions :
- TypeScript: **Yes**
- Style: **Default**
- Base color: **Slate** (ou autre)
- CSS variables: **Yes**
- Tailwind config: **tailwind.config.js**
- Components: **src/components**
- Utils: **src/lib/utils**

---

## Étape 6 : Créer la structure de dossiers

```bash
# Créer les dossiers principaux
mkdir -p src/components/ui
mkdir -p src/components/image
mkdir -p src/components/video
mkdir -p src/components/storyboard
mkdir -p src/components/library
mkdir -p src/components/common
mkdir -p src/pages
mkdir -p src/stores
mkdir -p src/hooks
mkdir -p src/utils
mkdir -p src/mocks
```

---

## Étape 7 : Tester l'installation

```bash
# Lancer le serveur de développement
npm run dev
```

Ouvrir http://localhost:5173 dans votre navigateur.

---

## Étape 8 : Créer la page de démonstration du Design System

Créer `src/pages/DesignShowcase.tsx` :

```tsx
import React from 'react'

export default function DesignShowcase() {
  return (
    <div className="min-h-screen bg-background text-foreground p-8">
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold mb-8 text-gradient-primary">
          Design System - Movie Maker
        </h1>

        {/* Boutons */}
        <section className="section">
          <h2 className="section-title">Boutons</h2>
          <div className="flex gap-4 flex-wrap">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-secondary">Secondary Button</button>
            <button className="btn-ghost">Ghost Button</button>
            <button className="btn-destructive">Destructive Button</button>
            <button className="btn-success">Success Button</button>
            <button className="btn-primary" disabled>Disabled Button</button>
          </div>
        </section>

        {/* Inputs */}
        <section className="section">
          <h2 className="section-title">Inputs</h2>
          <div className="flex flex-col gap-4 max-w-md">
            <div className="form-group">
              <label className="form-label">Text Input</label>
              <input type="text" className="input" placeholder="Enter text..." />
              <span className="form-hint">This is a hint</span>
            </div>
            <div className="form-group">
              <label className="form-label">Select</label>
              <select className="select">
                <option>Option 1</option>
                <option>Option 2</option>
                <option>Option 3</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Textarea</label>
              <textarea className="textarea" placeholder="Enter description..."></textarea>
            </div>
          </div>
        </section>

        {/* Cards */}
        <section className="section">
          <h2 className="section-title">Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card">
              <h3 className="text-lg font-semibold mb-2">Basic Card</h3>
              <p className="text-foreground-muted">This is a basic card with some content.</p>
            </div>
            <div className="card-interactive">
              <h3 className="text-lg font-semibold mb-2">Interactive Card</h3>
              <p className="text-foreground-muted">Hover over me!</p>
            </div>
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Card with Badge</h3>
              <div className="flex gap-2">
                <span className="badge-primary">Primary</span>
                <span className="badge-secondary">Secondary</span>
                <span className="badge-success">Success</span>
              </div>
            </div>
          </div>
        </section>

        {/* Colors */}
        <section className="section">
          <h2 className="section-title">Palette de couleurs</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="card">
              <div className="w-full h-16 bg-primary rounded-md mb-2"></div>
              <p className="text-sm font-medium">Primary</p>
            </div>
            <div className="card">
              <div className="w-full h-16 bg-secondary rounded-md mb-2"></div>
              <p className="text-sm font-medium">Secondary</p>
            </div>
            <div className="card">
              <div className="w-full h-16 bg-success rounded-md mb-2"></div>
              <p className="text-sm font-medium">Success</p>
            </div>
            <div className="card">
              <div className="w-full h-16 bg-error rounded-md mb-2"></div>
              <p className="text-sm font-medium">Error</p>
            </div>
          </div>
        </section>

        {/* Drag Zone */}
        <section className="section">
          <h2 className="section-title">Drag Zone</h2>
          <div className="drag-zone h-40 flex items-center justify-center">
            <p className="text-foreground-muted">Drag and drop zone</p>
          </div>
        </section>
      </div>
    </div>
  )
}
```

Mettre à jour `src/App.tsx` :

```tsx
import DesignShowcase from './pages/DesignShowcase'

function App() {
  return <DesignShowcase />
}

export default App
```

---

## ✅ Vérification

Si tout fonctionne correctement, vous devriez voir :
- ✅ Fond sombre (#0a0a0f)
- ✅ Boutons colorés avec effets hover
- ✅ Inputs stylés
- ✅ Cards avec bordures et shadows
- ✅ Typographie Inter
- ✅ Palette de couleurs

---

## 🎯 Prochaines étapes

Une fois le design system validé, suivre le [PLAN.md](PLAN.md) :
- Partie 0 : Créer les composants UI de base
- Partie 1 : Setup des stores Zustand
- Partie 2 : Layout et navigation
- etc.

---

## 📚 Documentation

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) - Documentation complète du design system
- [PLAN.md](PLAN.md) - Plan détaillé de développement Phase 0
- [CLAUDE.md](CLAUDE.md) - Architecture globale du projet

---

## 🐛 Troubleshooting

### Erreur "Cannot find module './styles/globals.css'"
- Vérifier que le fichier existe : `src/styles/globals.css`
- Vérifier l'import dans `src/main.tsx`

### Tailwind ne fonctionne pas
- Vérifier `tailwind.config.js` : content doit pointer vers `./src/**/*.{js,ts,jsx,tsx}`
- Redémarrer le serveur dev : `Ctrl+C` puis `npm run dev`

### Les polices ne se chargent pas
- Vérifier les imports dans `src/main.tsx` :
  ```tsx
  import '@fontsource/inter'
  import '@fontsource/jetbrains-mono'
  ```
