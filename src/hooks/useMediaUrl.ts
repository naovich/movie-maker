import { useLibraryStore } from "../stores/libraryStore";

/**
 * Hook pour résoudre les URLs de médias depuis leurs IDs
 *
 * Ce hook permet de récupérer l'URL réelle d'un média stocké dans la bibliothèque
 * en utilisant son ID. Cela permet de centraliser la gestion des assets et de
 * mettre à jour les médias sans casser les références.
 *
 * @example
 * const { getMediaUrl } = useMediaUrl();
 * const imageUrl = getMediaUrl(shot.startImageId);
 */
export function useMediaUrl() {
  const getItem = useLibraryStore((state) => state.getItem);

  /**
   * Récupère l'URL d'un média depuis son ID
   * @param mediaId - ID du média dans la bibliothèque
   * @returns L'URL du média ou undefined
   */
  const getMediaUrl = (mediaId?: string): string | undefined => {
    if (mediaId) {
      const item = getItem(mediaId);
      if (item) {
        return item.url;
      }
    }

    return undefined;
  };

  /**
   * Récupère plusieurs URLs depuis leurs IDs
   * @param mediaIds - Liste d'IDs
   * @returns Liste d'URLs (peut contenir undefined)
   */
  const getMediaUrls = (mediaIds: (string | undefined)[]): (string | undefined)[] => {
    return mediaIds.map((id) => getMediaUrl(id));
  };

  /**
   * Résout l'URL canonique d'une image depuis son ID de bibliothèque.
   */
  const resolveImageUrl = (imageId?: string): string | undefined => getMediaUrl(imageId);

  return {
    getMediaUrl,
    getMediaUrls,
    resolveImageUrl,
  };
}
