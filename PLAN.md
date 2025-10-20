# Plan de développement - Movie Maker

## 📋 PHASE 0 : Prototype UI/UX (ACTUELLE)

**Objectif** : Interface complète et fonctionnelle (navigation, formulaires) avec données mockées, sans intégration AI réelle.

---

### 🎯 Partie 0 : Design System (PRIORITÉ ABSOLUE)

> ⚠️ **Important** : Cette partie doit être complétée AVANT de coder les composants.
> Le design system garantit la cohérence visuelle et facilite les modifications futures.

#### 0.1 Configuration du thème Tailwind
- [ ] Lire et comprendre [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md)
- [ ] Copier `tailwind.config.example.js` → `tailwind.config.js`
- [ ] Copier `src/styles/globals.example.css` → `src/styles/globals.css`
- [ ] Importer globals.css dans le main/index
- [ ] Installer les plugins Tailwind :
  ```bash
  npm install -D @tailwindcss/forms tailwindcss-animate
  ```

#### 0.2 Polices de caractères
- [ ] Installer Inter (Google Fonts ou npm)
  ```bash
  npm install @fontsource/inter
  ```
- [ ] Installer JetBrains Mono pour le code
  ```bash
  npm install @fontsource/jetbrains-mono
  ```
- [ ] Importer les polices dans globals.css

#### 0.3 Création des composants UI de base avec le Design System
- [ ] Créer `src/components/ui/Button.tsx` avec toutes les variantes :
  - [ ] Primary, Secondary, Ghost, Destructive, Success
  - [ ] Utiliser les classes du design system (.btn-primary, etc.)
  - [ ] Ajouter les états hover/focus/active/disabled
- [ ] Créer `src/components/ui/Input.tsx`
  - [ ] Utiliser les classes .input
  - [ ] Variantes: text, email, number, password
- [ ] Créer `src/components/ui/Select.tsx`
  - [ ] Utiliser les classes .select
- [ ] Créer `src/components/ui/Textarea.tsx`
  - [ ] Utiliser les classes .textarea
- [ ] Créer `src/components/ui/Card.tsx`
  - [ ] Variantes: normal, interactive
  - [ ] Utiliser les classes .card
- [ ] Créer `src/components/ui/Badge.tsx`
  - [ ] Variantes de couleur (primary, secondary, success, error)
- [ ] Créer `src/components/ui/Label.tsx`
  - [ ] Pour les form labels

#### 0.4 Test du Design System
- [ ] Créer une page de démonstration `src/pages/DesignShowcase.tsx`
- [ ] Afficher tous les composants UI avec toutes leurs variantes
- [ ] Vérifier les couleurs, espacements, typographie
- [ ] Tester les états interactifs (hover, focus, disabled)
- [ ] Vérifier le responsive
- [ ] Valider l'accessibilité (contraste, focus visible)

#### 0.5 Documentation des patterns
- [ ] Créer `src/styles/README.md` avec :
  - [ ] Guide d'utilisation du design system
  - [ ] Exemples de layouts courants
  - [ ] Guide de responsive design
  - [ ] Bonnes pratiques

---

### 🎯 Partie 1 : Configuration initiale du projet

#### 1.1 Setup React + Vite
- [ ] Initialiser projet React avec Vite + TypeScript dans le dossier actuel
  ```bash
  npm create vite@latest . -- --template react-ts
  # Répondre "yes" (y) si demandé de continuer dans un dossier non vide
  npm install
  ```
- [ ] Configurer Tailwind CSS
  ```bash
  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p
  ```
- [ ] Installer les plugins Tailwind
  ```bash
  npm install -D @tailwindcss/forms tailwindcss-animate
  ```
- [ ] Installer les polices
  ```bash
  npm install @fontsource/inter @fontsource/jetbrains-mono
  ```
- [ ] Copier les fichiers de configuration du Design System :
  - [ ] `tailwind.config.example.js` → `tailwind.config.js`
  - [ ] `src/styles/globals.example.css` → `src/styles/globals.css`
  - [ ] Importer globals.css dans `src/main.tsx`
  - [ ] Importer les polices dans `src/main.tsx` ou globals.css
- [ ] Installer et configurer shadcn-ui
  ```bash
  npx shadcn-ui@latest init
  ```
- [ ] Installer Zustand pour state management
  ```bash
  npm install zustand
  ```
- [ ] Installer React Router
  ```bash
  npm install react-router-dom
  ```
- [ ] Installer des bibliothèques utiles
  ```bash
  npm install lucide-react clsx tailwind-merge
  npm install react-hook-form @hookform/resolvers zod
  npm install date-fns
  ```
- [ ] Setup Vitest pour les tests (optionnel pour Phase 0)
  ```bash
  npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
  ```
- [ ] Configurer Husky pour pre-commit hooks (optionnel pour Phase 0)
  ```bash
  npm install -D husky lint-staged
  npx husky init
  ```
- [ ] Créer structure de dossiers :
  ```
  src/
    components/
      ui/           # shadcn-ui components
      image/        # Composants création d'image
      video/        # Composants création de vidéo
      storyboard/   # Composants storyboard
      library/      # Composants bibliothèque
      common/       # Composants réutilisables
    pages/
      ImageCreation.tsx
      VideoCreation.tsx
      StoryboardCreation.tsx
    stores/         # Zustand stores
    types/          # (déjà créé)
    utils/
    hooks/
    mocks/          # Données mockées pour Phase 0
  ```

#### 1.2 Setup Zustand
- [ ] Créer store principal pour l'application
- [ ] Créer store pour la bibliothèque (`libraryStore`)
- [ ] Créer store pour les projets (`projectStore`)
- [ ] Créer store pour les toasts/notifications (`toastStore`)
- [ ] Créer store pour l'état UI (`uiStore`)

#### 1.3 Données mockées
- [ ] Créer fichier `src/mocks/characters.ts` avec 5-10 personnages exemples
- [ ] Créer fichier `src/mocks/images.ts` avec 10-20 images exemples
- [ ] Créer fichier `src/mocks/videos.ts` avec 5-10 vidéos exemples
- [ ] Créer fichier `src/mocks/storyboards.ts` avec 2-3 storyboards exemples
- [ ] Créer fichier `src/mocks/projects.ts` avec 1-2 projets exemples
- [ ] Créer fichier `src/mocks/library.ts` pour items de bibliothèque

---

### 🎯 Partie 2 : Layout et Navigation principale

#### 2.1 Layout de base
- [ ] Créer composant `MainLayout` avec header/footer
- [ ] Créer navigation principale avec 3 onglets :
  - [ ] Onglet 1 : "Création d'image"
  - [ ] Onglet 2 : "Création de vidéo"
  - [ ] Onglet 3 : "Storyboard"
- [ ] Implémenter routing avec React Router
- [ ] Créer composant `TabNavigation`
- [ ] Ajouter indicateur visuel de l'onglet actif

#### 2.2 Composants UI communs
- [ ] Composant `ToastNotification` (notification en bas à droite)
- [ ] Composant `ConfirmDialog` (pour confirmations)
- [ ] Composant `ErrorBoundary`
- [ ] Composant `LoadingSpinner`
- [ ] Composant `EmptyState` (états vides)
- [ ] Composant `Card` personnalisé pour les items

---

### 🎯 Partie 3 : Onglet 1 - Création d'image

#### 3.1 Structure de la page
- [ ] Créer layout de la page avec 2 colonnes :
  - [ ] Colonne gauche : Formulaire (scrollable)
  - [ ] Colonne droite : Preview + Actions
- [ ] Créer composant `ImageCreationForm`
- [ ] Créer composant `ImagePreview`

#### 3.2 Sections du formulaire
- [ ] **Section "Informations générales"**
  - [ ] Champ : Titre (input text)
  - [ ] Champ : Description (textarea)

- [ ] **Section "Localisation et Temps"**
  - [ ] Select : Location (LocationType)
  - [ ] Select : Time of Day (TimeOfDayType)

- [ ] **Section "Environnement"**
  - [ ] Groupe "Météo et Saison"
    - [ ] Select : Weather
    - [ ] Select : Season
    - [ ] Select : Atmosphere
  - [ ] Groupe "Couleurs et Ambiance"
    - [ ] Input : Dominant Colors
    - [ ] Input : Ambiance Sound

- [ ] **Section "Éclairage"** (Lighting)
  - [ ] Select : Source Type
  - [ ] Select : Effect
  - [ ] Select : Placement
  - [ ] Select : Color Temperature

- [ ] **Section "Personnages"**
  - [ ] Input nombre de personnages (PeopleCountType)
  - [ ] Liste de personnages avec :
    - [ ] Select personnage depuis bibliothèque
    - [ ] Select : Emotion (MoodExpression)
    - [ ] Select : Action (ActionType)
    - [ ] Select : Looking At
    - [ ] Select : Outfit (ClothingSet)
  - [ ] Bouton "Ajouter un personnage"

- [ ] **Section "Caméra"**
  - [ ] Groupe "Configuration"
    - [ ] Select : Camera Type
    - [ ] Select : Camera Style
    - [ ] Select : Lens
    - [ ] Select : Aperture
  - [ ] Groupe "Composition"
    - [ ] Select : Camera Angle
    - [ ] Select : Movement
    - [ ] Select : Bokeh
  - [ ] Groupe "Post-production"
    - [ ] Select : Color Grading
    - [ ] Input : Capture Year

- [ ] **Section "Mood"**
  - [ ] Select : Mode (MoodType)

#### 3.3 Actions et preview
- [ ] Bouton "Remplir aléatoirement" (génère des valeurs random valides)
- [ ] Bouton "Améliorer avec AI" (mockée pour Phase 0)
- [ ] Bouton "Copier JSON" (copie la config dans le clipboard)
- [ ] Bouton "Exporter JSON" (télécharge fichier .json)
- [ ] Bouton "Générer l'image" (mockée, affiche image placeholder)
- [ ] Preview de l'image générée (image placeholder)
- [ ] Afficher le JSON formaté (toggle on/off)

#### 3.4 Validation et UX
- [ ] Validation des champs requis
- [ ] Messages d'erreur inline
- [ ] Tooltips d'aide sur les champs complexes
- [ ] Auto-save dans localStorage (optionnel)

---

### 🎯 Partie 4 : Onglet 2 - Création de vidéo

#### 4.1 Structure de la page
- [ ] Réutiliser la même structure que l'onglet Image
- [ ] Étendre le formulaire avec sections vidéo spécifiques

#### 4.2 Sections additionnelles (en plus de celles de l'image)

- [ ] **Section "Configuration Vidéo"**
  - [ ] Radio buttons : Mode de génération
    - [ ] 0 images (text-to-video)
    - [ ] 1 image (start ou end)
    - [ ] 2 images (interpolation)
  - [ ] Si 1 image :
    - [ ] Radio : Image de départ OU Image de fin
    - [ ] Upload/Select image
  - [ ] Si 2 images :
    - [ ] Upload/Select image de départ
    - [ ] Upload/Select image de fin
  - [ ] Preview des images sélectionnées

- [ ] **Section "Paramètres de génération"**
  - [ ] Select : Modèle AI (mockée)
  - [ ] Select : Provider (runway, pika, etc.)
  - [ ] Input : Durée (secondes)
  - [ ] Input : Frame Rate (FPS)
  - [ ] Select : Résolution (720p, 1080p, 4K)

- [ ] **Section "Audio"**
  - [ ] Select : Type de son (SoundStyleType)
  - [ ] Input : Description du son
  - [ ] Preview audio (mockée)

- [ ] **Section "Dialogues"**
  - [ ] Liste des dialogues
  - [ ] Pour chaque dialogue :
    - [ ] Select : Personnage (speakerId)
    - [ ] Input : Texte
    - [ ] Input : Start Time (secondes)
    - [ ] Input : Duration (secondes)
    - [ ] Select : Emotion
    - [ ] Input : Gesture
    - [ ] Select : Look At (autre personnage)
    - [ ] Input : Silence après (secondes)
  - [ ] Bouton "Ajouter un dialogue"
  - [ ] Timeline visuelle des dialogues

#### 4.3 Actions et preview
- [ ] Toutes les actions de l'onglet Image +
- [ ] Bouton "Générer la vidéo" (mockée, affiche vidéo placeholder)
- [ ] Preview vidéo avec player
- [ ] Afficher le statut de génération (mockée)

---

### 🎯 Partie 5 : Onglet 3 - Storyboard (Structure principale)

#### 5.1 Navigation des sous-onglets
- [ ] Créer sous-navigation avec 3 onglets :
  - [ ] "Projet"
  - [ ] "Personnages & Lieux"
  - [ ] "Éditeur Storyboard"

---

### 🎯 Partie 6 : Sous-onglet "Projet"

#### 6.1 Formulaire Projet
- [ ] Section "Informations du projet"
  - [ ] Input : Titre
  - [ ] Textarea : Description
  - [ ] Bouton "Créer le projet"

#### 6.2 Configuration Universe
- [ ] Input : Titre de l'univers
- [ ] Textarea : Description de l'univers
- [ ] Select : Visual Style (VisualStyleType)

#### 6.3 Liste des projets
- [ ] Afficher liste des projets existants (mockées)
- [ ] Carte pour chaque projet avec :
  - [ ] Titre
  - [ ] Description
  - [ ] Thumbnail
  - [ ] Date de création
  - [ ] Bouton "Éditer"
  - [ ] Bouton "Supprimer"
- [ ] Bouton "Nouveau projet"

---

### 🎯 Partie 7 : Sous-onglet "Personnages & Lieux"

#### 7.1 Layout
- [ ] Barre de filtres en haut
- [ ] Grille d'items (personnages et lieux)

#### 7.2 Bibliothèque de personnages
- [ ] Composant `CharacterCard`
  - [ ] Photo du personnage
  - [ ] Nom
  - [ ] Infos rapides (âge, genre, ethnie)
  - [ ] Bouton "Voir détails"
  - [ ] Bouton "Éditer"
  - [ ] Bouton "Supprimer"
- [ ] Modal détails personnage :
  - [ ] Toutes les infos du `Character`
  - [ ] Photos (headshot, profile, fullbody, back)
  - [ ] Liste des vêtements (ClothingSet)
  - [ ] Voix profile

#### 7.3 Formulaire création personnage
- [ ] Modal/Page "Nouveau personnage"
- [ ] Section "Informations de base"
  - [ ] Input : Nom
  - [ ] Select : Genre
  - [ ] Select : Âge exact
  - [ ] Select : Ethnicité
  - [ ] Textarea : Description

- [ ] Section "Physique"
  - [ ] Liste : Traits immuables (chips editables)
  - [ ] Upload : Photos de référence

- [ ] Section "Cheveux"
  - [ ] Select : Type
  - [ ] Select : Couleur
  - [ ] Select : Longueur
  - [ ] Select : Style

- [ ] Section "Psychologie"
  - [ ] Liste : Personnalité (chips editables)
  - [ ] Liste : Défauts (chips editables)
  - [ ] Liste : Motivations (chips editables)

- [ ] Section "Garde-robe"
  - [ ] Liste des tenues (ClothingSet)
  - [ ] Pour chaque tenue :
    - [ ] Nom
    - [ ] Liste d'éléments
    - [ ] Images de référence
  - [ ] Bouton "Ajouter une tenue"

- [ ] Section "Voix"
  - [ ] Input : Voice ID
  - [ ] Input : Tone
  - [ ] Liste : Emotion Range
  - [ ] Input : Accent

#### 7.4 Bibliothèque de lieux
- [ ] Composant `LocationCard`
  - [ ] Image du lieu
  - [ ] Nom
  - [ ] Type (intérieur, extérieur, etc.)
  - [ ] Tags
- [ ] Upload de nouvelles images de lieux
- [ ] Formulaire pour catégoriser le lieu

#### 7.5 Import/Export
- [ ] Bouton "Importer depuis bibliothèque générale"
- [ ] Bouton "Importer fichier"
- [ ] Drag & drop pour upload d'images

---

### 🎯 Partie 8 : Sous-onglet "Éditeur Storyboard"

#### 8.1 Layout principal
- [ ] Panneau gauche (200-300px)
  - [ ] Mini-bibliothèque d'images
  - [ ] Filtres rapides
  - [ ] Liste des scènes du projet

- [ ] Zone centrale (canvas)
  - [ ] Timeline horizontale
  - [ ] Zones de drop pour images
  - [ ] Preview des images/vidéos
  - [ ] Contrôles de zoom

- [ ] Panneau droit (200-300px)
  - [ ] Propriétés de l'item sélectionné
  - [ ] Actions rapides
  - [ ] Export/Import

#### 8.2 Canvas de storyboard
- [ ] Composant `StoryboardCanvas`
- [ ] Rangée horizontale pour une séquence (Storyboard row)
  - [ ] Slots pour images (drag & drop)
  - [ ] Espaces entre images pour vidéos générées
  - [ ] Numérotation automatique
  - [ ] Bouton "+" pour ajouter une image
- [ ] Possibilité d'empiler plusieurs rows verticalement
- [ ] Bouton "Ajouter une rangée"

#### 8.3 Gestion des images dans le canvas
- [ ] Drag & drop depuis panneau gauche
- [ ] Click pour sélectionner une image
- [ ] Preview grande taille au hover
- [ ] Bouton "Supprimer" sur chaque image
- [ ] Réorganisation par drag & drop
- [ ] Duplicate image

#### 8.4 Génération de vidéos entre images
- [ ] Bouton entre 2 images : "Générer vidéo"
- [ ] Modal de configuration :
  - [ ] Durée
  - [ ] Modèle AI
  - [ ] Frame rate
  - [ ] Preview de la transition
- [ ] Placeholder vidéo (mockée en Phase 0)
- [ ] Statut de génération (progress bar mockée)

#### 8.5 Import de vidéos pré-générées
- [ ] Bouton "Importer vidéo"
- [ ] Sélectionner l'emplacement entre 2 images
- [ ] Upload de fichier vidéo
- [ ] Preview de la vidéo uploadée

#### 8.6 Timeline et contrôles
- [ ] Barre de timeline globale
- [ ] Indicateurs de durée pour chaque élément
- [ ] Zoom in/out
- [ ] Play preview (mockée)
- [ ] Markers pour timing

---

### 🎯 Partie 9 : Bibliothèque globale (Library)

#### 9.1 Composant `LibraryPanel`
- [ ] Barre de filtres
  - [ ] Search bar
  - [ ] Filtres par type (image, video, character, location)
  - [ ] Filtres par tags
  - [ ] Filtre par projet
  - [ ] Filtre par scène
  - [ ] Filtre par personnage
  - [ ] Filtre par lieu
  - [ ] Filtre par date
  - [ ] Filtre par source (generated/imported)

- [ ] Barre d'actions
  - [ ] Toggle view : Grid / List
  - [ ] Sort by : Date / Name / Usage / Type
  - [ ] Select multiple
  - [ ] Bouton "Import"
  - [ ] Bouton "Delete selected"

- [ ] Grille/Liste d'items
  - [ ] Composant `LibraryItemCard`
    - [ ] Thumbnail
    - [ ] Nom
    - [ ] Type (badge)
    - [ ] Tags (chips)
    - [ ] Usage count
    - [ ] Hover : Quick actions

#### 9.2 Gestion des tags
- [ ] Composant `TagManager`
- [ ] Ajouter des tags à un item
- [ ] Créer de nouveaux tags
- [ ] Autocomplete sur tags existants
- [ ] Couleurs pour les tags

#### 9.3 Actions sur items
- [ ] Click : Sélectionner
- [ ] Double-click : Ouvrir en grand
- [ ] Drag : Pour utiliser dans canvas
- [ ] Bouton "Éditer" : Modifier métadonnées
- [ ] Bouton "Supprimer"
- [ ] Bouton "Dupliquer"

---

### 🎯 Partie 10 : Import/Export

#### 10.1 Export de projet
- [ ] Bouton "Exporter le projet" dans menu
- [ ] Modal de configuration :
  - [ ] Choisir ce qui est exporté :
    - [ ] Projet JSON
    - [ ] Images
    - [ ] Personnages
    - [ ] Storyboards
  - [ ] Format : ZIP contenant tout
- [ ] Génération du fichier ZIP
- [ ] Download automatique

#### 10.2 Import de projet
- [ ] Bouton "Importer un projet"
- [ ] Upload fichier ZIP ou JSON
- [ ] Parser le contenu
- [ ] Afficher preview de ce qui sera importé
- [ ] Gestion des conflits (IDs existants)
- [ ] Bouton "Confirmer l'import"
- [ ] Ajouter au store

#### 10.3 Export d'images individuelles
- [ ] Bouton "Exporter" sur chaque image
- [ ] Formats : PNG, JPG
- [ ] Qualité configurable
- [ ] Copier dans clipboard

---

### 🎯 Partie 11 : Système de notifications (Toasts)

#### 11.1 Composant Toast
- [ ] Créer `ToastContainer` (position: bottom-right)
- [ ] Composant `Toast` avec :
  - [ ] Type : success, error, warning, info
  - [ ] Message
  - [ ] Icône selon le type
  - [ ] Durée configurable (default 3000ms)
  - [ ] Action button (optionnel)
  - [ ] Close button
  - [ ] Auto-dismiss
  - [ ] Animation d'apparition/disparition

#### 11.2 Utilisation
- [ ] Hook `useToast()`
- [ ] Intégrer dans toutes les actions :
  - [ ] Succès de génération
  - [ ] Erreurs
  - [ ] Confirmations
  - [ ] Warnings

---

### 🎯 Partie 12 : Gestion d'erreurs

#### 12.1 Error handling
- [ ] Créer hook `useErrorHandler()`
- [ ] Wrapper pour actions async
- [ ] Afficher toast en cas d'erreur
- [ ] Logger les erreurs (console pour Phase 0)

#### 12.2 Retry logic
- [ ] Bouton "Réessayer" dans toast d'erreur
- [ ] Sauvegarder le contexte de l'action
- [ ] Re-exécuter l'action au click

#### 12.3 States de chargement
- [ ] Composant `LoadingOverlay`
- [ ] Skeleton loaders pour les listes
- [ ] Progress bars pour générations

---

### 🎯 Partie 13 : Responsive Design

#### 13.1 Mobile
- [ ] Layout adaptatif pour mobile
- [ ] Navigation en bas pour mobile
- [ ] Modals en fullscreen sur mobile
- [ ] Touch gestures

#### 13.2 Tablet
- [ ] Layout 2 colonnes pour tablet
- [ ] Sidebars collapsibles

#### 13.3 Desktop
- [ ] Utiliser tout l'espace disponible
- [ ] Keyboard shortcuts

---

### 🎯 Partie 14 : Polish et finitions

#### 14.1 Animations
- [ ] Transitions fluides entre onglets
- [ ] Animations de drag & drop
- [ ] Loading states animés
- [ ] Hover effects

#### 14.2 Accessibilité
- [ ] Labels ARIA
- [ ] Navigation au clavier
- [ ] Focus states
- [ ] Contrast ratio

#### 14.3 Performance
- [ ] Lazy loading des images
- [ ] Virtual scrolling pour grandes listes
- [ ] Memoization des composants
- [ ] Optimisation des re-renders

#### 14.4 Documentation
- [ ] Tooltips d'aide
- [ ] Tour guidé (optionnel)
- [ ] Help modal avec FAQ

---

## 📊 Récapitulatif Phase 0

### Livrables attendus :
✅ Application React complète et navigable
✅ 3 onglets principaux fonctionnels
✅ Formulaires complets avec tous les champs
✅ Bibliothèque avec filtres et tags
✅ Éditeur de storyboard avec drag & drop
✅ Système de notifications
✅ Import/Export (mockés)
✅ Données mockées pour démonstration
✅ Design professionnel avec Tailwind + shadcn-ui

### Ce qui N'est PAS inclus en Phase 0 :
❌ Intégration AI réelle
❌ Génération d'images/vidéos
❌ Stockage backend
❌ Base de données
❌ Authentification

---

## 🚀 PHASE 1 : Intégration AI (À VENIR)

Cette phase viendra après la Phase 0 et consistera à :
- Connecter les formulaires aux vrais modèles AI
- Implémenter la génération réelle d'images
- Implémenter la génération réelle de vidéos
- Gérer les prompts et la communication avec les APIs AI
- Implémenter l'enhancement de prompts
- Gérer le stockage local (IndexedDB) pour persistence

---

## 📝 Notes pour l'implémentation

### Priorités :
1. **Haute** : Layout, navigation, formulaires de base
2. **Moyenne** : Bibliothèque, filtres, drag & drop
3. **Basse** : Animations, tooltips, tour guidé

### Technologies recommandées :
- **UI Components** : shadcn-ui (déjà configuré)
- **Forms** : react-hook-form + zod (validation)
- **Drag & Drop** : @dnd-kit/core
- **Icons** : lucide-react
- **Date/Time** : date-fns
- **Animations** : framer-motion
- **Toast** : sonner (ou custom)

### Structure des stores Zustand :
```typescript
// src/stores/projectStore.ts
interface ProjectStore {
  projects: Project[]
  currentProject: Project | null
  createProject: (project: Project) => void
  updateProject: (id: string, data: Partial<Project>) => void
  deleteProject: (id: string) => void
  setCurrentProject: (id: string) => void
}

// src/stores/libraryStore.ts
interface LibraryStore {
  items: LibraryItem[]
  filters: LibraryFilters
  selectedItems: string[]
  addItem: (item: LibraryItem) => void
  removeItem: (id: string) => void
  updateFilters: (filters: Partial<LibraryFilters>) => void
  selectItem: (id: string) => void
}

// src/stores/toastStore.ts
interface ToastStore {
  toasts: ToastNotification[]
  addToast: (toast: Omit<ToastNotification, 'id'>) => void
  removeToast: (id: string) => void
}

// src/stores/uiStore.ts
interface UIStore {
  currentTab: string
  currentSubTab: string
  sidebarOpen: boolean
  setCurrentTab: (tab: string) => void
  toggleSidebar: () => void
}
```
