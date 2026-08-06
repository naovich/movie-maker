import { Component, type ErrorInfo, type ReactNode } from "react";
import { Button } from "../ui";

interface AppErrorBoundaryProps {
  children: ReactNode;
  onReload: () => void;
}

interface AppErrorBoundaryState {
  hasError: boolean;
}

export default class AppErrorBoundary extends Component<
  AppErrorBoundaryProps,
  AppErrorBoundaryState
> {
  state: AppErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): AppErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled application error", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="min-h-screen grid place-items-center bg-background p-6">
        <section className="card max-w-lg text-center" role="alert">
          <h1 className="text-xl font-semibold mb-3">Une erreur inattendue est survenue</h1>
          <p className="text-foreground-secondary mb-6">
            Rechargez l’application. Vos données déjà enregistrées localement ne seront pas supprimées.
          </p>
          <Button onClick={this.props.onReload}>
            Recharger
          </Button>
        </section>
      </main>
    );
  }
}
