import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig as defineVitestConfig } from 'vitest/config'

// https://vitejs.dev/config/
export default defineVitestConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
  test: {
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: [
        'src/domain/**/*.ts',
        'src/hooks/useModalAccessibility.ts',
        'src/hooks/useConfirmDialog.tsx',
        'src/components/ui/{Input,Textarea,Modal,ModalContainer}.tsx',
        'src/components/sections/InfoSection.tsx',
        'src/components/errors/AppErrorBoundary.tsx',
        'src/components/errors/ToastViewport.tsx',
        'src/services/projectLifecycle.ts',
        'src/components/library/Image{TagsEditor,UploadTab,UrlTab}.tsx',
        'src/components/storyboard/CharacterPsychologySection.tsx',
      ],
      thresholds: {
        lines: 95,
        functions: 95,
        statements: 95,
        branches: 95,
      },
    },
  },
})
