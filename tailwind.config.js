/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        // Base colors - Light Theme VEED.io inspired
        background: {
          DEFAULT: '#ffffff',
          secondary: '#f5f5f7',
          tertiary: '#fafafa',
        },
        foreground: {
          DEFAULT: '#18181b',
          secondary: '#71717a',
          tertiary: '#a1a1aa',
        },

        // Primary - Violet VEED
        primary: {
          DEFAULT: '#8b5cf6',
          hover: '#7c3aed',
          light: '#f3efff',
          foreground: '#ffffff',
        },

        // Secondary
        secondary: {
          DEFAULT: '#a78bfa',
          hover: '#9333ea',
          foreground: '#ffffff',
        },

        // Semantic colors
        success: {
          DEFAULT: '#16a34a',
          light: '#dcfce7',
          foreground: '#ffffff',
        },
        warning: {
          DEFAULT: '#f97316',
          light: '#ffedd5',
          foreground: '#ffffff',
        },
        error: {
          DEFAULT: '#ef4444',
          light: '#fee2e2',
          foreground: '#ffffff',
        },
        info: {
          DEFAULT: '#3b82f6',
          light: '#dbeafe',
          foreground: '#ffffff',
        },

        // Component colors
        border: {
          DEFAULT: '#e4e4e7',
          hover: '#d4d4d8',
        },

        // shadcn-ui compatibility
        card: {
          DEFAULT: '#ffffff',
          foreground: '#18181b',
        },
        input: {
          DEFAULT: '#ffffff',
          border: '#e4e4e7',
        },
        muted: {
          DEFAULT: '#f5f5f7',
          foreground: '#71717a',
        },
        accent: {
          DEFAULT: '#f5f5f7',
          foreground: '#18181b',
        },
        destructive: {
          DEFAULT: '#ef4444',
          foreground: '#ffffff',
        },
        popover: {
          DEFAULT: '#ffffff',
          foreground: '#18181b',
        },
        ring: '#8b5cf6',
      },

      spacing: {
        '0.5': '0.125rem',
        '1.5': '0.375rem',
        '2.5': '0.625rem',
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },

      borderRadius: {
        sm: '4px',
        DEFAULT: '6px',
        md: '6px',
        lg: '8px',
        xl: '12px',
        '2xl': '16px',
      },

      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],
        'sm': ['0.8125rem', { lineHeight: '1.5' }],
        'base': ['0.875rem', { lineHeight: '1.5' }],
        'lg': ['1rem', { lineHeight: '1.5' }],
        'xl': ['1.125rem', { lineHeight: '1.5' }],
        '2xl': ['1.25rem', { lineHeight: '1.4' }],
        '3xl': ['1.5rem', { lineHeight: '1.3' }],
        '4xl': ['2rem', { lineHeight: '1.2' }],
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },

      fontWeight: {
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },

      boxShadow: {
        xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        sm: '0 1px 3px 0 rgb(0 0 0 / 0.08)',
        DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.08)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.08)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.08)',
        xl: '0 20px 25px -5px rgb(0 0 0 / 0.08)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.1)',
      },

      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'fade-out': 'fadeOut 0.2s ease-out',
        'slide-in': 'slideIn 0.2s ease-out',
        'scale-in': 'scaleIn 0.15s ease-out',
      },

      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeOut: {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        slideIn: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
      },

      transitionDuration: {
        DEFAULT: '200ms',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/forms")({
      strategy: 'class', // Utilise des classes au lieu de styles globaux
    }),
  ],
}
