# Support des Vidéos Google Drive

## ✅ Implémentation Complète

Le système supporte désormais les vidéos hébergées sur **Google Drive** en plus de YouTube et des liens directs.

## Formats Supportés

### 1. YouTube
- `https://youtube.com/watch?v=VIDEO_ID`
- `https://youtu.be/VIDEO_ID`
- Converti automatiquement en : `https://www.youtube.com/embed/VIDEO_ID`

### 2. Google Drive (NOUVEAU ✨)
- `https://drive.google.com/file/d/FILE_ID/view`
- `https://drive.google.com/file/d/FILE_ID/view?usp=sharing`
- `https://drive.google.com/file/d/FILE_ID/view?usp=drive_link`
- `https://drive.google.com/open?id=FILE_ID`
- Converti automatiquement en : `https://drive.google.com/file/d/FILE_ID/preview`

### 3. Liens Directs
- MP4, WebM, MOV, AVI, etc.
- Utilise la balise `<video>` HTML5

## Comment Utiliser

### Dans le Storyboard

1. Créer ou éditer un shot
2. Cliquer sur **"Ajouter une vidéo"**
3. Aller dans l'onglet **"URL"**
4. Coller l'URL Google Drive (exemple fourni ci-dessus)
5. La vidéo s'affiche en prévisualisation
6. Cliquer sur **"Utiliser cette URL"**

### Dans une Scène

1. Ouvrir une scène (déployer la section)
2. Cliquer sur **"Ajouter une vidéo finale"**
3. Même procédure que ci-dessus

## Exemple d'URL Google Drive

```
https://drive.google.com/file/d/18sjKaHDZAAy50w20y0jf3s1WNsaLl0Rv/view?usp=drive_link
```

**Converti en :**
```
https://drive.google.com/file/d/18sjKaHDZAAy50w20y0jf3s1WNsaLl0Rv/preview
```

## Notes Importantes

### Permissions Google Drive

⚠️ **Important** : Pour que la vidéo fonctionne, le fichier Google Drive doit être :
- **Partagé publiquement** (Anyone with the link can view)
- OU partagé avec les utilisateurs qui accèdent à l'application

**Pour partager un fichier Google Drive :**
1. Ouvrir le fichier dans Google Drive
2. Clic droit → Partager
3. Cliquer sur "Modifier l'accès"
4. Sélectionner "Toute personne ayant le lien"
5. Définir sur "Lecteur"
6. Copier le lien

### Limitations

- Google Drive peut limiter le nombre de vues simultanées
- Les vidéos très volumineuses peuvent être lentes à charger
- Le lecteur Google Drive a moins d'options que YouTube

## Composants Mis à Jour

### VideoPicker
- [src/components/library/VideoPicker.tsx](src/components/library/VideoPicker.tsx:24-57)
  - `getEmbedUrl()` : Détecte et convertit les URLs Google Drive
  - `isEmbedUrl()` : Détecte YouTube ET Google Drive

### ShotEditorPanel
- [src/components/storyboard/ShotEditorPanel.tsx](src/components/storyboard/ShotEditorPanel.tsx:385)
  - Affiche les iframes Google Drive

### SceneTrack
- [src/components/storyboard/SceneTrack.tsx](src/components/storyboard/SceneTrack.tsx:208)
  - Affiche les iframes Google Drive pour les vidéos de scène

## Regex Utilisée

```typescript
// Détection Google Drive
const driveRegex = /drive\.google\.com\/(?:file\/d\/|open\?id=)([a-zA-Z0-9_-]+)/;
```

Cette regex capture le FILE_ID depuis :
- `/file/d/FILE_ID/...`
- `/open?id=FILE_ID`

## Test Rapide

1. Ouvrir VideoPicker
2. Coller : `https://drive.google.com/file/d/18sjKaHDZAAy50w20y0jf3s1WNsaLl0Rv/view?usp=drive_link`
3. Vérifier que l'URL est convertie en `/preview`
4. Vérifier que l'iframe s'affiche avec le lecteur Google Drive

**Résultat attendu :**
- ✅ Prévisualisation visible dans le modal
- ✅ Vidéo ajoutée à la bibliothèque avec le nom "Vidéo Google Drive"
- ✅ Affichage correct dans les shots et scènes

## Comparaison

| Source | Format | Avantages | Inconvénients |
|--------|--------|-----------|---------------|
| **YouTube** | Embed iframe | Lecteur complet, illimité | Doit être public |
| **Google Drive** | Preview iframe | Stockage personnel, facile | Limites de bande passante |
| **Upload** | Blob URL | Rapide, hors ligne | Pas de persistence serveur |
| **Lien direct** | `<video>` tag | Contrôle total | Nécessite hébergement |

---

**Créé le** : 2025-10-26
**Status** : Production ready ✅
