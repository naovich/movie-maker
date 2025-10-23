# Configuration des Données Mockées

Ce projet dispose d'un système de configuration permettant d'activer ou désactiver facilement les données mockées pour les tests.

## Comment utiliser

### Désactiver les données mockées (mode production/test vide)

Par défaut, les données mockées sont **désactivées** (`ENABLE_MOCK_DATA = false`).

Dans ce mode :
- Aucun projet, personnage, lieu ou storyboard n'est pré-chargé
- L'application démarre complètement vide
- Idéal pour tester les fonctionnalités de création depuis zéro

### Activer les données mockées (mode développement)

Pour activer les données mockées et avoir des exemples pré-chargés :

1. Ouvrez le fichier `src/config/mock.config.ts`
2. Changez la valeur de `ENABLE_MOCK_DATA` :

```typescript
export const ENABLE_MOCK_DATA = true  // Active les mocks
```

3. Rechargez l'application (le serveur Vite recharge automatiquement)

Dans ce mode :
- 2 projets exemple sont créés
- 5 personnages sont pré-chargés
- 8 lieux sont disponibles
- 3 storyboards d'exemple sont créés
- Des données d'exemple pour la bibliothèque

## Fichier de configuration

**Emplacement** : `src/config/mock.config.ts`

```typescript
/**
 * Configuration pour activer/désactiver les données mockées
 *
 * Pour tester avec des données mockées : ENABLE_MOCK_DATA = true
 * Pour tester avec une application vide : ENABLE_MOCK_DATA = false
 */
export const ENABLE_MOCK_DATA = false

export default {
  enableMockData: ENABLE_MOCK_DATA,
}
```

## Fichiers concernés

Les données mockées sont définies dans :
- `src/mocks/characters.ts` - Personnages exemples
- `src/mocks/locations.ts` - Lieux exemples
- `src/mocks/projects.ts` - Projets exemples
- `src/mocks/storyboards.ts` - Storyboards exemples
- `src/data/mockData.ts` - Autres données (bibliothèque, etc.)

## Nettoyage du localStorage

Si vous avez des données en cache dans le localStorage et souhaitez repartir de zéro :

1. Ouvrez les DevTools du navigateur (F12)
2. Allez dans l'onglet "Application" ou "Stockage"
3. Dans "Local Storage", supprimez les clés :
   - `storyboard-storage`
   - `project-storage`
   - `library-storage`
4. Rechargez la page

## Notes techniques

- Le système utilise une simple condition ternaire : `ENABLE_MOCK_DATA ? mockData : []`
- Tous les composants vérifient si les mocks sont vides avant de les charger
- Pas besoin de redémarrer le serveur, le Hot Module Replacement fonctionne
- Les données sont persistées dans le localStorage via Zustand persist
