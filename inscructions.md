# Objectif

L'objectif est de créer une application web pour :
1. Créer des images par IA (générer un JSON de configuration ou créer une image avec ce JSON)
2. Créer des vidéos par IA (générer un JSON de configuration ou créer la vidéo avec le JSON)
3. Créer un Storyboard qui est d'abord un enchaînement d'images. On pourra ensuite générer des vidéos entre les images.

## Structure des données principales

```typescript
export interface Storyboard {
  id: string;
  title: string;
  description?: string;
  video: Video[]; // Peut contenir des images statiques (imageOnly: true) ou des vidéos générées
}

export interface Story {
  id: string;
  title: string;
  synopsis?: string;
  scenes: Scene[];
  language?: LangCode;
}
```

# Stack technique
- React vitest, zustand, shadcn-ui
- NestJs (architechture hexagonale en module)
- prisma (D'abord Memory et ensuite postgres)
- Base de données postGress (conteneur docker)
- Outils de developpement (husky, vitest ...)

# Design front
Design pro
1. Système de fichier créer avec un objet et des actions traiter par zustand
## Création d'image
  - Premier onglet pour créer les images
  - On aura un formulaire qui répond à l'interface Images avec des groupes pour   chaqu'un des props
  - On aura un boutton pour généré les props par hasard et remplir les champs
  - On aura un bouton ou une IA (appelé sur le backend va enhance les props déja choisi)
  - on pourra compier le json, l'exporter ou généré l'image avec le json (Pour la première étape on fera que du front end donc on appelera directement le model que soit pour enhance le json ou créer l'image, la deuxème étape quand on aura le back end on ferra une api)
  - On pourra enregister le json dans la base de donnés (d'abord sans base étape 1 purement front, 2 éme étape dans memory prismma, 3 éme étapes dans postgres)
## Création de vidéo
  - Deuxième onglet pour créer les vidéos
  - Formulaire similaire à celui des images + propriétés spécifiques vidéo (Sound, DialogueLine, SceneGeneration)
  - L'interface visuelle mettra en avant le fait de pouvoir fournir 0, 1 ou 2 images :
    * **0 images** : génération text-to-video pure (basé uniquement sur le prompt/JSON)
    * **1 image** : image de départ OU image de fin (à préciser dans l'interface)
    * **2 images** : interpolation entre start et end images
  - Les dialogues et voix sont des instructions dans le prompt JSON qui seront utilisées par le modèle AI pour générer les voix avec la vidéo

## Création de Storyboard
Troisième onglet - Création de storyboard et gestion de projet

### Sous-onglets du storyboard :

#### 1. Onglet Project
- Formulaires pour créer et configurer un projet
- Configuration de l'Universe (style visuel global du projet)
```typescript
export interface Project {
  id: string
  title: string
  description?: string
  universe: Universe
}
```

#### 2. Onglet Personnages & Lieux
- Gestion de la bibliothèque de personnages et lieux
- Stockage des images de référence pour chaque personnage/lieu
- Import d'images externes ou sélection depuis la bibliothèque
- Les images générées dans l'onglet 1 (Création d'image) sont automatiquement ajoutées à cette bibliothèque

#### 3. Onglet Création Storyboard
- **Layout** : Panneaux latéraux gauche et droite + zone centrale de travail
- **Zone centrale** : Création de scènes sur une ligne horizontale
- **Workflow** :
  - Départ : Slots vides pour ajouter des images
  - Ajout d'images depuis la bibliothèque ou import direct
  - Succession verticale de storyboards (autant que nécessaire)
  - Génération de vidéos entre 2 images (interpolation)
  - Possibilité d'importer une vidéo déjà générée et la placer entre 2 images

### Organisation de la bibliothèque
- Système de **tags** pour catégoriser les assets
- **Filtres** disponibles :
  - Par personnage
  - Par lieu
  - Par scène
  - Par projet
  - Catégories personnalisées
- Organisation par défaut : classement par scène

## Import/Export
- **Export** :
  - Export du projet complet au format JSON
  - Export des images générées (PNG/JPG)
  - Enregistrement dans la base de données (phases 2-3)
- **Import** :
  - Import de projets JSON
  - Import d'images externes dans la bibliothèque
- **Note** : Pas d'export vidéo prévu (les vidéos restent générées à la demande)
- **Phase 1** : Uniquement import/export JSON + images

## Modèles AI
- **Système agnostique** : L'utilisateur peut choisir le modèle AI à utiliser
- **Types de modèles** :
  - Génération d'images (ex: Stable Diffusion, DALL-E, Midjourney, etc.)
  - Génération de vidéos (ex: Runway, Pika, Stable Video Diffusion, etc.)
  - Enhancement de prompts (ex: GPT, Claude, etc.)
  - Text-to-Speech pour les voix (intégré dans le prompt de génération vidéo)

## Gestion des erreurs
- **Toast notifications** : Petite fenêtre qui s'affiche quelques secondes en bas à droite
- **Actions disponibles** :
  - Affichage du message d'erreur
  - Bouton pour relancer la génération
  - Option pour modifier les paramètres avant de relancer

## Grandes phases du projet

0. **Phase 0** : Prototype UI/UX (PHASE ACTUELLE)
   - Construire l'interface complète avec tous les onglets et composants
   - Aucune intégration AI, aucune fonctionnalité réelle
   - Objectif : Mockup visuel pour voir la structure globale de l'application
   - Comme Figma mais avec de vrais composants React
   - Tous les formulaires, boutons et navigation fonctionnels pour démonstration
   - Utilisation de données mockées/exemples pour remplir l'interface

1. **Phase 1** : Frontend avec intégration AI
   - Connecter les formulaires aux modèles AI pour génération réelle
   - Appels directs aux modèles AI depuis le navigateur
   - Import/Export JSON + images
   - Pas de base de données, tout en mémoire navigateur

2. **Phase 2** : Backend + stockage en mémoire
   - Backend NestJS avec architecture hexagonale (en modules)
   - Prisma avec stockage en mémoire (Memory)
   - API pour les appels aux modèles AI
   - Migration des appels AI du frontend vers le backend

3. **Phase 3** : Stockage persistant
   - Base de données PostgreSQL
   - Migration Prisma de Memory vers Postgres
   - Conteneur Docker pour la base de données
   - Persistance complète des projets et assets

4. **Phase 4** : Dockerisation complète et déploiement
   - Dockerisation de toute l'application (frontend + backend + DB)
   - Docker Swarm pour l'orchestration
   - Configuration pour déploiement en production
