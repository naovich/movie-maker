import type {
  AgeExact,
  Character,
  EthnicityType,
  GenderType,
  HairColor,
  HairLength,
  HairStyle,
  HairType,
} from "../../../type/personne";
import {
  AGE_OPTIONS,
  ETHNICITY_OPTIONS,
  GENDER_OPTIONS,
  HAIR_COLOR_OPTIONS,
  HAIR_LENGTH_OPTIONS,
  HAIR_STYLE_OPTIONS,
  HAIR_TYPE_OPTIONS,
} from "../../data/domainOptions";
import {
  Input,
  OptionItems,
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
  Textarea,
} from "../ui";

type CharacterFormData = Omit<Character, "id">;

interface CharacterPhysicalSectionProps {
  value: CharacterFormData;
  onChange: <K extends keyof CharacterFormData>(field: K, value: CharacterFormData[K]) => void;
}

export default function CharacterPhysicalSection({
  value,
  onChange,
}: Readonly<CharacterPhysicalSectionProps>) {
  const updateHair = <K extends keyof NonNullable<Character["hair"]>>(
    field: K,
    fieldValue: NonNullable<Character["hair"]>[K],
  ) => onChange("hair", { ...value.hair, [field]: fieldValue });

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="font-semibold text-lg">Informations de base</h3>
        <Input
          label="Nom du personnage *"
          value={value.name}
          onChange={(event) => onChange("name", event.target.value)}
          placeholder="Ex: Jean Dupont"
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="block text-sm font-medium mb-2">Genre</div>
            <Select
              value={value.gender || "unspecified"}
              onValueChange={(gender) => onChange("gender", gender as GenderType)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><OptionItems options={GENDER_OPTIONS} /></SelectContent>
            </Select>
          </div>
          <div>
            <div className="block text-sm font-medium mb-2">Âge</div>
            <Select
              value={value.age || "unspecified"}
              onValueChange={(age) => onChange("age", age as AgeExact)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><OptionItems options={AGE_OPTIONS} /></SelectContent>
            </Select>
          </div>
        </div>

        <div>
          <div className="block text-sm font-medium mb-2">Ethnicité</div>
          <Select
            value={value.ethnicity || "unspecified"}
            onValueChange={(ethnicity) => onChange("ethnicity", ethnicity as EthnicityType)}
          >
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent><OptionItems options={ETHNICITY_OPTIONS} /></SelectContent>
          </Select>
        </div>

        <Textarea
          label="Description"
          value={value.description}
          onChange={(event) => onChange("description", event.target.value)}
          placeholder="Description générale du personnage..."
          rows={4}
        />
      </div>

      <div className="space-y-4 pt-6 border-t border-border">
        <h3 className="font-semibold text-lg">Cheveux</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <div className="block text-sm font-medium mb-2">Type de cheveux</div>
            <Select
              value={value.hair?.type || "unspecified"}
              onValueChange={(type) => updateHair("type", type as HairType)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><OptionItems options={HAIR_TYPE_OPTIONS} /></SelectContent>
            </Select>
          </div>
          <div>
            <div className="block text-sm font-medium mb-2">Couleur</div>
            <Select
              value={value.hair?.color || "unspecified"}
              onValueChange={(color) => updateHair("color", color as HairColor)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><OptionItems options={HAIR_COLOR_OPTIONS} /></SelectContent>
            </Select>
          </div>
          <div>
            <div className="block text-sm font-medium mb-2">Longueur</div>
            <Select
              value={value.hair?.length || "unspecified"}
              onValueChange={(length) => updateHair("length", length as HairLength)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><OptionItems options={HAIR_LENGTH_OPTIONS} /></SelectContent>
            </Select>
          </div>
          <div>
            <div className="block text-sm font-medium mb-2">Coupe/Style</div>
            <Select
              value={value.hair?.styleCut || "unspecified"}
              onValueChange={(style) => updateHair("styleCut", style as HairStyle)}
            >
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent><OptionItems options={HAIR_STYLE_OPTIONS} /></SelectContent>
            </Select>
          </div>
        </div>
      </div>
    </div>
  );
}
