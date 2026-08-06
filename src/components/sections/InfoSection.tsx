import { Card, Input } from "../ui";
import { Info } from "lucide-react";

interface InfoSectionProps {
  title: string;
  description: string;
  mediaLabel: string;
  onTitleChange: (value: string) => void;
  onDescriptionChange: (value: string) => void;
}

export default function InfoSection({
  title,
  description,
  mediaLabel,
  onTitleChange,
  onDescriptionChange,
}: InfoSectionProps) {
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <Info className="w-5 h-5 text-blue-500" />
        Informations de base
      </h3>
      <p className="text-xs text-foreground-tertiary mb-3">
        Ces champs sont pour la base de données et n'apparaîtront pas dans le
        JSON
      </p>
      <div className="space-y-3">
        <Input
          label="Titre"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder={`Titre de ${mediaLabel} (pour BDD)`}
        />
        <Input
          label="Description (optionnel)"
          value={description}
          onChange={(e) => onDescriptionChange(e.target.value)}
          placeholder="Description (pour BDD)"
        />
      </div>
    </Card>
  );
}
