import { useState } from "react";
import {
  Button,
  Input,
  Card,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Textarea,
  Modal,
} from "../components/ui";
import {
  Copy,
  Save,
  Plus,
  Info,
  Palette,
  MapPin,
  Cloud,
  Users,
  Camera as CameraIcon,
  FileText,
  Image as ImageIcon,
  Code,
  Shuffle,
  Sparkles,
  Trash2,
} from "lucide-react";
import CharacterForm from "../components/CharacterForm";
import { useImageFormStore } from "../stores/imageFormStore";
import type {
  Image,
  CharacterInScene,
  LocationType,
  TimeOfDayType,
  PeopleCountType,
  MoodType,
  ArtisticStyleType,
  AspectRatioType,
} from "../../type/image";
import type {
  Environment,
  WeatherType,
  SeasonType,
  AtmosphereType,
} from "../../type/environment";
import type { Camera } from "../../type/camera";

export default function ImagesPage() {
  const [showClearModal, setShowClearModal] = useState(false);

  const {
    title,
    description,
    imageData,
    setTitle,
    setDescription,
    setImageData,
    updateField,
    updateEnvironment,
    updateCamera,
    addCharacter,
    removeCharacter,
    updateCharacter,
    updateCharacterHair,
    clearAll,
  } = useImageFormStore();

  // Fonction pour nettoyer le JSON (enlever title, description, unspecified, champs vides)
  const getCleanJSON = () => {
    const cleanObject = (obj: any): any => {
      if (Array.isArray(obj)) {
        return obj
          .map(cleanObject)
          .filter((item) => item !== null && item !== undefined);
      }

      if (obj && typeof obj === "object") {
        const cleaned: any = {};
        for (const [key, value] of Object.entries(obj)) {
          // Ignorer les valeurs unspecified
          if (value === "unspecified") continue;

          // Ignorer les valeurs vides
          if (value === "" || value === null || value === undefined) continue;

          // Nettoyer récursivement les objets et tableaux
          if (typeof value === "object") {
            const cleanedValue = cleanObject(value);
            // N'ajouter que si l'objet/tableau n'est pas vide
            if (Array.isArray(cleanedValue) && cleanedValue.length > 0) {
              cleaned[key] = cleanedValue;
            } else if (
              !Array.isArray(cleanedValue) &&
              Object.keys(cleanedValue).length > 0
            ) {
              cleaned[key] = cleanedValue;
            }
          } else {
            cleaned[key] = value;
          }
        }
        return cleaned;
      }

      return obj;
    };

    return cleanObject(imageData);
  };

  const copyJSON = () => {
    const cleanJSON = getCleanJSON();
    navigator.clipboard.writeText(JSON.stringify(cleanJSON, null, 2));
  };

  // Fonction pour remplir aléatoirement les champs - génère toujours de nouvelles valeurs
  const fillRandomFields = () => {
    const randomSelect = <T extends string>(options: T[]): T => {
      return options[Math.floor(Math.random() * options.length)];
    };

    // Générer des personnages aléatoires (entre 1 et 4)
    const numCharacters = Math.floor(Math.random() * 4) + 1;
    const characters: CharacterInScene[] = [];

    const genderOptions = ["male", "female"] as const;
    const ageOptions = [
      "twenty_years",
      "twenty_five_years",
      "thirty_years",
      "thirty_five_years",
      "forty_years",
      "fifty_years",
      "eighteen_years",
    ] as const;
    const ethnicityOptions = [
      "caucasian",
      "asian",
      "black_american",
      "latina_latino",
      "indian",
      "arab",
      "mixed_black_caucasian",
    ] as const;
    const hairTypeOptions = ["straight", "wavy", "curly", "coiled"] as const;
    const hairColorOptions = [
      "black",
      "dark_brown",
      "brown",
      "blonde",
      "auburn",
      "red_natural",
      "light_brown",
    ] as const;
    const hairLengthOptions = ["short", "medium_length", "long"] as const;
    const emotionOptions = [
      "happy",
      "neutral",
      "surprised",
      "serious",
      "smiling",
      "thoughtful",
    ] as const;
    const actionOptions = [
      "standing",
      "sitting",
      "walking",
      "talking",
      "thinking",
      "looking_at_camera",
    ] as const;
    const lookingOptions = [
      "looking_at_camera",
      "looking_away",
      "looking_at_other_character",
    ] as const;

    const descriptions = [
      "Athletic build with confident posture and strong presence",
      "Slim elegant figure with graceful demeanor",
      "Tall imposing presence with commanding stance",
      "Petite delicate features with gentle expression",
      "Muscular strong appearance with powerful build",
      "Average height with warm friendly expression",
      "Sophisticated well-groomed professional appearance",
      "Casual relaxed appearance with approachable vibe",
      "Distinguished mature look with refined features",
      "Youthful energetic appearance with bright eyes",
    ];

    const clothesOptions = [
      "Business suit, white shirt, tie",
      "Casual jeans and t-shirt",
      "Elegant evening dress, heels",
      "Sporty outfit, sneakers",
      "Leather jacket, dark jeans",
      "Summer dress, sandals",
      "Hoodie and joggers",
      "Professional blazer, slacks",
      "Vintage coat, scarf",
      "Designer outfit, accessories",
    ];

    for (let i = 0; i < numCharacters; i++) {
      characters.push({
        gender: randomSelect(genderOptions),
        age: randomSelect(ageOptions),
        ethnicity: randomSelect(ethnicityOptions),
        hair: {
          type: randomSelect(hairTypeOptions),
          color: randomSelect(hairColorOptions),
          length: randomSelect(hairLengthOptions),
        },
        description: randomSelect(descriptions),
        clothes: randomSelect(clothesOptions),
        emotion: randomSelect(emotionOptions),
        action: randomSelect(actionOptions),
        lookingAt: randomSelect(lookingOptions),
      });
    }

    setImageData({
      artisticStyle: randomSelect<ArtisticStyleType>([
        "photorealistic",
        "cinematic",
        "illustration",
        "anime",
        "cartoon",
        "3d_render",
      ]),
      aspectRatio: randomSelect<AspectRatioType>([
        "16:9",
        "1:1",
        "4:3",
        "9:16",
        "21:9",
      ]),
      location: randomSelect<LocationType>([
        "interior",
        "exterior",
        "urban",
        "nature",
      ]),
      time: randomSelect<TimeOfDayType>([
        "morning",
        "afternoon",
        "golden_hour_evening",
        "night_starry",
        "dawn_sunrise",
        "dusk_sunset",
      ]),
      mode: randomSelect<MoodType>([
        "happy",
        "serene",
        "dramatic",
        "mysterious",
        "romantic",
        "energetic",
      ]),
      figuresCount:
        numCharacters === 1
          ? "one"
          : numCharacters === 2
            ? "two"
            : numCharacters === 3
              ? "three"
              : "four",
      environment: {
        weather: randomSelect<WeatherType>([
          "sunny",
          "cloudy",
          "foggy",
          "rain_light",
        ]),
        season: randomSelect<SeasonType>([
          "spring",
          "summer",
          "autumn_fall",
          "winter",
        ]),
        atmosphere: randomSelect<AtmosphereType>([
          "clear",
          "peaceful",
          "mysterious",
          "ethereal",
        ]),
        colorPalette: randomSelect([
          "warm golden tones",
          "cool blue hues",
          "vibrant saturated colors",
          "muted pastel palette",
          "dramatic contrasts",
          "monochromatic scheme",
        ]),
      },
      camera: {
        cameraAngle: randomSelect([
          "eye_level",
          "high_angle",
          "low_angle",
          "birds_eye_overhead",
          "worms_eye_nadiral",
        ]),
        cameraType: randomSelect([
          "dslr",
          "cinema_camera",
          "drone",
          "film_camera",
        ]),
        cameraStyle: randomSelect([
          "static",
          "handheld",
          "tracking",
          "first_person",
        ]),
        colorGrading: randomSelect([
          "cinematic_teal_orange",
          "vibrant_saturated",
          "vintage_film",
          "bleach_bypass",
        ]),
        movement: randomSelect([
          "static",
          "pan_left_right",
          "dolly_track",
          "zoom_in_out",
        ]),
      },
      characters,
      additionalElements: undefined,
    });
  };

  // Fonction pour améliorer avec IA (placeholder pour plus tard)
  const enhanceWithAI = () => {
    // TODO: Implémenter l'amélioration IA
    alert(
      "Fonctionnalité IA à venir : améliorera les descriptions des champs remplis",
    );
  };

  // Fonction pour tout effacer
  const clearAllFields = () => {
    clearAll();
    setShowClearModal(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-foreground flex items-center gap-2">
          <ImageIcon className="w-7 h-7" />
          Création d'Image (JSON)
        </h2>
        <p className="text-sm text-foreground-secondary mt-1">
          Construisez le JSON de votre image en remplissant les champs
          structurés
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Formulaire à gauche */}
        <div className="space-y-4">
          {/* Informations de base (pour BDD, pas dans JSON) */}
          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Info className="w-5 h-5 text-blue-500" />
              Informations de base
            </h3>
            <p className="text-xs text-foreground-tertiary mb-3">
              Ces champs sont pour la base de données et n'apparaîtront pas dans
              le JSON
            </p>
            <div className="space-y-3">
              <Input
                label="Titre"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Titre de l'image (pour BDD)"
              />
              <Input
                label="Description (optionnel)"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Description (pour BDD)"
              />
            </div>
          </Card>

          {/* Style Artistique & Format */}
          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Palette className="w-5 h-5 text-purple-500" />
              Style Artistique & Format
            </h3>
            <div className="space-y-3">
              <div className="form-group">
                <label className="form-label">Style artistique</label>
                <Select
                  value={imageData.artisticStyle || "unspecified"}
                  onValueChange={(v) =>
                    updateField(
                      "artisticStyle",
                      v === "unspecified"
                        ? undefined
                        : (v as ArtisticStyleType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="photorealistic">
                      Photoréaliste
                    </SelectItem>
                    <SelectItem value="cinematic">Cinématique</SelectItem>
                    <SelectItem value="illustration">Illustration</SelectItem>
                    <SelectItem value="anime">Anime</SelectItem>
                    <SelectItem value="cartoon">Cartoon</SelectItem>
                    <SelectItem value="3d_render">Rendu 3D</SelectItem>
                    <SelectItem value="oil_painting">
                      Peinture à l'huile
                    </SelectItem>
                    <SelectItem value="watercolor">Aquarelle</SelectItem>
                    <SelectItem value="sketch">Esquisse</SelectItem>
                    <SelectItem value="comic_book">Bande dessinée</SelectItem>
                    <SelectItem value="pixel_art">Pixel art</SelectItem>
                    <SelectItem value="low_poly">Low poly</SelectItem>
                    <SelectItem value="isometric">Isométrique</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Aspect Ratio</label>
                <Select
                  value={imageData.aspectRatio || "unspecified"}
                  onValueChange={(v) =>
                    updateField(
                      "aspectRatio",
                      v === "unspecified" ? undefined : (v as AspectRatioType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="1:1">1:1 (Carré)</SelectItem>
                    <SelectItem value="4:3">4:3 (Standard)</SelectItem>
                    <SelectItem value="16:9">16:9 (Widescreen)</SelectItem>
                    <SelectItem value="21:9">21:9 (Ultra-wide)</SelectItem>
                    <SelectItem value="9:16">9:16 (Portrait)</SelectItem>
                    <SelectItem value="2.35:1">2.35:1 (Cinémascope)</SelectItem>
                    <SelectItem value="3:2">3:2 (Photo)</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Étalonnage / Color Grading</label>
                <Select
                  value={imageData.camera.colorGrading}
                  onValueChange={(v) => updateCamera("colorGrading", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="cinematic_teal_orange">
                      Cinematic teal/orange
                    </SelectItem>
                    <SelectItem value="vintage_film">Vintage film</SelectItem>
                    <SelectItem value="bleach_bypass">Bleach bypass</SelectItem>
                    <SelectItem value="monochrome_noir">
                      Monochrome noir
                    </SelectItem>
                    <SelectItem value="sepia">Sepia</SelectItem>
                    <SelectItem value="vibrant_saturated">
                      Vibrant saturé
                    </SelectItem>
                    <SelectItem value="muted_desaturated">Désaturé</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Localisation & Temps */}
          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-red-500" />
              Localisation & Temps
            </h3>
            <div className="space-y-3">
              <div className="form-group">
                <label className="form-label">Type de localisation</label>
                <Select
                  value={imageData.location}
                  onValueChange={(v) =>
                    updateField("location", v as LocationType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="interior">Intérieur</SelectItem>
                    <SelectItem value="exterior">Extérieur</SelectItem>
                    <SelectItem value="urban">Urbain</SelectItem>
                    <SelectItem value="nature">Nature</SelectItem>
                    <SelectItem value="aquatic">Aquatique</SelectItem>
                    <SelectItem value="spatial">Spatial</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Moment de la journée</label>
                <Select
                  value={imageData.time}
                  onValueChange={(v) => updateField("time", v as TimeOfDayType)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="dawn_sunrise">
                      Aube / Lever du soleil
                    </SelectItem>
                    <SelectItem value="morning">Matin</SelectItem>
                    <SelectItem value="noon_midday">Midi</SelectItem>
                    <SelectItem value="afternoon">Après-midi</SelectItem>
                    <SelectItem value="golden_hour_evening">
                      Golden hour / Soirée
                    </SelectItem>
                    <SelectItem value="dusk_sunset">
                      Crépuscule / Coucher du soleil
                    </SelectItem>
                    <SelectItem value="twilight">
                      Entre chien et loup
                    </SelectItem>
                    <SelectItem value="night_clear_sky">
                      Nuit ciel dégagé
                    </SelectItem>
                    <SelectItem value="night_starry">Nuit étoilée</SelectItem>
                    <SelectItem value="night_full_moon">
                      Nuit pleine lune
                    </SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Nombre de personnages</label>
                <Select
                  value={imageData.figuresCount}
                  onValueChange={(v) =>
                    updateField("figuresCount", v as PeopleCountType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="none">Aucun</SelectItem>
                    <SelectItem value="one">1 personne</SelectItem>
                    <SelectItem value="two">2 personnes</SelectItem>
                    <SelectItem value="three">3 personnes</SelectItem>
                    <SelectItem value="four">4 personnes</SelectItem>
                    <SelectItem value="five">5 personnes</SelectItem>
                    <SelectItem value="six_ten">6-10 personnes</SelectItem>
                    <SelectItem value="crowd">Foule</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Ambiance générale</label>
                <Select
                  value={imageData.mode || "unspecified"}
                  onValueChange={(v) =>
                    updateField(
                      "mode",
                      v === "unspecified" ? undefined : (v as MoodType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="happy">Joyeux</SelectItem>
                    <SelectItem value="melancholic">Mélancolique</SelectItem>
                    <SelectItem value="serene">Serein</SelectItem>
                    <SelectItem value="dark">Sombre</SelectItem>
                    <SelectItem value="tense">Tendu</SelectItem>
                    <SelectItem value="romantic">Romantique</SelectItem>
                    <SelectItem value="mysterious">Mystérieux</SelectItem>
                    <SelectItem value="dramatic">Dramatique</SelectItem>
                    <SelectItem value="energetic">Énergique</SelectItem>
                    <SelectItem value="epic">Épique</SelectItem>
                    <SelectItem value="peaceful">Paisible</SelectItem>
                    <SelectItem value="scary">Effrayant</SelectItem>
                    <SelectItem value="hopeful">Plein d'espoir</SelectItem>
                    <SelectItem value="nostalgic">Nostalgique</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Environnement */}
          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Cloud className="w-5 h-5 text-sky-500" />
              Environnement
            </h3>
            <div className="space-y-3">
              <div className="form-group">
                <label className="form-label">Météo</label>
                <Select
                  value={imageData.environment.weather || "unspecified"}
                  onValueChange={(v) =>
                    updateEnvironment(
                      "weather",
                      v === "unspecified" ? undefined : (v as WeatherType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="sunny">Ensoleillé</SelectItem>
                    <SelectItem value="cloudy">Nuageux</SelectItem>
                    <SelectItem value="overcast">Couvert</SelectItem>
                    <SelectItem value="rain_light">Pluie légère</SelectItem>
                    <SelectItem value="rain_heavy">Pluie forte</SelectItem>
                    <SelectItem value="stormy">Orageux</SelectItem>
                    <SelectItem value="snowy">Neigeux</SelectItem>
                    <SelectItem value="foggy">Brouillard</SelectItem>
                    <SelectItem value="misty">Brume</SelectItem>
                    <SelectItem value="windy">Venteux</SelectItem>
                    <SelectItem value="aurora_borealis">
                      Aurore boréale
                    </SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Saison</label>
                <Select
                  value={imageData.environment.season || "unspecified"}
                  onValueChange={(v) =>
                    updateEnvironment(
                      "season",
                      v === "unspecified" ? undefined : (v as SeasonType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="spring">Printemps</SelectItem>
                    <SelectItem value="summer">Été</SelectItem>
                    <SelectItem value="autumn_fall">Automne</SelectItem>
                    <SelectItem value="winter">Hiver</SelectItem>
                    <SelectItem value="any_unspecified">Indifférent</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Atmosphère</label>
                <Select
                  value={imageData.environment.atmosphere || "unspecified"}
                  onValueChange={(v) =>
                    updateEnvironment(
                      "atmosphere",
                      v === "unspecified" ? undefined : (v as AtmosphereType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="clear">Clair</SelectItem>
                    <SelectItem value="hazy">Brumeux</SelectItem>
                    <SelectItem value="mysterious">Mystérieux</SelectItem>
                    <SelectItem value="peaceful">Paisible</SelectItem>
                    <SelectItem value="tense">Tendu</SelectItem>
                    <SelectItem value="ethereal">Éthéré</SelectItem>
                    <SelectItem value="gloomy">Sombre</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Color Palette</label>
                <Input
                  value={imageData.environment.colorPalette || ""}
                  onChange={(e) =>
                    updateEnvironment(
                      "colorPalette",
                      e.target.value || undefined,
                    )
                  }
                  placeholder="Ex: blue and orange, warm tones, pastel colors..."
                />
              </div>
            </div>
          </Card>

          {/* Personnages */}
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Users className="w-5 h-5 text-green-500" />
                Personnages
              </h3>
              <Button size="sm" onClick={addCharacter}>
                <Plus className="w-4 h-4" />
                Ajouter un personnage
              </Button>
            </div>
            {imageData.characters.length === 0 ? (
              <p className="text-sm text-foreground-secondary text-center py-4">
                Aucun personnage. Cliquez sur "Ajouter" pour en ajouter.
              </p>
            ) : (
              <div className="space-y-3">
                {imageData.characters.map((char, index) => (
                  <CharacterForm
                    key={index}
                    character={char}
                    index={index}
                    onUpdate={updateCharacter}
                    onUpdateHair={updateCharacterHair}
                    onRemove={removeCharacter}
                  />
                ))}
              </div>
            )}
          </Card>

          {/* Caméra */}
          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <CameraIcon className="w-5 h-5 text-orange-500" />
              Caméra
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="form-group">
                <label className="form-label">Angle</label>
                <Select
                  value={imageData.camera.cameraAngle}
                  onValueChange={(v) => updateCamera("cameraAngle", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="eye_level">Niveau des yeux</SelectItem>
                    <SelectItem value="high_angle">Plongée</SelectItem>
                    <SelectItem value="low_angle">Contre-plongée</SelectItem>
                    <SelectItem value="dutch_angle_canted">
                      Dutch angle
                    </SelectItem>
                    <SelectItem value="birds_eye_overhead">
                      Vue d'oiseau
                    </SelectItem>
                    <SelectItem value="ground_level">Niveau du sol</SelectItem>
                    <SelectItem value="worms_eye_nadiral">
                      Vue de ver
                    </SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Type</label>
                <Select
                  value={imageData.camera.cameraType}
                  onValueChange={(v) => updateCamera("cameraType", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="dslr">DSLR</SelectItem>
                    <SelectItem value="smartphone">Smartphone</SelectItem>
                    <SelectItem value="film_camera">Film camera</SelectItem>
                    <SelectItem value="drone">Drone</SelectItem>
                    <SelectItem value="cinema_camera">Cinema camera</SelectItem>
                    <SelectItem value="arri_alexa">ARRI Alexa</SelectItem>
                    <SelectItem value="red_komodo">RED Komodo</SelectItem>
                    <SelectItem value="sony_venice">Sony Venice</SelectItem>
                    <SelectItem value="canon_c300">Canon C300</SelectItem>
                    <SelectItem value="gopro">GoPro</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Style</label>
                <Select
                  value={imageData.camera.cameraStyle}
                  onValueChange={(v) => updateCamera("cameraStyle", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="handheld">Caméra à l'épaule</SelectItem>
                    <SelectItem value="static">Statique</SelectItem>
                    <SelectItem value="tracking">Tracking</SelectItem>
                    <SelectItem value="panning">Panoramique</SelectItem>
                    <SelectItem value="tilt">Tilt</SelectItem>
                    <SelectItem value="crane">Grue</SelectItem>
                    <SelectItem value="aerial">Aérien</SelectItem>
                    <SelectItem value="first_person">
                      Première personne
                    </SelectItem>
                    <SelectItem value="third_person">
                      Troisième personne
                    </SelectItem>
                    <SelectItem value="slow_motion">Ralenti</SelectItem>
                    <SelectItem value="timelapse">Timelapse</SelectItem>
                    <SelectItem value="macro">Macro</SelectItem>
                    <SelectItem value="wide">Grand angle</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label">Mouvement</label>
                <Select
                  value={imageData.camera.movement}
                  onValueChange={(v) => updateCamera("movement", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="static">Statique</SelectItem>
                    <SelectItem value="pan_left_right">
                      Pan gauche/droite
                    </SelectItem>
                    <SelectItem value="tilt_up_down">Tilt haut/bas</SelectItem>
                    <SelectItem value="zoom_in_out">Zoom in/out</SelectItem>
                    <SelectItem value="dolly_track">Dolly/Track</SelectItem>
                    <SelectItem value="crane_jib">Grue/Jib</SelectItem>
                    <SelectItem value="rotate_clockwise">
                      Rotation horaire
                    </SelectItem>
                    <SelectItem value="rotate_counter_clockwise">
                      Rotation antihoraire
                    </SelectItem>
                    <SelectItem value="handheld">Caméra portée</SelectItem>
                    <SelectItem value="steadicam">Steadicam</SelectItem>
                    <SelectItem value="slow_motion">Ralenti</SelectItem>
                    <SelectItem value="timelapse">Timelapse</SelectItem>
                    <SelectItem value="rotate_360">Rotation 360°</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Éléments supplémentaires */}
          <Card>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-amber-500" />
              Éléments supplémentaires
            </h3>
            <Textarea
              value={imageData.additionalElements || ""}
              onChange={(e) =>
                updateField("additionalElements", e.target.value || undefined)
              }
              placeholder="Ajoutez des détails supplémentaires, objets, éléments spécifiques à la scène..."
              className="min-h-[100px]"
            />
            <span className="form-hint">
              Décrivez tous les éléments additionnels qui doivent apparaître
              dans l'image
            </span>
          </Card>
        </div>

        {/* Aperçu JSON à droite */}
        <div className="lg:sticky lg:top-6 lg:self-start">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <Code className="w-5 h-5" />
                Aperçu JSON
              </h3>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost" onClick={copyJSON}>
                  <Copy className="w-4 h-4" />
                  Copier
                </Button>
                <Button size="sm" variant="primary">
                  <Save className="w-4 h-4" />
                  Enregistrer
                </Button>
              </div>
            </div>
            <pre className="bg-background-secondary p-4 rounded-md text-sm overflow-auto max-h-[400px] border border-border font-mono">
              {JSON.stringify(getCleanJSON(), null, 2)}
            </pre>

            {/* Actions en bas */}
            <div className="mt-4 flex flex-col gap-2">
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={fillRandomFields}
              >
                <Shuffle className="w-4 h-4" />
                Remplissage aléatoire
              </Button>

              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={enhanceWithAI}
              >
                <Sparkles className="w-4 h-4" />
                Améliorer avec IA
              </Button>

              <Button
                variant="destructive"
                className="w-full justify-start"
                onClick={() => setShowClearModal(true)}
              >
                <Trash2 className="w-4 h-4" />
                Tout effacer
              </Button>
            </div>
          </Card>
        </div>
      </div>

      {/* Modal de confirmation pour effacer */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={clearAllFields}
        title="Confirmer la suppression"
        description="Êtes-vous sûr de vouloir effacer tous les champs ? Cette action est irréversible."
        confirmText="Oui, tout effacer"
        cancelText="Annuler"
        variant="destructive"
      />
    </div>
  );
}
