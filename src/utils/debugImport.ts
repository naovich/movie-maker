import { useLibraryStore } from '../stores/libraryStore';
import { useShotLibraryStore } from '../stores/shotLibraryStore';

/**
 * Fonction de debug pour vérifier l'état après import
 * À appeler dans la console après un import
 */
export function debugImportState() {
  const libraryStore = useLibraryStore.getState();
  const shotStore = useShotLibraryStore.getState();

  console.log('=== DEBUG IMPORT STATE ===\n');

  console.log('📚 LibraryItems:', libraryStore.items.length);
  for (const item of libraryStore.items.slice(0, 3)) {
    console.log(`  - ${item.id}`);
    console.log(`    URL: ${item.url.substring(0, 60)}...`);
  }

  console.log('\n🎬 Shots:', shotStore.shots.length);
  for (const shot of shotStore.shots.slice(0, 3)) {
    console.log(`  - ${shot.id}`);
    console.log(`    startImageId: ${shot.startImageId || 'undefined'}`);

    if (shot.startImageId) {
      const item = libraryStore.getItem(shot.startImageId);
      if (item) {
        console.log(`    ✅ LibraryItem trouvé: ${item.url.substring(0, 60)}...`);
      } else {
        console.log(`    ❌ LibraryItem NOT FOUND`);
      }
    }
  }

  // Test de résolution d'ID
  if (shotStore.shots.length > 0 && shotStore.shots[0].startImageId) {
    const testId = shotStore.shots[0].startImageId;
    const item = libraryStore.getItem(testId);
    console.log('\n🧪 Test de résolution:');
    console.log(`  ID recherché: ${testId}`);
    console.log(`  Résultat: ${item ? '✅ Trouvé' : '❌ Non trouvé'}`);
    if (item) {
      console.log(`  URL: ${item.url}`);
    }
  }

  return {
    libraryItems: libraryStore.items,
    shots: shotStore.shots,
  };
}

// Exposer globalement pour usage dans la console
if (globalThis.window !== undefined) {
  // Étendre l'interface Window avec notre fonction de debug
  interface WindowWithDebug extends Window {
    debugImportState?: typeof debugImportState;
  }
  (globalThis.window as WindowWithDebug).debugImportState = debugImportState;
}
