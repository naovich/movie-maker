export type ErrorType = 'generation' | 'import' | 'export' | 'validation' | 'network' | 'storage';
export type ErrorSeverity = 'info' | 'warning' | 'error' | 'critical';

export interface AppError {
  id: string;
  type: ErrorType;
  severity: ErrorSeverity;
  message: string;
  details?: string;
  timestamp: Date;

  // Actions disponibles
  retryable: boolean;
  context?: {
    videoId?: string;
    imageId?: string;
    storyboardId?: string;
    projectId?: string;
  };
}

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastNotification {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;          // Durée en ms, default 3000
  action?: {
    label: string;
    onClick: () => void;
  };
  dismissible?: boolean;      // Si true, affiche un bouton fermer
}

export interface ToastState {
  notifications: ToastNotification[];
}
