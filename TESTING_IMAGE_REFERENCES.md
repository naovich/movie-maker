# Guide de Test : Système de Références d'Images par ID

## ✅ Implémentation Complète

L'implémentation du système de références par ID est **terminée**. Tous les composants ont été mis à jour.

## Scénario de Test Principal

### Objectif
Vérifier que la modification d'une image dans la bibliothèque met à jour automatiquement tous les shots qui l'utilisent.

### Étapes de Test

#### 1. Préparation

1. Ouvrir l'application
2. Aller dans l'onglet **Storyboard**
3. Créer ou ouvrir un projet

#### 2. Créer un Shot avec une Image

1. Dans le panneau de gauche (Bibliothèque de shots), cliquer sur **"Nouveau shot"**
2. Donner un titre au shot (ex: "Shot Test 1")
3. Cliquer sur **"Ajouter une image de début"**
4. Dans la modal :
   - Onglet **"Upload depuis ordinateur"** : Upload une image
   - OU Onglet **"Ajouter depuis URL"** : Coller une URL d'image
5. L'image s'affiche dans le shot
6. Sauvegarder le shot

**Résultat attendu :**
- ✅ L'image est ajoutée à la bibliothèque automatiquement
- ✅ Le shot stocke l'ID de l'image (pas l'URL directement)
- ✅ L'image s'affiche correctement dans le panneau d'édition

#### 3. Réutiliser l'Image dans un Autre Shot

1. Créer un **nouveau shot** (ex: "Shot Test 2")
2. Cliquer sur **"Ajouter une image de début"**
3. Dans la modal, aller dans l'onglet **"Bibliothèque"**
4. Sélectionner **la même image** que précédemment
5. Sauvegarder le shot

**Résultat attendu :**
- ✅ L'image est réutilisée (pas de duplication)
- ✅ Les deux shots référencent la même image par ID
- ✅ L'image s'affiche dans les deux shots

#### 4. Ajouter les Shots à une Scène

1. Créer une nouvelle scène (bouton **"Nouvelle scène"**)
2. Glisser-déposer **Shot Test 1** depuis la bibliothèque vers la scène
3. Glisser-déposer **Shot Test 2** dans la même scène
4. Vérifier que les thumbnails affichent bien l'image

**Résultat attendu :**
- ✅ Les deux shots s'affichent dans la timeline
- ✅ Les thumbnails montrent l'image correctement

#### 5. 🔥 TEST CRITIQUE : Modifier l'Image dans la Bibliothèque

1. Aller dans l'onglet **"Bibliothèque"** (en haut)
2. Trouver l'image utilisée dans les shots
3. Cliquer sur le bouton **"Changer"** (icône Edit)
4. Dans la modal :
   - Sélectionner une **nouvelle image** (Upload ou URL différente)
5. Valider le changement

**Résultat attendu :** ✨ **C'EST LE TEST PRINCIPAL** ✨
- ✅ L'image est remplacée dans la bibliothèque
- ✅ **Shot Test 1** affiche automatiquement la nouvelle image
- ✅ **Shot Test 2** affiche automatiquement la nouvelle image
- ✅ Les thumbnails dans la scène affichent la nouvelle image
- ✅ Aucune duplication d'image
- ✅ Tous les affichages sont synchronisés

#### 6. Vérification de la Persistance

1. Rafraîchir la page (F5)
2. Revenir au storyboard
3. Ouvrir les shots et la scène

**Résultat attendu :**
- ✅ Les modifications sont persistées dans localStorage
- ✅ Les shots affichent toujours la nouvelle image
- ✅ Les IDs sont correctement sauvegardés

## Scénarios de Test Supplémentaires

### Test 2 : Vidéos de Scène

1. Créer une scène avec plusieurs shots
2. Cliquer sur **"Ajouter une vidéo finale"** dans la scène (section déployable)
3. Ajouter une vidéo (Upload ou URL YouTube)
4. Aller dans la **Bibliothèque** → Trouver la vidéo
5. **Changer** la vidéo pour une autre
6. Retourner au storyboard

**Résultat attendu :**
- ✅ La vidéo de la scène est mise à jour automatiquement

### Test 3 : Vidéos de Shot

1. Créer un shot
2. Ajouter une **vidéo générée** au shot
3. Modifier la vidéo dans la bibliothèque
4. Vérifier que le shot affiche la nouvelle vidéo

**Résultat attendu :**
- ✅ La vidéo du shot est mise à jour automatiquement

### Test 4 : Compatibilité Ascendante

Si vous avez des anciennes données (avant la migration) :

1. Charger un projet existant avec des shots ayant des URLs en dur
2. Les shots doivent s'afficher correctement (fallback vers `startImageUrl`)
3. Modifier l'image → elle utilise maintenant le système d'ID
4. L'ancien système continue de fonctionner

**Résultat attendu :**
- ✅ Pas de breaking change
- ✅ Migration progressive fonctionnelle

## Points de Vérification Technique

### Dans le Code

Ouvrir les DevTools → Application → Local Storage → `library-storage`

**Avant modification :**
```json
{
  "items": [
    {
      "id": "lib_123456_abc",
      "type": "image",
      "url": "https://example.com/image1.jpg",
      "name": "Mon image",
      ...
    }
  ]
}
```

**Vérifier dans `shot-library-storage` :**
```json
{
  "shots": [
    {
      "id": "shot_123",
      "title": "Shot Test 1",
      "startImageId": "lib_123456_abc",  // ← ID référence
      "startImageUrl": "https://example.com/image1.jpg"  // ← Fallback (deprecated)
    }
  ]
}
```

**Après modification de l'image :**

Dans `library-storage` :
```json
{
  "items": [
    {
      "id": "lib_123456_abc",  // ← Même ID
      "type": "image",
      "url": "https://example.com/NEW_IMAGE.jpg",  // ← URL changée
      "name": "Mon image",
      ...
    }
  ]
}
```

Dans `shot-library-storage` :
```json
{
  "shots": [
    {
      "id": "shot_123",
      "title": "Shot Test 1",
      "startImageId": "lib_123456_abc",  // ← ID inchangé
      "startImageUrl": "https://example.com/image1.jpg"  // ← Ancienne URL (ignorée)
    }
  ]
}
```

**Résolution dynamique :**
- Le hook `useMediaUrl()` résout `lib_123456_abc` → `https://example.com/NEW_IMAGE.jpg`
- L'affichage montre automatiquement la nouvelle image ✅

## Bugs Potentiels à Surveiller

### ❌ Bug 1 : L'image ne se met pas à jour
**Symptôme :** Après avoir changé l'image dans la bibliothèque, les shots affichent toujours l'ancienne image.

**Causes possibles :**
- Le composant n'utilise pas `useMediaUrl()`
- Le shot utilise `startImageUrl` directement au lieu de `resolveImageUrl()`
- Cache du navigateur

**Solution :**
- Vérifier que tous les composants utilisent `resolveImageUrl(shot.startImageId, shot.startImageUrl)`
- Vider le cache et tester

### ❌ Bug 2 : Image dupliquée au lieu d'être remplacée
**Symptôme :** Changer une image crée une nouvelle entrée au lieu de modifier l'existante.

**Causes possibles :**
- Le mode `disableAutoAdd` n'est pas activé dans le modal de remplacement
- Le handler `onChange` crée un nouvel item au lieu d'utiliser `updateItem`

**Solution :**
- Vérifier que `ImagePicker` reçoit `disableAutoAdd={true}` en mode remplacement
- Vérifier que `LibraryPage.handleReplaceImage()` utilise `updateItem()`

### ❌ Bug 3 : L'ID n'est pas sauvegardé
**Symptôme :** Après avoir ajouté une image, le shot n'a pas de `startImageId`.

**Causes possibles :**
- `ImagePicker.onChange` ne retourne pas l'itemId
- Le composant parent ignore l'itemId

**Solution :**
- Vérifier que `addItem()` retourne bien l'ID
- Vérifier que le handler `onChange` reçoit et sauvegarde l'itemId

## Checklist de Validation Finale

- [ ] ✅ Ajout d'image → crée un LibraryItem avec ID
- [ ] ✅ Shot stocke `startImageId` et `endImageId`
- [ ] ✅ SceneTrack affiche les thumbnails via `resolveImageUrl()`
- [ ] ✅ ShotEditorPanel affiche les images via `resolveImageUrl()`
- [ ] ✅ ShotLibraryPanel affiche les thumbnails via `resolveImageUrl()`
- [ ] ✅ Modification dans la bibliothèque → tous les shots mis à jour
- [ ] ✅ Vidéos de scène utilisent `generatedVideoId`
- [ ] ✅ Vidéos de shot utilisent `generatedVideoId`
- [ ] ✅ Fallback vers URLs dépréciées fonctionne
- [ ] ✅ Persistance dans localStorage
- [ ] ✅ Pas de régression sur les fonctionnalités existantes

## Résultat Attendu Global

**Avant cette implémentation :**
- ❌ Modifier une image dans la bibliothèque n'affecte pas les shots
- ❌ Duplication des URLs partout
- ❌ Impossible de tracker l'utilisation des images

**Après cette implémentation :**
- ✅ Modifier une image → **tous les shots mis à jour automatiquement**
- ✅ Une seule source de vérité (LibraryItem.url)
- ✅ Traçabilité complète (on sait quels shots utilisent quelle image)
- ✅ Gestion centralisée des assets
- ✅ Migration progressive sans breaking change

---

**Status** : Implémentation complète ✅
**Dernière mise à jour** : 2025-10-26
**Prochaine étape** : Tests utilisateur
