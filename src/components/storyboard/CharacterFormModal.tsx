import { useState, useEffect } from "react";
import {
  X,
  Save,
  User,
  Palette,
  Shirt,
  Brain,
} from "lucide-react";
import {
  Button,
  Input,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Modal,
} from "../ui";
import type {
  Character,
  GenderType,
  AgeExact,
  EthnicityType,
  HairColor,
  HairLength,
  HairStyle,
  HairType,
} from "../../../type/personne";

interface CharacterFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (character: Character) => void;
  character?: Character | null;
}

const getEmptyCharacter = (): Omit<Character, "id"> => ({
  name: "",
  gender: undefined,
  age: undefined,
  physical: {
    gender: undefined,
    ageExact: undefined,
    ethnicity: undefined,
    immutableTraits: [],
    defaultOutfit: {
      id: `outfit_${Date.now()}`,
      name: "Tenue par défaut",
      elements: [],
    },
  },
  ethnicity: undefined,
  hair: undefined,
  description: "",
  psychology: {
    personality: [],
    flaws: [],
    motivations: [],
  },
  clothes: [],
});

export default function CharacterFormModal({
  isOpen,
  onClose,
  onSave,
  character,
}: Readonly<CharacterFormModalProps>) {
  const [formData, setFormData] =
    useState<Omit<Character, "id">>(getEmptyCharacter());
  const [activeSection, setActiveSection] = useState<
    "basic" | "physical" | "psychology" | "clothes"
  >("basic");

  useEffect(() => {
    if (character) {
      const { id: _id, ...rest } = character;
      setFormData(rest);
    } else {
      setFormData(getEmptyCharacter());
    }
  }, [character, isOpen]);

  const handleSave = () => {
    if (!formData.name.trim()) {
      alert("Le nom est obligatoire");
      return;
    }

    const characterToSave: Character = {
      id: character?.id || `char_${Date.now()}`,
      ...formData,
    };

    onSave(characterToSave);
    onClose();
  };

  const updateField = <K extends keyof Omit<Character, "id">>(
    field: K,
    value: Omit<Character, "id">[K],
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const updateHair = <K extends keyof NonNullable<Character["hair"]>>(
    field: K,
    value: NonNullable<Character["hair"]>[K],
  ) => {
    setFormData((prev) => ({
      ...prev,
      hair: { ...prev.hair, [field]: value },
    }));
  };

  const updatePsychology = <K extends keyof Character["psychology"]>(
    field: K,
    value: Character["psychology"][K],
  ) => {
    setFormData((prev) => ({
      ...prev,
      psychology: { ...prev.psychology, [field]: value },
    }));
  };

  const addArrayItem = (
    field: "personality" | "flaws" | "motivations",
    value: string,
  ) => {
    if (!value.trim()) return;
    updatePsychology(field, [
      ...(formData.psychology[field] || []),
      { id: crypto.randomUUID(), value: value.trim() },
    ]);
  };

  const removeArrayItem = (
    field: "personality" | "flaws" | "motivations",
    id: string,
  ) => {
    updatePsychology(
      field,
      formData.psychology[field]?.filter((trait) => trait.id !== id) || [],
    );
  };

  const sections = [
    { id: "basic" as const, label: "Informations de base", icon: User },
    { id: "physical" as const, label: "Apparence physique", icon: Palette },
    { id: "psychology" as const, label: "Psychologie", icon: Brain },
    { id: "clothes" as const, label: "Tenues", icon: Shirt },
  ];

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="p-4 bg-background rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-2xl font-bold text-foreground">
            {character ? "Modifier le personnage" : "Nouveau personnage"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-background-secondary rounded-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation des sections */}
        <div className="flex gap-2 p-4 border-b border-border overflow-x-auto">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium whitespace-nowrap
                  transition-colors
                  ${
                    activeSection === section.id
                      ? "bg-primary text-white"
                      : "text-foreground-secondary hover:bg-background-secondary"
                  }
                `}
              >
                <Icon className="w-4 h-4" />
                {section.label}
              </button>
            );
          })}
        </div>

        {/* Contenu */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Section: Informations de base */}
          {activeSection === "basic" && (
            <div className="space-y-4">
              <Input
                label="Nom *"
                value={formData.name}
                onChange={(e) => updateField("name", e.target.value)}
                placeholder="Ex: Jean Dupont"
              />

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <div className="form-label">Genre</div>
                  <Select
                    value={formData.gender || "unspecified"}
                    onValueChange={(v) =>
                      updateField("gender", v as GenderType)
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
                  <div className="form-label">Âge</div>
                  <Select
                    value={formData.age || "unspecified"}
                    onValueChange={(v) => updateField("age", v as AgeExact)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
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
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="form-group">
                <div className="form-label">Ethnicité</div>
                <Select
                  value={formData.ethnicity || "unspecified"}
                  onValueChange={(v) =>
                    updateField("ethnicity", v as EthnicityType)
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="unspecified">Non spécifié</SelectItem>
                    <SelectItem value="caucasian">Caucasien</SelectItem>
                    <SelectItem value="asian">Asiatique</SelectItem>
                    <SelectItem value="black_american">
                      Afro-américain
                    </SelectItem>
                    <SelectItem value="latina_latino">Latino/Latina</SelectItem>
                    <SelectItem value="indian">Indien</SelectItem>
                    <SelectItem value="arab">Arabe</SelectItem>
                    <SelectItem value="mixed_black_caucasian">Mixte</SelectItem>
                    <SelectItem value="other">Autre</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Textarea
                label="Description générale"
                value={formData.description || ""}
                onChange={(e) => updateField("description", e.target.value)}
                placeholder="Description physique et générale du personnage..."
                className="min-h-[100px]"
              />
            </div>
          )}

          {/* Section: Apparence physique */}
          {activeSection === "physical" && (
            <div className="space-y-4">
              <h3 className="font-semibold text-lg mb-4">Cheveux</h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <div className="form-label">Type de cheveux</div>
                  <Select
                    value={formData.hair?.type || "unspecified"}
                    onValueChange={(v) => updateHair("type", v as HairType)}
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
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <div className="form-label">Couleur</div>
                  <Select
                    value={formData.hair?.color || "unspecified"}
                    onValueChange={(v) => updateHair("color", v as HairColor)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
                      <SelectItem value="black">Noir</SelectItem>
                      <SelectItem value="dark_brown">Brun foncé</SelectItem>
                      <SelectItem value="brown">Brun</SelectItem>
                      <SelectItem value="light_brown">Brun clair</SelectItem>
                      <SelectItem value="blonde">Blond</SelectItem>
                      <SelectItem value="auburn">Auburn</SelectItem>
                      <SelectItem value="red_natural">Roux naturel</SelectItem>
                      <SelectItem value="grey">Gris</SelectItem>
                      <SelectItem value="white">Blanc</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <div className="form-label">Longueur</div>
                  <Select
                    value={formData.hair?.length || "unspecified"}
                    onValueChange={(v) => updateHair("length", v as HairLength)}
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
                    </SelectContent>
                  </Select>
                </div>

                <div className="form-group">
                  <div className="form-label">Coupe/Style</div>
                  <Select
                    value={formData.hair?.styleCut || "unspecified"}
                    onValueChange={(v) =>
                      updateHair("styleCut", v as HairStyle)
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="unspecified">Non spécifié</SelectItem>
                      <SelectItem value="ponytail">Queue de cheval</SelectItem>
                      <SelectItem value="bun">Chignon</SelectItem>
                      <SelectItem value="slicked_back">
                        Plaqué en arrière
                      </SelectItem>
                      <SelectItem value="messy">Décoiffé</SelectItem>
                      <SelectItem value="afro">Afro</SelectItem>
                      <SelectItem value="buzz_cut">Coupe militaire</SelectItem>
                      <SelectItem value="undercut">Undercut</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          {/* Section: Psychologie */}
          {activeSection === "psychology" && (
            <div className="space-y-6">
              {/* Personnalité */}
              <div>
                <div className="form-label mb-2 block">
                  Traits de personnalité
                </div>
                <div className="space-y-2">
                  {formData.psychology.personality.map((trait) => (
                    <div key={trait.id} className="flex items-center gap-2">
                      <Input value={trait.value} disabled className="flex-1" />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeArrayItem("personality", trait.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ajouter un trait..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          addArrayItem("personality", e.currentTarget.value);
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <Button
                      onClick={(e) => {
                        const input = e.currentTarget
                          .previousElementSibling as HTMLInputElement;
                        addArrayItem("personality", input.value);
                        input.value = "";
                      }}
                    >
                      Ajouter
                    </Button>
                  </div>
                </div>
              </div>

              {/* Défauts */}
              <div>
                <div className="form-label mb-2 block">Défauts</div>
                <div className="space-y-2">
                  {(formData.psychology.flaws || []).map((flaw) => (
                    <div key={flaw.id} className="flex items-center gap-2">
                      <Input value={flaw.value} disabled className="flex-1" />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeArrayItem("flaws", flaw.id)}
                      >
                        <X className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ajouter un défaut..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          addArrayItem("flaws", e.currentTarget.value);
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <Button
                      onClick={(e) => {
                        const input = e.currentTarget
                          .previousElementSibling as HTMLInputElement;
                        addArrayItem("flaws", input.value);
                        input.value = "";
                      }}
                    >
                      Ajouter
                    </Button>
                  </div>
                </div>
              </div>

              {/* Motivations */}
              <div>
                <div className="form-label mb-2 block">Motivations</div>
                <div className="space-y-2">
                  {(formData.psychology.motivations || []).map(
                    (motivation) => (
                      <div key={motivation.id} className="flex items-center gap-2">
                        <Input value={motivation.value} disabled className="flex-1" />
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeArrayItem("motivations", motivation.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    ),
                  )}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ajouter une motivation..."
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          addArrayItem("motivations", e.currentTarget.value);
                          e.currentTarget.value = "";
                        }
                      }}
                    />
                    <Button
                      onClick={(e) => {
                        const input = e.currentTarget
                          .previousElementSibling as HTMLInputElement;
                        addArrayItem("motivations", input.value);
                        input.value = "";
                      }}
                    >
                      Ajouter
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Section: Tenues */}
          {activeSection === "clothes" && (
            <div className="text-center py-8">
              <Shirt className="w-16 h-16 mx-auto mb-4 text-foreground-tertiary" />
              <p className="text-foreground-secondary">
                La gestion des tenues sera implémentée prochainement
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-3 p-6 border-t border-border">
          <Button variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button onClick={handleSave}>
            <Save className="w-4 h-4" />
            {character ? "Mettre à jour" : "Créer"}
          </Button>
        </div>
      </div>
    </Modal>
  );
}
