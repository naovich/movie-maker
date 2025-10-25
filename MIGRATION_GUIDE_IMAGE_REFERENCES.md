# Guide de Migration : Système de Références d'Images par ID

## Problème identifié

Actuellement, les `Shot` et `Scene` stockent les URLs des images/vidéos en dur. Cela pose plusieurs problèmes :

1. **Pas de mise à jour centralisée** : Si on modifie une image dans la bibliothèque, les shots qui l'utilisent ne sont pas mis à jour
2. **Duplication des données** : Les URLs sont dupliquées partout au lieu d'être centralisées
3. **Couplage fort** : Le shot dépend directement de l'URL, pas de l'asset dans la bibliothèque
4. **Maintenance difficile** : Impossible de savoir quels shots utilisent quelle image

## Solution proposée

Utiliser un **système de référencement par ID** avec résolution dynamique des URLs via la bibliothèque.

### Changements dans les types

#### `Shot` (type/shot.ts)

**Avant :**
```typescript
export interface Shot extends Image {
  startImageUrl?: string;
  endImageUrl?: string;
  generatedVideoUrl?: string;
}
```

**Après :**
```typescript
export interface Shot extends Image {
  // Nouvelles propriétés (à utiliser)
  startImageId?: string;      // ID de LibraryItem
  endImageId?: string;        // ID de LibraryItem
  generatedVideoId?: string;  // ID de LibraryItem

  // Anciennes propriétés (DEPRECATED - pour compatibilité)
  /** @deprecated Use startImageId instead */
  startImageUrl?: string;
  /** @deprecated Use endImageId instead */
  endImageUrl?: string;
  /** @deprecated Use generatedVideoId instead */
  generatedVideoUrl?: string;
}
```

#### `Scene` (type/scene.ts)

**Avant :**
```typescript
export interface Scene {
  generatedVideoUrl?: string;
}
```

**Après :**
```typescript
export interface Scene {
  generatedVideoId?: string;  // ID de LibraryItem

  /** @deprecated Use generatedVideoId instead */
  generatedVideoUrl?: string;
}
```

### Hook utilitaire : `useMediaUrl`

Créé dans `src/hooks/useMediaUrl.ts` pour résoudre les URLs depuis les IDs :

```typescript
const { resolveImageUrl } = useMediaUrl();

// Résout l'URL avec fallback pour compatibilité
const imageUrl = resolveImageUrl(shot.startImageId, shot.startImageUrl);
```

**Logique de résolution :**
1. Si `imageId` existe → chercher dans `libraryStore.getItem(imageId).url`
2. Sinon, utiliser `fallbackUrl` (l'ancienne URL en dur)
3. Sinon, retourner `undefined`

## Plan de Migration (Progressive)

### Phase 1 : Préparation (✅ FAIT)

- [x] Ajouter les nouveaux champs `*Id` aux types `Shot` et `Scene`
- [x] Marquer les anciens champs `*Url` comme `@deprecated`
- [x] Créer le hook `useMediaUrl` pour la résolution

### Phase 2 : Adaptation des Pickers

- [ ] **ImagePicker** : Retourner l'ID du `LibraryItem` en plus de l'URL
  ```typescript
  onChange: (url: string, itemId?: string) => void
  ```

- [ ] **VideoPicker** : Idem

- [ ] Lors de l'ajout d'une image via Upload/URL, créer automatiquement un `LibraryItem` et retourner son ID

### Phase 3 : Migration des Composants

#### ShotEditorPanel

**Avant :**
```typescript
onChange={(url) => {
  setFormData({ ...formData, startImageUrl: url });
}}
```

**Après :**
```typescript
onChange={(url, itemId) => {
  setFormData({
    ...formData,
    startImageId: itemId,
    startImageUrl: url // Garder pour compatibilité
  });
}}
```

**Affichage :**
```typescript
// Avant
<img src={formData.startImageUrl} />

// Après
const { resolveImageUrl } = useMediaUrl();
<img src={resolveImageUrl(formData.startImageId, formData.startImageUrl)} />
```

#### SceneTrack

Similaire à `ShotEditorPanel` pour :
- `scene.generatedVideoId` / `scene.generatedVideoUrl`
- Affichage des vidéos de scène

#### ShotLibraryPanel

Affichage des thumbnails des shots :
```typescript
const { resolveImageUrl } = useMediaUrl();

{shots.map(shot => (
  <img src={resolveImageUrl(shot.startImageId, shot.startImageUrl)} />
))}
```

### Phase 4 : Nettoyage (Optionnel)

Une fois que tout est migré :
- [ ] Supprimer les champs `@deprecated` des types
- [ ] Retirer les fallback URLs du code
- [ ] Nettoyer les anciennes données via script de migration

## Avantages

1. ✅ **Mise à jour centralisée** : Changer une image dans la bibliothèque met à jour tous les shots automatiquement
2. ✅ **Déduplication** : L'URL n'est stockée qu'une seule fois (dans `LibraryItem`)
3. ✅ **Traçabilité** : On peut savoir quels shots utilisent quelle image
4. ✅ **Migration progressive** : Les anciennes URLs continuent de fonctionner (fallback)
5. ✅ **Flexibilité** : On peut changer le stockage (CDN, S3, etc.) sans toucher aux shots

## Exemple concret

### Scénario : Modification d'une image dans la bibliothèque

**Avec le système actuel (URLs en dur) :**
```typescript
// Shot 1
{
  id: "shot_1",
  startImageUrl: "https://cdn.com/image1.jpg"
}

// Shot 2
{
  id: "shot_2",
  startImageUrl: "https://cdn.com/image1.jpg"  // Dupliqué !
}

// Si je change l'image dans la bibliothèque
// → Les shots ne sont PAS mis à jour ❌
```

**Avec le nouveau système (IDs) :**
```typescript
// LibraryItem
{
  id: "lib_123",
  url: "https://cdn.com/image1.jpg"
}

// Shot 1
{
  id: "shot_1",
  startImageId: "lib_123"  // Référence
}

// Shot 2
{
  id: "shot_2",
  startImageId: "lib_123"  // Même référence
}

// Si je change l'image dans la bibliothèque
libraryStore.updateItem("lib_123", { url: "https://cdn.com/NEW_image.jpg" });
// → Tous les shots sont automatiquement mis à jour ✅
```

## Code à modifier

### Fichiers principaux

1. **Types** (✅ fait)
   - `type/shot.ts` - Ajout des champs `*Id`
   - `type/scene.ts` - Ajout du champ `generatedVideoId`

2. **Hooks** (✅ fait)
   - `src/hooks/useMediaUrl.ts` - Hook de résolution

3. **Pickers** (⏳ à faire)
   - `src/components/library/ImagePicker.tsx` - Retourner `itemId`
   - `src/components/library/VideoPicker.tsx` - Retourner `itemId`

4. **Composants** (⏳ à faire)
   - `src/components/storyboard/ShotEditorPanel.tsx`
   - `src/components/storyboard/SceneTrack.tsx`
   - `src/components/storyboard/ShotLibraryPanel.tsx`
   - Tous les composants qui affichent des images de shots

## Notes importantes

- **Compatibilité** : Le système garde les anciennes URLs en fallback
- **Migration progressive** : Pas besoin de tout changer d'un coup
- **Pas de breaking change** : L'ancien code continue de fonctionner
- **Performance** : `getItem(id)` est O(n) actuellement, pourrait être optimisé avec un Map

## Prochaines étapes recommandées

1. Modifier `ImagePicker` et `VideoPicker` pour retourner les IDs
2. Mettre à jour `ShotEditorPanel` pour utiliser le nouveau système
3. Mettre à jour `SceneTrack` pour les vidéos de scène
4. Tester la mise à jour d'une image et vérifier la propagation
5. Une fois validé, migrer les autres composants

---

**Créé le** : 2025-10-25
**Status** : Phase 1 complète (types et hook), Phase 2-3 en attente
