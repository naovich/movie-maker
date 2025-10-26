import { Card, Button, Modal } from "../ui";
import { Copy, Save, Code, Shuffle, Sparkles, Trash2 } from "lucide-react";
import { useState } from "react";

interface JSONPreviewProps {
  jsonData: unknown;
  onCopy: () => void;
  onSave?: () => void;
  onRandomFill: () => void;
  onEnhanceWithAI: () => void;
  onClearAll: () => void;
}

export default function JSONPreview({
  jsonData,
  onCopy,
  onSave,
  onRandomFill,
  onEnhanceWithAI,
  onClearAll,
}: JSONPreviewProps) {
  const [showClearModal, setShowClearModal] = useState(false);

  const handleClearConfirm = () => {
    onClearAll();
    setShowClearModal(false);
  };

  return (
    <>
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold flex items-center gap-2">
            <Code className="w-5 h-5" />
            Aperçu JSON
          </h3>
          <div className="flex gap-2">
            <Button size="sm" variant="ghost" onClick={onCopy}>
              <Copy className="w-4 h-4" />
              Copier
            </Button>
            {onSave && (
              <Button size="sm" variant="primary" onClick={onSave}>
                <Save className="w-4 h-4" />
                Enregistrer
              </Button>
            )}
          </div>
        </div>

        <pre className="bg-background-secondary p-4 rounded-md text-sm overflow-auto max-h-[400px] border border-border font-mono">
          {JSON.stringify(jsonData, null, 2)}
        </pre>

        {/* Actions en bas */}
        <div className="mt-4 flex flex-col gap-2">
          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={onRandomFill}
          >
            <Shuffle className="w-4 h-4" />
            Remplissage aléatoire
          </Button>

          <Button
            variant="ghost"
            className="w-full justify-start"
            onClick={onEnhanceWithAI}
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

      {/* Modal de confirmation pour effacer */}
      <Modal
        isOpen={showClearModal}
        onClose={() => setShowClearModal(false)}
        onConfirm={handleClearConfirm}
        title="Confirmer la suppression"
        description="Êtes-vous sûr de vouloir effacer tous les champs ? Cette action est irréversible."
        confirmText="Oui, tout effacer"
        cancelText="Annuler"
        variant="destructive"
      />
    </>
  );
}
