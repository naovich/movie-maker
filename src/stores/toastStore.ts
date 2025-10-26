import { create } from "zustand";
import type { ToastNotification } from "../../type/errors";

interface ToastState {
  toasts: ToastNotification[];
  addToast: (toast: Omit<ToastNotification, "id">) => void;
  removeToast: (id: string) => void;
  clearAll: () => void;
}

// Helper to filter out a toast by id - extracted to reduce nesting depth
const filterToastById = (toasts: ToastNotification[], id: string) =>
  toasts.filter((t) => t.id !== id);

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],

  addToast: (toast) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
    const newToast: ToastNotification = {
      id,
      ...toast,
      duration: toast.duration ?? 5000,
      dismissible: toast.dismissible ?? true,
    };

    set((state) => ({
      toasts: [...state.toasts, newToast],
    }));

    // Auto-dismiss after duration
    const duration = newToast.duration ?? 5000;
    if (duration <= 0) return;

    setTimeout(() => {
      set((state) => ({
        toasts: filterToastById(state.toasts, id),
      }));
    }, duration);
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: filterToastById(state.toasts, id),
    })),

  clearAll: () => set({ toasts: [] }),
}));
