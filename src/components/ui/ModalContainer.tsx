import { ReactNode } from "react";
import { useModalAccessibility } from "../../hooks/useModalAccessibility";

interface ModalContainerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  size?: "small" | "medium" | "large" | "xlarge";
  label?: string;
}

/**
 * Conteneur modal générique pour afficher du contenu personnalisé
 *
 * Tailles:
 * - small: max-w-md (448px)
 * - medium: max-w-2xl (672px)
 * - large: max-w-4xl (896px)
 * - xlarge: max-w-6xl (1152px)
 */
export default function ModalContainer({
  isOpen,
  onClose,
  children,
  size = "medium",
  label = "Fenêtre de dialogue",
}: ModalContainerProps) {
  const dialogRef = useModalAccessibility<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) return null;

  const sizeClasses = {
    small: "max-w-md",
    medium: "max-w-2xl",
    large: "max-w-4xl",
    xlarge: "max-w-6xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`relative bg-background border border-border rounded-lg shadow-2xl ${sizeClasses[size]} w-full z-10 max-h-[90vh] flex flex-col`}
      >
        {children}
      </div>
    </div>
  );
}
