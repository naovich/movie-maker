import { User } from "lucide-react";
import { Card } from "../ui";
import type { Character } from "../../../type/personne";
import { useMediaUrl } from "../../hooks/useMediaUrl";

interface CharacterCardProps {
  character: Character;
}

export default function CharacterCard({ character }: Readonly <CharacterCardProps>) {
  const { resolveImageUrl } = useMediaUrl();
  const headshotUrl = resolveImageUrl(character.photoIds?.headshot);

  const getAgeLabel = (age?: string) => {
    if (!age) return "Non spécifié";
    const labels: Record<string, string> = {
      twenty_five_years: "25 ans",
      thirty_years: "30 ans",
      thirty_five_years: "35 ans",
      forty_years: "40 ans",
      fifty_years: "50 ans",
    };
    return labels[age] || age.replace(/_/g, " ");
  };

  const getGenderIcon = (gender?: string) => {
    if (gender === "male") return "♂";
    if (gender === "female") return "♀";
    return "○";
  };

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      {/* Header avec photo ou icône */}
      <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
        {headshotUrl ? (
          <img
            src={headshotUrl}
            alt={character.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <User className="w-20 h-20 text-primary/30" />
        )}
      </div>

      {/* Informations */}
      <div className="p-4 space-y-3">
        <div>
          <h4 className="font-semibold text-foreground flex items-center gap-2">
            {character.name}
            <span className="text-sm">{getGenderIcon(character.gender)}</span>
          </h4>
          {character.description && (
            <p className="text-sm text-foreground-secondary mt-1 line-clamp-2">
              {character.description}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {character.age && (
            <span className="px-2 py-1 bg-primary/10 text-primary rounded">
              {getAgeLabel(character.age)}
            </span>
          )}
          {character.ethnicity && character.ethnicity !== "unspecified" && (
            <span className="px-2 py-1 bg-background-secondary text-foreground rounded">
              {character.ethnicity.replace(/_/g, " ")}
            </span>
          )}
          {character.hair?.color && character.hair.color !== "unspecified" && (
            <span className="px-2 py-1 bg-background-secondary text-foreground rounded">
              {character.hair.color.replace(/_/g, " ")}
            </span>
          )}
        </div>

        {character.psychology &&
          character.psychology.personality.length > 0 && (
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-foreground-secondary">
                {character.psychology.personality
                  .slice(0, 3)
                  .map((trait) => trait.value)
                  .join(" • ")}
              </p>
            </div>
          )}
      </div>
    </Card>
  );
}
