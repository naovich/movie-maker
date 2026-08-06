import { X } from "lucide-react";
import { useToastStore } from "../../stores/toastStore";

const toneByType = {
  success: "border-success/40 bg-success/10",
  error: "border-error/40 bg-error/10",
  warning: "border-warning/40 bg-warning/10",
  info: "border-primary/40 bg-primary/10",
} as const;

export default function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts);
  const removeToast = useToastStore((state) => state.removeToast);

  return (
    <div
      aria-label="Notifications"
      className="fixed right-4 bottom-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role={toast.type === "error" ? "alert" : "status"}
          className={`rounded-lg border p-4 shadow-lg backdrop-blur ${toneByType[toast.type]}`}
        >
          <div className="flex items-start gap-3">
            <p className="flex-1 text-sm">{toast.message}</p>
            {toast.action && (
              <button className="text-sm font-medium underline" onClick={toast.action.onClick}>
                {toast.action.label}
              </button>
            )}
            {toast.dismissible && (
              <button
                aria-label="Fermer la notification"
                onClick={() => removeToast(toast.id)}
                className="text-foreground-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
