# Design System - Movie Maker (Light Theme - Inspiré VEED.io)

## 🎨 Philosophie du Design

Design **moderne, épuré et professionnel** inspiré de VEED.io et des outils de création vidéo contemporains.

### Principes directeurs :
1. **Light & Aéré** : Fond clair avec beaucoup d'espace blanc
2. **Couleur primaire violette** : Accent violet/mauve moderne
3. **Subtilité** : Bordures fines, ombres légères, transitions douces
4. **Compacité** : Boutons et inputs de taille raisonnable (pas trop gros)
5. **Professionnalisme** : Design épuré type SaaS moderne

---

## 🎨 Palette de couleurs

### Thème principal : "Creative Light"

#### Couleurs de base
```css
/* Backgrounds */
--background: 0 0% 100%              /* #ffffff - Blanc pur */
--background-secondary: 240 5% 96%   /* #f5f5f7 - Gris très clair */
--background-tertiary: 240 5% 98%    /* #fafafa - Presque blanc */

/* Foregrounds */
--foreground: 240 10% 10%            /* #18181b - Presque noir */
--foreground-secondary: 240 5% 40%   /* #71717a - Gris moyen */
--foreground-tertiary: 240 4% 60%    /* #a1a1aa - Gris clair */

/* Borders */
--border: 240 6% 90%                 /* #e4e4e7 - Bordure claire */
--border-hover: 240 6% 80%           /* #d4d4d8 - Bordure hover */
```

#### Couleur primaire - Violet VEED
```css
--primary: 262 83% 58%               /* #8b5cf6 - Violet vibrant */
--primary-hover: 262 83% 52%         /* #7c3aed - Violet foncé */
--primary-light: 262 90% 95%         /* #f3efff - Violet très clair */
--primary-foreground: 0 0% 100%      /* Texte blanc sur violet */
```

#### Couleurs sémantiques
```css
/* Success - Vert */
--success: 142 76% 36%               /* #16a34a - Vert moderne */
--success-light: 142 76% 95%         /* #dcfce7 - Vert clair */

/* Warning - Orange */
--warning: 25 95% 53%                /* #f97316 - Orange vif */
--warning-light: 25 95% 95%          /* #ffedd5 - Orange clair */

/* Error - Rouge */
--error: 0 84% 60%                   /* #ef4444 - Rouge moderne */
--error-light: 0 84% 95%             /* #fee2e2 - Rouge clair */

/* Info - Bleu */
--info: 221 83% 53%                  /* #3b82f6 - Bleu */
--info-light: 221 83% 95%            /* #dbeafe - Bleu clair */
```

---

## 📏 Système d'espacement

### Scale d'espacement réduite (plus compact)
```css
--spacing-0: 0px
--spacing-0.5: 2px     /* Très petit */
--spacing-1: 4px       /* 0.25rem */
--spacing-1.5: 6px     /* Micro */
--spacing-2: 8px       /* 0.5rem */
--spacing-2.5: 10px
--spacing-3: 12px      /* 0.75rem */
--spacing-4: 16px      /* 1rem - Base */
--spacing-5: 20px
--spacing-6: 24px
--spacing-8: 32px
--spacing-10: 40px
--spacing-12: 48px
```

### Usage recommandé (plus compact)
- **Padding interne boutons** : `spacing-2` / `spacing-3` (8px / 12px)
- **Padding inputs** : `spacing-2.5` / `spacing-3` (10px / 12px)
- **Gap entre éléments** : `spacing-4` (16px)
- **Padding cards** : `spacing-4` / `spacing-5` (16px / 20px)
- **Margin sections** : `spacing-8` (32px)

---

## 🔤 Typographie

### Police de caractères
```css
/* Principale - Inter (moderne et professionnelle) */
--font-sans: 'Inter', system-ui, -apple-system, sans-serif

/* Monospace - Pour le code */
--font-mono: 'JetBrains Mono', 'Fira Code', monospace
```

### Scale typographique (plus modeste)
```css
/* Titres - plus petits */
--text-h1: 2rem        /* 32px - Page titles */
--text-h2: 1.5rem      /* 24px - Section titles */
--text-h3: 1.25rem     /* 20px - Subsection */
--text-h4: 1.125rem    /* 18px - Card titles */

/* Corps de texte */
--text-base: 0.875rem  /* 14px - Base text (plus petit!) */
--text-sm: 0.8125rem   /* 13px - Secondary */
--text-xs: 0.75rem     /* 12px - Captions */

/* Poids */
--font-regular: 400
--font-medium: 500
--font-semibold: 600
--font-bold: 700
```

---

## 🔲 Bordures et Rayons

### Border radius (plus subtils)
```css
--radius-sm: 4px       /* Petits éléments */
--radius-md: 6px       /* Par défaut - plus subtil! */
--radius-lg: 8px       /* Cards */
--radius-xl: 12px      /* Modals */
--radius-full: 9999px  /* Pills */
```

### Border width
```css
--border-1: 1px        /* Par défaut */
--border-2: 2px        /* Emphase légère */
```

---

## 🎭 Ombres (plus légères)

```css
--shadow-xs: 0 1px 2px 0 rgb(0 0 0 / 0.05)
--shadow-sm: 0 1px 3px 0 rgb(0 0 0 / 0.08)
--shadow-md: 0 4px 6px -1px rgb(0 0 0 / 0.08)
--shadow-lg: 0 10px 15px -3px rgb(0 0 0 / 0.08)
--shadow-xl: 0 20px 25px -5px rgb(0 0 0 / 0.08)
```

---

## 📦 Composants

### Boutons (plus compacts)

#### Primary Button
```tsx
className="
  bg-primary hover:bg-primary-hover
  text-white text-sm font-medium
  px-4 py-2          // Plus petit : 16px horizontal, 8px vertical
  rounded-md         // 6px border-radius
  transition-all duration-200
  shadow-sm hover:shadow-md
  focus:outline-none focus:ring-2 focus:ring-primary/20
"
```

#### Secondary Button
```tsx
className="
  bg-white hover:bg-background-secondary
  text-foreground border border-border
  px-4 py-2
  rounded-md
  text-sm font-medium
  transition-all duration-200
  focus:outline-none focus:ring-2 focus:ring-primary/20
"
```

#### Ghost Button
```tsx
className="
  bg-transparent hover:bg-background-secondary
  text-foreground-secondary hover:text-foreground
  px-3 py-1.5       // Encore plus petit
  rounded-md
  text-sm font-medium
  transition-all duration-200
"
```

### Inputs (plus raffinés)

```tsx
className="
  w-full
  bg-white
  text-foreground text-sm
  border border-border
  rounded-md         // 6px
  px-3 py-2         // 12px horizontal, 8px vertical
  transition-all duration-200
  focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20
  placeholder:text-foreground-tertiary
"
```

### Cards (légers)

```tsx
className="
  bg-white
  border border-border
  rounded-lg        // 8px
  p-4              // 16px padding
  shadow-sm hover:shadow-md
  transition-all duration-200
"
```

---

## 🎨 Composants spécifiques

### Sidebar/Panel
```tsx
className="
  w-64             // 256px
  bg-background-secondary
  border-r border-border
  p-4
  overflow-y-auto
"
```

### Header/Navigation
```tsx
className="
  h-14             // 56px - plus compact
  bg-white
  border-b border-border
  px-6
  flex items-center justify-between
"
```

### Drag Zone
```tsx
className="
  border-2 border-dashed border-border
  rounded-lg
  bg-background-tertiary
  p-6
  hover:border-primary hover:bg-primary-light/30
  transition-all duration-200
"
```

---

## ✅ Différences clés avec le thème sombre

| Aspect | Ancien (Dark) | Nouveau (Light VEED) |
|--------|---------------|----------------------|
| **Fond** | #0a0a0f (noir) | #ffffff (blanc) |
| **Couleur primaire** | Bleu #3b82f6 | Violet #8b5cf6 |
| **Boutons padding** | 16px/12px | 16px/8px (plus plats) |
| **Border-radius** | 8-12px | 4-6px (plus subtils) |
| **Text base** | 16px | 14px (plus compact) |
| **Ombres** | Fortes (0.3-0.6) | Légères (0.05-0.08) |
| **Style** | Cinématique sombre | SaaS moderne clair |

---

## 🎯 Objectif final

Un design qui ressemble à **VEED.io, Figma, Linear** :
- Clair et aéré
- Violet comme accent
- Compact et professionnel
- Ombres subtiles
- Transitions douces
