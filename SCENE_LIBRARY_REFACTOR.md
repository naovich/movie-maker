# Refonte: Bibliothèque de Scènes Indépendante

Date: 2025-10-24

## 🎯 Objectifs

1. Créer une bibliothèque de scènes indépendante des storyboards
2. Permettre la création/édition de scènes sans les ajouter au storyboard
3. Supprimer une scène du storyboard ne doit PAS la supprimer de la bibliothèque
4. Permettre l'édition complète des scènes avec visualisation dans le storyboard

## ✅ Changements Implémentés

### 1. Nouveau Store: `sceneStore.ts`

**Fichier créé:** [src/stores/sceneStore.ts](src/stores/sceneStore.ts)

Règles:
- ✅ Les scènes sont indépendantes des storyboards
- ✅ Une scène peut être utilisée dans plusieurs storyboards
- ✅ Supprimer une scène d'un storyboard ne la supprime pas de la bibliothèque
- ✅ Persisté dans localStorage via "scene-library-storage"

Actions disponibles:
```typescript
- addScene(scene: Video)           // Ajouter à la bibliothèque
- updateScene(id, updates)          // Mettre à jour une scène
- deleteScene(id)                   // Supprimer de la bibliothèque
- setCurrentScene(scene)            // Définir la scène en édition
- getSceneById(id)                  // Récupérer par ID
```

### 2. Mise à Jour de l'Interface Storyboard

**Fichier modifié:** [type/storyboard.ts](type/storyboard.ts)

Changements:
```typescript
export interface Storyboard {
  // Ancien (deprecated)
  video?: Video[]  // @deprecated Utilisez sceneIds

  // Nouveau (recommandé)
  sceneIds?: string[]  // Références aux scènes de la bibliothèque
}
```

**Rétrocompatibilité:** `video[]` est maintenu pour les anciens storyboards

### 3. Nouveau Composant: SceneEditorModal

**Fichier créé:** [src/components/storyboard/SceneEditorModal.tsx](src/components/storyboard/SceneEditorModal.tsx)

Fonctionnalités:
- ✅ Édition complète d'une scène (titre, description, images, personnages, lieu)
- ✅ Création de nouvelles scènes
- ✅ Choix entre Image ou Vidéo
- ✅ Champs pour image de début et de fin
- ✅ Section personnages (à implémenter complètement)
- ✅ Section lieu

Champs affichés:
- **Base:** Titre*, Description
- **Images:** Image de début, Image de fin
- **Personnages:** Liste des personnages présents
- **Lieu:** Type de lieu
- **Type:** Image ou Vidéo

### 4. Bibliothèque de Scènes Refaite

**Fichier réécrit:** [src/components/storyboard/StoryboardLibraryPanel.tsx](src/components/storyboard/StoryboardLibraryPanel.tsx)

Nouvelles fonctionnalités:
- ✅ Bouton "+ Nouvelle" pour créer une scène
- ✅ Bouton d'édition sur chaque scène (visible au hover)
- ✅ Drag & drop vers le storyboard (envoie `sceneId`)
- ✅ Recherche par titre
- ✅ Affichage du type (Image/Vidéo)
- ✅ Compteur de scènes

## 📋 Architecture Finale

### Flux de Données

```
┌─────────────────────┐
│  Scene Library      │
│  (sceneStore)       │
│                     │
│  - scenes: Video[]  │
│  - addScene()       │
│  - updateScene()    │
│  - deleteScene()    │
└──────────┬──────────┘
           │
           │ Scene ID Reference
           ▼
┌─────────────────────┐
│  Storyboard         │
│  (storyboardStore)  │
│                     │
│  - sceneIds: []     │
│  - addScene(id)     │
│  - removeScene(id)  │
└─────────────────────┘
```

### Interaction Utilisateur

1. **Créer une scène:**
   - Clic sur "+ Nouvelle" dans la bibliothèque
   - Remplir les informations dans le modal
   - Sauvegarder → Scène ajoutée à la bibliothèque

2. **Éditer une scène:**
   - Hover sur une scène dans la bibliothèque
   - Clic sur le bouton "Edit"
   - Modifier → Changements sauvegardés dans la bibliothèque
   - **Effet:** Mise à jour automatique dans tous les storyboards qui l'utilisent

3. **Ajouter une scène au storyboard:**
   - Drag & drop depuis la bibliothèque
   - **OU** Bouton d'ajout dans le storyboard

4. **Retirer une scène du storyboard:**
   - Bouton "Supprimer" sur la scène dans le storyboard
   - **Effet:** Scène retirée du storyboard MAIS reste dans la bibliothèque

5. **Supprimer définitivement une scène:**
   - Bouton de suppression dans la bibliothèque (à ajouter)
   - **Effet:** Scène supprimée de la bibliothèque ET de tous les storyboards

## 🚧 Prochaines Étapes

### Immédiat (À Finaliser)
1. ❌ Mettre à jour `StoryboardCanvas.tsx` pour utiliser `sceneIds` au lieu de `video[]`
2. ❌ Gérer le drag & drop avec les IDs de scène
3. ❌ Permettre l'édition d'une scène depuis le storyboard
4. ❌ Migration automatique des anciens storyboards (video[] → sceneIds)

### Améliorations Futures
1. ⚪ Sélection de personnages dans SceneEditorModal
2. ⚪ Sélection de lieu dans SceneEditorModal
3. ⚪ Upload d'images pour début/fin
4. ⚪ Prévisualisation de la scène
5. ⚪ Duplication de scène
6. ⚪ Import/Export de scènes

## 📝 Règles Métier

### Scènes
- Une scène existe indépendamment du storyboard
- Une scène peut apparaître dans plusieurs storyboards
- Modifier une scène met à jour tous les storyboards qui l'utilisent
- Supprimer une scène du storyboard ≠ Supprimer de la bibliothèque

### Storyboard
- Contient des **références** (IDs) vers des scènes
- L'ordre des scènes est déterminé par l'ordre dans `sceneIds[]`
- Retirer une scène ne supprime que la référence

### Affichage dans le Storyboard
Informations visibles sur la carte:
- ✅ Image de début (thumbnail)
- ✅ Titre de la scène
- ✅ Type (Image/Vidéo)
- ✅ Numéro de scène dans la séquence
- ❌ Personnages (icônes) - À ajouter
- ❌ Lieu (badge) - À ajouter

## ⚠️ Attention

### Rétrocompatibilité
Les anciens storyboards avec `video[]` continueront de fonctionner grâce à la compatibilité dans l'interface. Une migration automatique sera nécessaire pour convertir `video[]` en scènes de bibliothèque + `sceneIds[]`.

### LocalStorage
Deux clés localStorage distinctes:
- `scene-library-storage` - Bibliothèque de scènes
- `storyboard-storage` - Storyboards (avec sceneIds)

## 🎉 Bénéfices

1. **Réutilisation:** Une même scène dans plusieurs storyboards
2. **Indépendance:** Gérer les scènes séparément des storyboards
3. **Flexibilité:** Créer des scènes "en réserve" sans les utiliser
4. **Cohérence:** Modifier une scène = mise à jour partout
5. **Organisation:** Bibliothèque centralisée de toutes les scènes

