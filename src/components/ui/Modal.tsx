import { X } from "lucide-react";
import { Button } from "./Button";
import { ReactNode, useId } from "react";
import { useModalAccessibility } from "../../hooks/useModalAccessibility";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm?: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "destructive" | "primary";
  children?: ReactNode;
}

export default function Modal({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Confirmer",
  cancelText = "Annuler",
  variant = "primary",
  children,
}: ModalProps) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useModalAccessibility<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) return null;

  // Si children est fourni, rendre le mode "custom content"
  if (children) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal with custom content */}
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={title ?? "Fenêtre de dialogue"}
          tabIndex={-1}
          className="relative z-10"
        >
          {children}
        </div>
      </div>
    );
  }

  // Mode confirmation dialog classique
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={description ? descriptionId : undefined}
        aria-label={title ? undefined : "Confirmation"}
        tabIndex={-1}
        className="relative bg-background border border-border rounded-lg shadow-lg max-w-md w-full mx-4 p-6 z-10"
      >
        <button
          onClick={onClose}
          aria-label="Fermer"
          className="absolute top-4 right-4 text-foreground-secondary hover:text-foreground transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 id={titleId} className="text-lg font-semibold text-foreground mb-2">{title}</h3>

        <p id={descriptionId} className="text-sm text-foreground-secondary mb-6">{description}</p>

        <div className="flex gap-3 justify-end">
          <Button variant="ghost" onClick={onClose}>
            {cancelText}
          </Button>
          <Button variant={variant} onClick={onConfirm}>
            {confirmText}
          </Button>
        </div>
      </div>
    </div>
  );
}
