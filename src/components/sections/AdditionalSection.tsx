import { Card, Textarea } from "../ui";
import { FileText } from "lucide-react";

interface AdditionalSectionProps {
  additionalElements?: string;
  onAdditionalElementsChange: (value?: string) => void;
}

export default function AdditionalSection({
  additionalElements,
  onAdditionalElementsChange,
}: AdditionalSectionProps) {
  return (
    <Card>
      <h3 className="font-semibold mb-4 flex items-center gap-2">
        <FileText className="w-5 h-5 text-amber-500" />
        Éléments supplémentaires
      </h3>
      <Textarea
        value={additionalElements || ""}
        onChange={(e) =>
          onAdditionalElementsChange(e.target.value || undefined)
        }
        placeholder="Ajoutez des détails supplémentaires, objets, éléments spécifiques à la scène..."
        className="min-h-[80px]"
      />
    </Card>
  );
}
