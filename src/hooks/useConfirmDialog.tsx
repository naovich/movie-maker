import { useCallback, useState } from "react";
import Modal from "../components/ui/Modal";

export interface ConfirmationOptions {
  title: string;
  description: string;
  confirmText?: string;
  variant?: "destructive" | "primary";
}

interface PendingConfirmation extends ConfirmationOptions {
  action: () => void;
}

export function useConfirmDialog() {
  const [pending, setPending] = useState<PendingConfirmation | null>(null);
  const close = useCallback(() => setPending(null), []);

  const requestConfirmation = useCallback(
    (options: ConfirmationOptions, action: () => void) => {
      setPending({ ...options, action });
    },
    [],
  );

  const confirm = useCallback(() => {
    pending!.action();
    close();
  }, [close, pending]);

  const confirmationDialog = (
    <Modal
      isOpen={pending !== null}
      onClose={close}
      onConfirm={confirm}
      title={pending?.title}
      description={pending?.description}
      confirmText={pending?.confirmText}
      variant={pending?.variant ?? "destructive"}
    />
  );

  return { requestConfirmation, confirmationDialog };
}
