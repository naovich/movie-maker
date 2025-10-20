# Design System - Movie Maker

## 🎨 Philosophie du Design

L'application Movie Maker vise un design **professionnel, moderne et cinématique** qui reflète son objectif de création vidéo et storyboard.

### Principes directeurs :
1. **Cinématique** : Palette sombre inspirée des outils professionnels de création vidéo
2. **Hiérarchie claire** : Importance visuelle basée sur la fonction
3. **Espacement cohérent** : Système d'espacement prévisible et harmonieux
4. **Typographie lisible** : Contraste élevé pour une lecture facile sur fond sombre
5. **Feedback visuel** : États interactifs clairs (hover, active, disabled)

---

## 🎨 Palette de couleurs

### Thème principal : "Cinema Dark"

#### Couleurs de base
```css
/* Backgrounds */
--background: 222.2 84% 4.9%           /* #0a0a0f - Presque noir, base de l'app */
--background-elevated: 217 33% 8%      /* #0f1419 - Cards, panels */
--background-subtle: 220 40% 6%        /* #0c0d12 - Sections, zones */

/* Foregrounds */
--foreground: 210 40% 98%              /* #f9fafb - Texte principal */
--foreground-muted: 217 33% 70%        /* #a8b3c4 - Texte secondaire */
--foreground-subtle: 217 33% 50%       /* #6b7894 - Texte désactivé */

/* Borders */
--border: 217 33% 15%                  /* #1a1f2e - Bordures normales */
--border-focus: 217 91% 60%            /* #3b82f6 - Focus states */
```

#### Couleurs sémantiques
```css
/* Primary - Accent bleu cinéma */
--primary: 217 91% 60%                 /* #3b82f6 - Boutons principaux */
--primary-hover: 217 91% 50%           /* #2563eb */
--primary-active: 217 91% 40%          /* #1d4ed8 */

/* Secondary - Violet créatif */
--secondary: 262 83% 58%               /* #8b5cf6 - Accents créatifs */
--secondary-hover: 262 83% 48%         /* #7c3aed */

/* Success - Vert validation */
--success: 142 71% 45%                 /* #10b981 */
--success-hover: 142 71% 35%           /* #059669 */

/* Warning - Orange attention */
--warning: 38 92% 50%                  /* #f59e0b */
--warning-hover: 38 92% 40%            /* #d97706 */

/* Error - Rouge erreur */
--error: 0 72% 51%                     /* #ef4444 */
--error-hover: 0 72% 41%               /* #dc2626 */

/* Info - Cyan information */
--info: 199 89% 48%                    /* #0ea5e9 */
--info-hover: 199 89% 38%              /* #0284c7 */
```

#### Couleurs fonctionnelles
```css
/* Pour les éléments de l'interface */
--card: 217 33% 10%                    /* Cards/panels */
--card-hover: 217 33% 12%              /* Hover state */

--input-bg: 217 33% 8%                 /* Inputs background */
--input-border: 217 33% 15%            /* Inputs border */
--input-focus: 217 91% 60%             /* Inputs focus border */

--sidebar: 222 84% 5.5%                /* Sidebars */
--header: 222 84% 6%                   /* Header/navigation */

--modal-overlay: rgba(0, 0, 0, 0.8)    /* Modal backdrop */
--tooltip-bg: 217 33% 15%              /* Tooltips */
```

---

## 📏 Système d'espacement

### Scale d'espacement cohérente (basée sur 4px)
```css
--spacing-0: 0px
--spacing-1: 4px      /* 0.25rem */
--spacing-2: 8px      /* 0.5rem */
--spacing-3: 12px     /* 0.75rem */
--spacing-4: 16px     /* 1rem */    ← Base
--spacing-5: 20px     /* 1.25rem */
--spacing-6: 24px     /* 1.5rem */
--spacing-8: 32px     /* 2rem */
--spacing-10: 40px    /* 2.5rem */
--spacing-12: 48px    /* 3rem */
--spacing-16: 64px    /* 4rem */
--spacing-20: 80px    /* 5rem */
--spacing-24: 96px    /* 6rem */
```

### Usage recommandé
- **Padding interne des composants** : `spacing-4` (16px)
- **Gap entre composants** : `spacing-6` (24px)
- **Padding des sections** : `spacing-8` (32px)
- **Margin entre sections** : `spacing-12` (48px)

---

## 🔤 Typographie

### Police de caractères
```css
/* Principale - Inter (sans-serif moderne) */
--font-sans: 'Inter', system-ui, -apple-system, sans-serif

/* Monospace - Pour le code/JSON */
--font-mono: 'JetBrains Mono', 'Fira Code', monospace

/* Display - Pour les titres importants (optionnel) */
--font-display: 'Inter', sans-serif
```

### Scale typographique
```css
/* Titres */
--text-h1: 2.5rem      /* 40px - Page titles */
--text-h2: 2rem        /* 32px - Section titles */
--text-h3: 1.5rem      /* 24px - Subsection titles */
--text-h4: 1.25rem     /* 20px - Card titles */
--text-h5: 1.125rem    /* 18px - Small headings */

/* Corps de texte */
--text-base: 1rem      /* 16px - Base text */
--text-sm: 0.875rem    /* 14px - Secondary text */
--text-xs: 0.75rem     /* 12px - Captions, labels */

/* Line heights */
--leading-tight: 1.25
--leading-normal: 1.5
--leading-relaxed: 1.75
```

### Poids de police
```css
--font-light: 300
--font-normal: 400
--font-medium: 500
--font-semibold: 600
--font-bold: 700
```

---

## 🔲 Bordures et Rayons

### Border radius
```css
--radius-sm: 4px       /* Petits éléments (badges) */
--radius-md: 8px       /* Par défaut (boutons, inputs) */
--radius-lg: 12px      /* Cards, panels */
--radius-xl: 16px      /* Modals, large containers */
--radius-full: 9999px  /* Boutons ronds, avatars */
```

### Border width
```css
--border-1: 1px        /* Par défaut */
--border-2: 2px        /* Emphase */
--border-4: 4px        /* Focus très visible */
```

---

## 🎭 Ombres (Shadows)

### Élévation
```css
/* Ombres pour profondeur */
--shadow-sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.3)
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.4)
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.5)
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.6)

/* Glow effects pour accents */
--glow-primary: 0 0 20px rgb(59 130 246 / 0.3)
--glow-secondary: 0 0 20px rgb(139 92 246 / 0.3)
```

---

## 🎬 Animations et Transitions

### Durées
```css
--duration-fast: 150ms
--duration-normal: 250ms
--duration-slow: 350ms
```

### Easing
```css
--ease-in: cubic-bezier(0.4, 0, 1, 1)
--ease-out: cubic-bezier(0, 0, 0.2, 1)
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1)
```

---

## 📦 Composants de base

### Boutons

#### Primary Button
```tsx
className="
  bg-primary hover:bg-primary-hover active:bg-primary-active
  text-white font-medium
  px-spacing-4 py-spacing-3
  rounded-radius-md
  transition-all duration-normal
  shadow-md hover:shadow-lg
  focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background
"
```

#### Secondary Button
```tsx
className="
  bg-transparent hover:bg-card
  text-foreground border border-border
  px-spacing-4 py-spacing-3
  rounded-radius-md
  transition-all duration-normal
  focus:outline-none focus:ring-2 focus:ring-primary
"
```

#### Ghost Button
```tsx
className="
  bg-transparent hover:bg-card/50
  text-foreground-muted hover:text-foreground
  px-spacing-3 py-spacing-2
  rounded-radius-md
  transition-all duration-fast
"
```

### Inputs

#### Text Input
```tsx
className="
  w-full
  bg-input-bg
  text-foreground
  border border-input-border
  rounded-radius-md
  px-spacing-4 py-spacing-3
  transition-all duration-normal
  focus:outline-none focus:border-input-focus focus:ring-2 focus:ring-input-focus/20
  placeholder:text-foreground-subtle
"
```

#### Select
```tsx
className="
  w-full
  bg-input-bg
  text-foreground
  border border-input-border
  rounded-radius-md
  px-spacing-4 py-spacing-3
  pr-spacing-10
  transition-all duration-normal
  focus:outline-none focus:border-input-focus
  appearance-none
  cursor-pointer
"
```

### Cards

#### Base Card
```tsx
className="
  bg-card
  border border-border
  rounded-radius-lg
  p-spacing-6
  shadow-md
  hover:shadow-lg hover:border-border-focus/50
  transition-all duration-normal
"
```

#### Interactive Card (clickable)
```tsx
className="
  bg-card hover:bg-card-hover
  border border-border hover:border-border-focus
  rounded-radius-lg
  p-spacing-6
  shadow-md hover:shadow-xl
  transition-all duration-normal
  cursor-pointer
  group
"
```

---

## 🎨 Layout & Grid

### Container widths
```css
--container-sm: 640px
--container-md: 768px
--container-lg: 1024px
--container-xl: 1280px
--container-2xl: 1536px
```

### Grilles communes
```tsx
/* Grid 2 colonnes */
className="grid grid-cols-1 md:grid-cols-2 gap-spacing-6"

/* Grid 3 colonnes */
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-spacing-6"

/* Grid responsive avec auto-fit */
className="grid grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-spacing-6"
```

### Flexbox communes
```tsx
/* Center tout */
className="flex items-center justify-center"

/* Between avec center vertical */
className="flex items-center justify-between"

/* Colonne avec gap */
className="flex flex-col gap-spacing-4"
```

---

## 🎭 États interactifs

### Hover states
- Changement de `background-color` (+5-10% luminosité)
- Augmentation de `shadow`
- Changement subtil de `border-color`

### Focus states
- **TOUJOURS** un ring visible pour accessibilité
- `focus:ring-2 focus:ring-primary focus:ring-offset-2`

### Active states
- Légère réduction de luminosité
- Optionnel : légère `scale(0.98)` pour effet de pression

### Disabled states
```tsx
className="
  disabled:opacity-50
  disabled:cursor-not-allowed
  disabled:pointer-events-none
"
```

---

## 🎬 Composants spécifiques à l'app

### Timeline / Storyboard Canvas
```tsx
className="
  bg-background-subtle
  border-2 border-dashed border-border
  rounded-radius-lg
  p-spacing-8
  min-h-[400px]
  overflow-x-auto
"
```

### Slot pour image (drag zone)
```tsx
className="
  w-[200px] h-[150px]
  bg-card
  border-2 border-dashed border-border
  rounded-radius-md
  flex items-center justify-center
  transition-all duration-normal
  hover:border-primary hover:bg-primary/5
  cursor-pointer
"
```

### Preview vidéo/image
```tsx
className="
  aspect-video
  bg-background-elevated
  rounded-radius-lg
  overflow-hidden
  border border-border
  shadow-lg
"
```

### Sidebar/Panel
```tsx
className="
  w-[280px]
  bg-sidebar
  border-r border-border
  p-spacing-6
  overflow-y-auto
  flex flex-col gap-spacing-6
"
```

---

## 📱 Responsive Breakpoints

```tsx
// Tailwind default breakpoints
sm: '640px'   // Mobile large
md: '768px'   // Tablet
lg: '1024px'  // Desktop small
xl: '1280px'  // Desktop
2xl: '1536px' // Desktop large
```

### Usage patterns
```tsx
/* Mobile first */
className="
  text-sm md:text-base lg:text-lg
  p-4 md:p-6 lg:p-8
  flex-col md:flex-row
"
```

---

## 🎨 Thème clair (optionnel, future phase)

Pour supporter un thème clair plus tard, toutes les couleurs sont définies en variables CSS.
Il suffira de créer une classe `.light` qui override les variables.

---

## ✅ Checklist Design System

### Avant de coder un composant :
- [ ] Utiliser les variables de couleur (pas de couleurs hardcodées)
- [ ] Respecter l'échelle d'espacement (spacing-X)
- [ ] Appliquer les border-radius cohérents
- [ ] Ajouter les états hover/focus/active
- [ ] Vérifier l'accessibilité (contraste, focus visible)
- [ ] Tester le responsive
- [ ] Utiliser les transitions/animations définies

---

## 📚 Ressources

### Inspirations design :
- Adobe Premiere Pro (interface)
- DaVinci Resolve (panels)
- Figma (interactions)
- Linear (animations et polish)

### Plugins Tailwind utiles :
- `@tailwindcss/forms` - Meilleurs styles pour formulaires
- `@tailwindcss/typography` - Typographie riche
- `tailwindcss-animate` - Animations prêtes à l'emploi
