# Phase 0 - Objectifs et Livrables

## 🎯 Objectif principal

Créer une **application complète visuellement** avec navigation fonctionnelle et tous les formulaires/interfaces, mais **SANS intégration AI réelle**.

C'est comme un **prototype interactif Figma**, mais construit avec de vrais composants React.

---

## ✅ Ce qui DOIT être fait en Phase 0

### 1. Design System complet ✨
- [x] Palette de couleurs définie (Cinema Dark)
- [x] Variables CSS pour tout (couleurs, espacements, etc.)
- [x] Configuration Tailwind complète
- [ ] Tous les composants UI de base créés et testés
- [ ] Page de démonstration (DesignShowcase)

### 2. Navigation complète 🧭
- [ ] Layout principal avec header/sidebar
- [ ] 3 onglets principaux fonctionnels :
  - [ ] Tab 1 : Création d'image
  - [ ] Tab 2 : Création de vidéo
  - [ ] Tab 3 : Storyboard (avec 3 sous-onglets)
- [ ] Navigation fluide entre les onglets (React Router)
- [ ] État actif visible (highlight du tab actif)

### 3. Onglet 1 - Création d'Image 🖼️
- [ ] **Formulaire COMPLET** avec TOUS les champs :
  - [ ] Informations générales (titre, description)
  - [ ] Localisation et temps
  - [ ] Environnement (météo, saison, atmosphere, lighting)
  - [ ] Personnages (liste, émotions, actions, vêtements)
  - [ ] Caméra (type, angle, mouvement, lentille, etc.)
  - [ ] Mood
- [ ] **Boutons d'action** (mockés) :
  - [ ] "Remplir aléatoirement" → remplit le form avec valeurs random
  - [ ] "Améliorer avec AI" → affiche un toast "Feature coming in Phase 1"
  - [ ] "Copier JSON" → copie le JSON dans clipboard
  - [ ] "Exporter JSON" → télécharge un fichier .json
  - [ ] "Générer l'image" → affiche une image placeholder
- [ ] **Preview à droite** :
  - [ ] Zone de preview de l'image (placeholder)
  - [ ] Affichage du JSON formaté (toggle)
- [ ] **Validation** :
  - [ ] Champs requis validés
  - [ ] Messages d'erreur inline

### 4. Onglet 2 - Création de Vidéo 🎬
- [ ] **Tout de l'onglet 1** + sections vidéo :
  - [ ] Configuration vidéo (0, 1 ou 2 images)
  - [ ] Sélection/upload d'images sources
  - [ ] Paramètres de génération (modèle, durée, FPS, résolution)
  - [ ] Audio (type de son, description)
  - [ ] Dialogues (liste avec timeline visuelle)
- [ ] **Boutons d'action** (mockés) :
  - [ ] Tous ceux de l'onglet 1
  - [ ] "Générer la vidéo" → affiche vidéo placeholder
- [ ] **Preview** :
  - [ ] Player vidéo (avec placeholder)
  - [ ] Statut de génération mockée (progress bar)

### 5. Onglet 3 - Storyboard 📋

#### Sous-onglet 1 : Projet
- [ ] **Formulaire création de projet** :
  - [ ] Titre, description
  - [ ] Configuration Universe (style visuel)
- [ ] **Liste des projets** :
  - [ ] Cards affichant les projets mockés
  - [ ] Boutons éditer/supprimer
  - [ ] Bouton "Nouveau projet"

#### Sous-onglet 2 : Personnages & Lieux
- [ ] **Bibliothèque de personnages** :
  - [ ] Grille de CharacterCards (données mockées)
  - [ ] Modal détails personnage
  - [ ] Formulaire création personnage complet
- [ ] **Bibliothèque de lieux** :
  - [ ] Grille de LocationCards
  - [ ] Upload d'images (mockée)
- [ ] **Filtres** :
  - [ ] Barre de filtres (tags, personnage, lieu, etc.)
  - [ ] Fonctionnels sur les données mockées

#### Sous-onglet 3 : Éditeur Storyboard
- [ ] **Layout 3 colonnes** :
  - [ ] Panneau gauche : mini-bibliothèque d'images
  - [ ] Canvas central : timeline/storyboard
  - [ ] Panneau droit : propriétés
- [ ] **Canvas de storyboard** :
  - [ ] Slots pour drag & drop d'images
  - [ ] Rangées horizontales empilables verticalement
  - [ ] Espaces entre images pour vidéos
  - [ ] Numérotation automatique
- [ ] **Drag & Drop** :
  - [ ] Fonctionnel depuis panneau gauche vers canvas
  - [ ] Réorganisation des images
  - [ ] Preview au hover
- [ ] **Actions** :
  - [ ] Bouton "Générer vidéo" entre 2 images (mocké)
  - [ ] Bouton "Importer vidéo" (mocké)
  - [ ] Timeline avec durées mockées

### 6. Bibliothèque globale 📚
- [ ] **Composant LibraryPanel** réutilisable
- [ ] **Filtres fonctionnels** :
  - [ ] Par type (image, video, character, location)
  - [ ] Par tags
  - [ ] Par projet, scène, personnage, lieu
  - [ ] Par date
  - [ ] Par source (generated/imported)
- [ ] **Vue Grid/List** :
  - [ ] Toggle entre les 2 vues
  - [ ] Tri (date, nom, usage, type)
- [ ] **Actions sur items** :
  - [ ] Sélection multiple
  - [ ] Éditer métadonnées
  - [ ] Supprimer
  - [ ] Drag vers canvas

### 7. Système de notifications 🔔
- [ ] **ToastContainer** (position bottom-right)
- [ ] **Types de toasts** :
  - [ ] Success (vert)
  - [ ] Error (rouge)
  - [ ] Warning (orange)
  - [ ] Info (bleu)
- [ ] **Features** :
  - [ ] Auto-dismiss après X secondes
  - [ ] Bouton close
  - [ ] Action button optionnel
  - [ ] Animations slide-in/fade-out
- [ ] **Utilisation** :
  - [ ] Afficher toast à chaque action mockée
  - [ ] Messages d'erreur dans toasts
  - [ ] Confirmations de succès

### 8. Import/Export 📥📤
- [ ] **Export** :
  - [ ] Bouton "Exporter le projet"
  - [ ] Modal de configuration (choisir quoi exporter)
  - [ ] Génération fichier JSON (mocké)
  - [ ] Download automatique
- [ ] **Import** :
  - [ ] Bouton "Importer un projet"
  - [ ] Upload fichier JSON
  - [ ] Parser et afficher preview
  - [ ] Confirmer et ajouter au store

### 9. State Management (Zustand) 🗄️
- [ ] **projectStore** :
  - [ ] CRUD projets
  - [ ] Projet actuel
- [ ] **libraryStore** :
  - [ ] Items de bibliothèque
  - [ ] Filtres
  - [ ] Sélection multiple
- [ ] **toastStore** :
  - [ ] Liste de toasts
  - [ ] Ajouter/retirer toast
- [ ] **uiStore** :
  - [ ] Tab actif
  - [ ] Sub-tab actif
  - [ ] Sidebar ouverte/fermée
- [ ] **Données mockées** :
  - [ ] Initialisées dans les stores au chargement

### 10. Responsive Design 📱
- [ ] **Mobile** :
  - [ ] Navigation bottom-bar
  - [ ] Modals fullscreen
  - [ ] Formulaires en colonne unique
- [ ] **Tablet** :
  - [ ] Layout 2 colonnes
  - [ ] Sidebars collapsibles
- [ ] **Desktop** :
  - [ ] 3 colonnes dans l'éditeur storyboard
  - [ ] Utilisation complète de l'espace

### 11. Polish et UX 💅
- [ ] **Animations** :
  - [ ] Transitions entre tabs
  - [ ] Drag & drop animé
  - [ ] Loading states
  - [ ] Hover effects
- [ ] **Accessibilité** :
  - [ ] Labels ARIA
  - [ ] Navigation clavier
  - [ ] Focus states visibles
  - [ ] Contraste suffisant
- [ ] **Tooltips** :
  - [ ] Sur boutons complexes
  - [ ] Sur champs de formulaire
- [ ] **Skeleton loaders** :
  - [ ] Pour les listes
  - [ ] Pour les previews

---

## ❌ Ce qui NE doit PAS être fait en Phase 0

### Pas d'intégration AI réelle
- ❌ Pas d'appel à Stable Diffusion, DALL-E, etc.
- ❌ Pas de génération réelle d'images
- ❌ Pas de génération réelle de vidéos
- ❌ Pas d'enhancement de prompts par LLM

### Pas de backend
- ❌ Pas de NestJS
- ❌ Pas de base de données
- ❌ Pas d'API endpoints
- ❌ Pas d'authentification

### Pas de stockage persistant
- ❌ Pas de PostgreSQL
- ❌ Pas de Prisma
- ❌ Tout reste en mémoire (stores Zustand)
- ❌ Pas de synchronisation serveur

---

## 🎬 Résultat final Phase 0

À la fin de la Phase 0, vous devez avoir :

### Une application complète qui :
✅ **Ressemble** exactement à l'application finale
✅ **Navigue** parfaitement entre tous les onglets
✅ **Affiche** tous les formulaires et interfaces
✅ **Réagit** aux interactions (clics, drag & drop, etc.)
✅ **Utilise** le design system de manière cohérente
✅ **Fonctionne** sur mobile, tablet et desktop

### Mais qui :
⚠️ Utilise des **données mockées** (personnages, images, vidéos exemples)
⚠️ Affiche des **placeholders** au lieu de vraies images/vidéos générées
⚠️ Simule les **actions AI** avec des toasts "Coming in Phase 1"
⚠️ Ne **persiste rien** (tout disparaît au refresh)

---

## 📊 Estimation

### Temps de développement :
- **Design System** : 1-2 jours
- **Layout et navigation** : 1 jour
- **Onglets 1 & 2 (formulaires)** : 3-4 jours
- **Onglet 3 (storyboard)** : 4-5 jours
- **Bibliothèque et filtres** : 2-3 jours
- **Polish et responsive** : 2-3 jours

**Total estimé** : 15-20 jours de développement

### Complexité par ordre :
1. 🔴 **Très complexe** : Éditeur storyboard avec drag & drop
2. 🟠 **Complexe** : Formulaires création image/vidéo
3. 🟡 **Moyen** : Bibliothèque avec filtres
4. 🟢 **Simple** : Navigation, layout, toasts

---

## 🎯 Critères de validation Phase 0

Phase 0 est terminée quand :

- [ ] Un utilisateur peut naviguer dans toute l'application sans se bloquer
- [ ] Tous les formulaires sont visibles et remplis avec des données
- [ ] Le drag & drop fonctionne dans l'éditeur storyboard
- [ ] Les filtres de la bibliothèque fonctionnent
- [ ] L'application est responsive (mobile, tablet, desktop)
- [ ] Le design est cohérent partout (pas de composants sans style)
- [ ] Les toasts s'affichent pour toutes les actions
- [ ] On peut exporter/importer des projets JSON
- [ ] L'application ressemble à un vrai produit professionnel

---

## 🚀 Après Phase 0 : Phase 1

Une fois Phase 0 validée, Phase 1 consistera à :
- Connecter les vrais modèles AI
- Remplacer les placeholders par de vraies générations
- Implémenter la vraie logique de génération
- Gérer les états de chargement réels
- Stocker localement (IndexedDB)

Mais Phase 0 sera la **fondation solide** sur laquelle tout le reste sera construit.

---

## 📝 Note importante

**Le temps investi en Phase 0 sur le design et l'UX n'est PAS du temps perdu !**

C'est au contraire du temps gagné pour la suite car :
- ✅ Vous validez l'UX avant d'investir dans l'AI
- ✅ Vous détectez les problèmes de design tôt
- ✅ Vous pouvez montrer l'app à des utilisateurs pour feedback
- ✅ Les Phases suivantes seront juste du "branchement" de fonctionnalités

---

**Phase 0 = Prototype fonctionnel haute-fidélité avec design professionnel** 🎨
