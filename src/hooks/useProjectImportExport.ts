import { useState, useCallback } from 'react';
import { ProjectImportExportService } from '@/services/projectImportExport';
import { Project } from '../../type/project';
import { useToastStore } from '@/stores/toastStore';

export interface UseProjectImportExportReturn {
  // État
  isExporting: boolean;
  isImporting: boolean;
  error: string | null;

  // Actions
  exportCurrentProject: (options?: { includeMedia?: boolean }) => Promise<void>;
  exportProjectById: (projectId: string, options?: { includeMedia?: boolean }) => Promise<void>;
  importProject: (
    file: File,
    options?: {
      replaceExisting?: boolean;
      setAsCurrent?: boolean;
      generateNewIds?: boolean;
    }
  ) => Promise<Project | null>;
  clearError: () => void;
}

/**
 * Hook pour gérer l'import et l'export de projets
 */
export function useProjectImportExport(): UseProjectImportExportReturn {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { addToast } = useToastStore();

  const exportCurrentProject = useCallback(
    async (options?: { includeMedia?: boolean }) => {
      setIsExporting(true);
      setError(null);

      try {
        await ProjectImportExportService.exportCurrentProject(options);
        addToast({
          message: 'Projet exporté avec succès',
          type: 'success',
        });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'export';
        setError(errorMessage);
        addToast({
          message: errorMessage,
          type: 'error',
        });
      } finally {
        setIsExporting(false);
      }
    },
    [addToast]
  );

  const exportProjectById = useCallback(
    async (projectId: string, options?: { includeMedia?: boolean }) => {
      setIsExporting(true);
      setError(null);

      try {
        await ProjectImportExportService.exportProjectById(projectId, options);
        addToast({
          message: 'Projet exporté avec succès',
          type: 'success',
        });
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'export';
        setError(errorMessage);
        addToast({
          message: errorMessage,
          type: 'error',
        });
      } finally {
        setIsExporting(false);
      }
    },
    [addToast]
  );

  const importProject = useCallback(
    async (
      file: File,
      options?: {
        replaceExisting?: boolean;
        setAsCurrent?: boolean;
        generateNewIds?: boolean;
      }
    ): Promise<Project | null> => {
      setIsImporting(true);
      setError(null);

      try {
        const project = await ProjectImportExportService.importProjectFromFile(file, options);
        addToast({
          message: `Projet "${project.title}" importé avec succès`,
          type: 'success',
        });
        return project;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Erreur lors de l\'import';
        setError(errorMessage);
        addToast({
          message: errorMessage,
          type: 'error',
        });
        return null;
      } finally {
        setIsImporting(false);
      }
    },
    [addToast]
  );

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isExporting,
    isImporting,
    error,
    exportCurrentProject,
    exportProjectById,
    importProject,
    clearError,
  };
}
