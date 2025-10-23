import { useState } from "react";
import {
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";
import type {
  CharacterInScene,
  ActionType,
  MoodExpression,
  LookingAt,
} from "../../type/image";
import type {
  GenderType,
  AgeExact,
  EthnicityType,
  HairType,
  HairColor,
  HairLength,
  HairStyle,
} from "../../type/personne";

interface CharacterFormProps {
  character: CharacterInScene;
  index: number;
  onUpdate: (index: number, field: keyof CharacterInScene, value: any) => void;
  onUpdateHair: (index: number, field: string, value: any) => void;
  onRemove: (index: number) => void;
}

export default function CharacterForm({
  character,
  index,
  onUpdate,
  onUpdateHair,
  onRemove,
}: CharacterFormProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  return (
    <div className="border border-border rounded-md overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-3 bg-background-secondary">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center gap-2 flex-1 text-left"
        >
          {isExpanded ? (
            <ChevronUp className="w-4 h-4" />
          ) : (
            <ChevronDown className="w-4 h-4" />
          )}
          <span className="text-sm font-medium">Personnage {index + 1}</span>
        </button>
        <Button size="sm" variant="destructive" onClick={() => onRemove(index)}>
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>

      {/* Form */}
      {isExpanded && (
        <div className="p-3 space-y-3">
          {/* Character ID */}
          <div className="form-group">
            <label className="form-label text-xs">ID du personnage</label>
            <Input
              value={character.characterId || ""}
              onChange={(e) =>
                onUpdate(index, "characterId", e.target.value || undefined)
              }
              placeholder="Ex: hero, villain, guard_1..."
              className="text-xs font-mono"
            />
            <span className="form-hint text-xs">
              Identifiant unique pour référencer ce personnage dans les
              dialogues
            </span>
          </div>

          {/* Informations de base */}
          <div className="space-y-2">
            <Textarea
              label="Description"
              value={character.description || ""}
              onChange={(e) =>
                onUpdate(index, "description", e.target.value || undefined)
              }
              placeholder="Description physique générale..."
              className="min-h-[60px]"
            />

            <Input
              label="Vêtements"
              value={character.clothes || ""}
              onChange={(e) =>
                onUpdate(index, "clothes", e.target.value || undefined)
              }
              placeholder="Ex: Costume noir, chemise blanche..."
            />
          </div>

          {/* Caractéristiques physiques */}
          <div className="grid grid-cols-2 gap-2">
            <div className="form-group">
              <label className="form-label text-xs">Genre</label>
              <Select
                value={character.gender || "unspecified"}
                onValueChange={(v) =>
                  onUpdate(
                    index,
                    "gender",
                    v === "unspecified" ? undefined : (v as GenderType),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unspecified">Non spécifié</SelectItem>
                  <SelectItem value="male">Homme</SelectItem>
                  <SelectItem value="female">Femme</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="form-group">
              <label className="form-label text-xs">Âge</label>
              <Select
                value={character.age || "unspecified"}
                onValueChange={(v) =>
                  onUpdate(
                    index,
                    "age",
                    v === "unspecified" ? undefined : (v as AgeExact),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unspecified">Non spécifié</SelectItem>
                  <SelectItem value="birth">Nouveau-né</SelectItem>
                  <SelectItem value="one_month">1 mois</SelectItem>
                  <SelectItem value="three_months">3 mois</SelectItem>
                  <SelectItem value="one_year">1 an</SelectItem>
                  <SelectItem value="two_years">2 ans</SelectItem>
                  <SelectItem value="three_years">3 ans</SelectItem>
                  <SelectItem value="five_years">5 ans</SelectItem>
                  <SelectItem value="seven_years">7 ans</SelectItem>
                  <SelectItem value="ten_years">10 ans</SelectItem>
                  <SelectItem value="twelve_years">12 ans</SelectItem>
                  <SelectItem value="fourteen_years">14 ans</SelectItem>
                  <SelectItem value="sixteen_years">16 ans</SelectItem>
                  <SelectItem value="eighteen_years">18 ans</SelectItem>
                  <SelectItem value="twenty_years">20 ans</SelectItem>
                  <SelectItem value="twenty_five_years">25 ans</SelectItem>
                  <SelectItem value="thirty_years">30 ans</SelectItem>
                  <SelectItem value="thirty_five_years">35 ans</SelectItem>
                  <SelectItem value="forty_years">40 ans</SelectItem>
                  <SelectItem value="fifty_years">50 ans</SelectItem>
                  <SelectItem value="sixty_years">60 ans</SelectItem>
                  <SelectItem value="seventy_years">70 ans</SelectItem>
                  <SelectItem value="eighty_years">80 ans</SelectItem>
                  <SelectItem value="ninety_years">90 ans</SelectItem>
                  <SelectItem value="other">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="form-group col-span-2">
              <label className="form-label text-xs">Ethnicité</label>
              <Select
                value={character.ethnicity || "unspecified"}
                onValueChange={(v) =>
                  onUpdate(
                    index,
                    "ethnicity",
                    v === "unspecified" ? undefined : (v as EthnicityType),
                  )
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="unspecified">Non spécifié</SelectItem>
                  <SelectItem value="caucasian">Caucasien</SelectItem>
                  <SelectItem value="swedish">Suédois</SelectItem>
                  <SelectItem value="slavic">Slave</SelectItem>
                  <SelectItem value="spanish">Espagnol</SelectItem>
                  <SelectItem value="latina_latino">Latino/Latina</SelectItem>
                  <SelectItem value="north_african">Afrique du Nord</SelectItem>
                  <SelectItem value="east_african">Afrique de l'Est</SelectItem>
                  <SelectItem value="west_african">
                    Afrique de l'Ouest
                  </SelectItem>
                  <SelectItem value="black_american">Afro-américain</SelectItem>
                  <SelectItem value="mixed_black_caucasian">
                    Métisse noir-caucasien
                  </SelectItem>
                  <SelectItem value="asian">Asiatique</SelectItem>
                  <SelectItem value="indian">Indien</SelectItem>
                  <SelectItem value="arab">Arabe</SelectItem>
                  <SelectItem value="other">Autre</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Cheveux */}
          <div className="border border-border rounded p-2 space-y-2">
            <p className="text-xs font-medium">Cheveux</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="form-group">
                <label className="form-label text-xs">Type</label>
                <Select
                  value={character.hair?.type || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "type",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="straight">Raides</SelectItem>
                    <SelectItem value="wavy">Ondulés</SelectItem>
                    <SelectItem value="curly">Bouclés</SelectItem>
                    <SelectItem value="coiled">Crépus</SelectItem>
                    <SelectItem value="dreadlocks">Dreadlocks</SelectItem>
                    <SelectItem value="braided">Tressés</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label text-xs">Couleur</label>
                <Select
                  value={character.hair?.color || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "color",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="black">Noir</SelectItem>
                    <SelectItem value="dark_brown">Brun foncé</SelectItem>
                    <SelectItem value="brown">Brun</SelectItem>
                    <SelectItem value="light_brown">Châtain clair</SelectItem>
                    <SelectItem value="blonde">Blond</SelectItem>
                    <SelectItem value="ash_blonde">Blond cendré</SelectItem>
                    <SelectItem value="strawberry_blonde">
                      Blond vénitien
                    </SelectItem>
                    <SelectItem value="auburn">Auburn</SelectItem>
                    <SelectItem value="red_natural">Roux naturel</SelectItem>
                    <SelectItem value="ginger">Roux vif</SelectItem>
                    <SelectItem value="grey">Gris</SelectItem>
                    <SelectItem value="white">Blanc</SelectItem>
                    <SelectItem value="blue_dark">Bleu foncé</SelectItem>
                    <SelectItem value="blue_light">Bleu clair</SelectItem>
                    <SelectItem value="pink">Rose</SelectItem>
                    <SelectItem value="purple">Violet</SelectItem>
                    <SelectItem value="green">Vert</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label text-xs">Longueur</label>
                <Select
                  value={character.hair?.length || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "length",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="bald">Chauve</SelectItem>
                    <SelectItem value="shaved">Rasé</SelectItem>
                    <SelectItem value="short">Court</SelectItem>
                    <SelectItem value="medium_length">Mi-long</SelectItem>
                    <SelectItem value="long">Long</SelectItem>
                    <SelectItem value="very_long">Très long</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label text-xs">Coupe</label>
                <Select
                  value={character.hair?.styleCut || "unspecified"}
                  onValueChange={(v) =>
                    onUpdateHair(
                      index,
                      "styleCut",
                      v === "unspecified" ? undefined : v,
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="pixie_cut">Pixie</SelectItem>
                    <SelectItem value="bob_cut">Carré</SelectItem>
                    <SelectItem value="ponytail">Queue de cheval</SelectItem>
                    <SelectItem value="bun">Chignon</SelectItem>
                    <SelectItem value="afro">Afro</SelectItem>
                    <SelectItem value="messy">Décoiffé</SelectItem>
                    <SelectItem value="slicked_back">
                      Plaqué en arrière
                    </SelectItem>
                    <SelectItem value="undercut">Undercut</SelectItem>
                    <SelectItem value="mohawk">Mohawk</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          {/* État dans la scène */}
          <div className="border border-border rounded p-2 space-y-2">
            <p className="text-xs font-medium">État dans la scène</p>
            <div className="grid grid-cols-2 gap-2">
              <div className="form-group">
                <label className="form-label text-xs">Émotion</label>
                <Select
                  value={character.emotion || "unspecified"}
                  onValueChange={(v) =>
                    onUpdate(
                      index,
                      "emotion",
                      v === "unspecified" ? undefined : (v as MoodExpression),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="happy">Heureux</SelectItem>
                    <SelectItem value="sad">Triste</SelectItem>
                    <SelectItem value="angry">En colère</SelectItem>
                    <SelectItem value="surprised">Surpris</SelectItem>
                    <SelectItem value="neutral">Neutre</SelectItem>
                    <SelectItem value="thoughtful">Pensif</SelectItem>
                    <SelectItem value="smiling">Souriant</SelectItem>
                    <SelectItem value="laughing">Riant</SelectItem>
                    <SelectItem value="crying">Pleurant</SelectItem>
                    <SelectItem value="scared">Effrayé</SelectItem>
                    <SelectItem value="confused">Confus</SelectItem>
                    <SelectItem value="excited">Excité</SelectItem>
                    <SelectItem value="serious">Sérieux</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group">
                <label className="form-label text-xs">Action</label>
                <Select
                  value={character.action || "unspecified"}
                  onValueChange={(v) =>
                    onUpdate(
                      index,
                      "action",
                      v === "unspecified" ? undefined : (v as ActionType),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="standing">Debout</SelectItem>
                    <SelectItem value="sitting">Assis</SelectItem>
                    <SelectItem value="walking">Marchant</SelectItem>
                    <SelectItem value="running">Courant</SelectItem>
                    <SelectItem value="talking">Parlant</SelectItem>
                    <SelectItem value="looking_at_camera">
                      Regarde la caméra
                    </SelectItem>
                    <SelectItem value="interacting_with_object">
                      Interagit avec objet
                    </SelectItem>
                    <SelectItem value="jumping">Sautant</SelectItem>
                    <SelectItem value="dancing">Dansant</SelectItem>
                    <SelectItem value="fighting">Combattant</SelectItem>
                    <SelectItem value="waving">Saluant</SelectItem>
                    <SelectItem value="thinking">Pensant</SelectItem>
                    <SelectItem value="eating">Mangeant</SelectItem>
                    <SelectItem value="drinking">Buvant</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="form-group col-span-2">
                <label className="form-label text-xs">Regard</label>
                <Select
                  value={character.lookingAt || "unspecified"}
                  onValueChange={(v) =>
                    onUpdate(
                      index,
                      "lookingAt",
                      v === "unspecified" ? undefined : (v as LookingAt),
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="looking_at_camera">
                      Regarde la caméra
                    </SelectItem>
                    <SelectItem value="looking_away">
                      Regarde ailleurs
                    </SelectItem>
                    <SelectItem value="looking_at_other_character">
                      Regarde un autre personnage
                    </SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
