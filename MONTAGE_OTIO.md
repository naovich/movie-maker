# Préparer et transmettre un montage

1. Dans **Storyboard → Chronométrage**, renseignez les repères et les coupes en images. La dernière image est exclue. Choisissez la cadence avant la première coupe ou le premier repère : elle est ensuite verrouillée pour préserver le calage. La piste audio maître est facultative.
2. Pour un JSON Comptines, ouvrez **Importer un storyboard Comptines**, vérifiez l’aperçu puis créez le storyboard. Les variantes d’angle restent des options du même plan, pas des plans supplémentaires. Le minutage importé est indicatif, à confronter à l’audio définitif.
3. Vérifiez le contrôle de séquence (trous, chevauchements, médias référencés absents). Un noir intentionnel peut être marqué explicitement. Dans **Exporter le dossier OTIO**, associez les fichiers locaux. Le ZIP contient `sequence.otio`, `manifest.json` et le dossier `media/`. Décompressez l’intégralité du dossier avant import. Movie Maker ne génère ni n’envoie les médias.
4. Dans FilmCraft, ouvrez ou importez `sequence.otio`. Pour chaque plan importé depuis Comptines, `manifest.json` conserve séparément le prompt principal (`prompt`), le prompt négatif lorsqu’il existe (`negativePrompt`) et les variantes (`variants`). Ces champs ne déclenchent aucune génération et ne sont pas interprétés par FilmCraft. Le JSON de sauvegarde du projet reste indépendant de cet export de montage.
5. Pour une composition **à un plan**, importez le dossier OTIO dans EffectCraft, rendez le MP4, importez le MP4 dans la bibliothèque vidéo Movie Maker, puis dans **Rendus et variantes** rattachez cette version au plan et sélectionnez-la si elle doit passer au montage. Ouvrez les aperçus de deux prises pour les comparer ; le choix de montage reste séparé. Détacher une version ne supprime pas le fichier de la bibliothèque.

Les vidéos sélectionnées sont vérifiées localement par le navigateur : un fichier trop court ou illisible bloque le ZIP ; une prise plus longue peut être recoupée selon le plan. La durée lue est celle des métadonnées du média.

## Vérification d’interopérabilité

| Test local Linux | Résultat observé |
| --- | --- |
| FilmCraft 0.21.1, montage rythme et montage voix off | 0 fichier hors ligne après déplacement des dossiers ; les deux allers-retours OTIO gardent les coupes et les repères à l’image près. Chaque rendu contient 300 images à 25 i/s et sa piste audio. |
| FilmCraft 0.21.1, ZIP Movie Maker avec une comptine enregistrée, puis avec une voix off de test | Après déplacement : 3 médias liés, 0 média hors ligne, deux plans de 150 images et un repère à l’image 150 sur les deux allers-retours. Les deux rendus ont une piste audio et 300 images à 25 i/s. |
| EffectCraft 0.26.0, OTIO d’une scène à un plan | Import sans média manquant ; composition de 3 s, 25 i/s ; rendu H.264 de 75 images. |
| EffectCraft 0.26.0, montage multi-plans à images fixes | L’import annonce zéro média manquant et la bonne durée, mais le rendu ne restitue pas l’alternance prévue des plans. Utilisez FilmCraft pour le montage multi-plans et EffectCraft pour les rendus plan par plan. |

Audio de recette : extrait de [Loup y es-tu ?](https://commons.wikimedia.org/wiki/File:Loup-y-es-tu_(comptine).ogg), Gilles Mairet, CC BY-SA 3.0. Aucun fichier de recette n’est inclus dans le dépôt.

L’export ne télécharge pas les liens de la bibliothèque et ne garantit pas la validité d’un fichier local que vous avez manuellement associé au mauvais plan.
