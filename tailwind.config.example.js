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
        // Base colors
        background: {
          DEFAULT: 'hsl(222, 84%, 5%)',      // #0a0a0f
          elevated: 'hsl(217, 33%, 8%)',     // #0f1419
          subtle: 'hsl(220, 40%, 6%)',       // #0c0d12
        },
        foreground: {
          DEFAULT: 'hsl(210, 40%, 98%)',     // #f9fafb
          muted: 'hsl(217, 33%, 70%)',       // #a8b3c4
          subtle: 'hsl(217, 33%, 50%)',      // #6b7894
        },

        // Semantic colors
        primary: {
          DEFAULT: 'hsl(217, 91%, 60%)',     // #3b82f6
          hover: 'hsl(217, 91%, 50%)',       // #2563eb
          active: 'hsl(217, 91%, 40%)',      // #1d4ed8
          foreground: 'hsl(0, 0%, 100%)',
        },
        secondary: {
          DEFAULT: 'hsl(262, 83%, 58%)',     // #8b5cf6
          hover: 'hsl(262, 83%, 48%)',       // #7c3aed
          foreground: 'hsl(0, 0%, 100%)',
        },
        success: {
          DEFAULT: 'hsl(142, 71%, 45%)',     // #10b981
          hover: 'hsl(142, 71%, 35%)',       // #059669
          foreground: 'hsl(0, 0%, 100%)',
        },
        warning: {
          DEFAULT: 'hsl(38, 92%, 50%)',      // #f59e0b
          hover: 'hsl(38, 92%, 40%)',        // #d97706
          foreground: 'hsl(0, 0%, 0%)',
        },
        error: {
          DEFAULT: 'hsl(0, 72%, 51%)',       // #ef4444
          hover: 'hsl(0, 72%, 41%)',         // #dc2626
          foreground: 'hsl(0, 0%, 100%)',
        },
        info: {
          DEFAULT: 'hsl(199, 89%, 48%)',     // #0ea5e9
          hover: 'hsl(199, 89%, 38%)',       // #0284c7
          foreground: 'hsl(0, 0%, 100%)',
        },

        // Component colors
        card: {
          DEFAULT: 'hsl(217, 33%, 10%)',
          hover: 'hsl(217, 33%, 12%)',
          foreground: 'hsl(210, 40%, 98%)',
        },
        input: {
          DEFAULT: 'hsl(217, 33%, 8%)',
          border: 'hsl(217, 33%, 15%)',
          focus: 'hsl(217, 91%, 60%)',
        },
        border: {
          DEFAULT: 'hsl(217, 33%, 15%)',
          focus: 'hsl(217, 91%, 60%)',
        },
        sidebar: 'hsl(222, 84%, 5.5%)',
        header: 'hsl(222, 84%, 6%)',

        // shadcn-ui compatibility
        muted: {
          DEFAULT: 'hsl(217, 33%, 12%)',
          foreground: 'hsl(217, 33%, 70%)',
        },
        accent: {
          DEFAULT: 'hsl(217, 33%, 15%)',
          foreground: 'hsl(210, 40%, 98%)',
        },
        destructive: {
          DEFAULT: 'hsl(0, 72%, 51%)',
          foreground: 'hsl(0, 0%, 100%)',
        },
        popover: {
          DEFAULT: 'hsl(217, 33%, 10%)',
          foreground: 'hsl(210, 40%, 98%)',
        },
        ring: 'hsl(217, 91%, 60%)',
      },

      spacing: {
        // Additional spacing values
        '18': '4.5rem',   // 72px
        '88': '22rem',    // 352px
        '128': '32rem',   // 512px
      },

      borderRadius: {
        sm: '4px',
        DEFAULT: '8px',
        md: '8px',
        lg: '12px',
        xl: '16px',
        '2xl': '20px',
        '3xl': '24px',
      },

      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1.5' }],      // 12px
        'sm': ['0.875rem', { lineHeight: '1.5' }],     // 14px
        'base': ['1rem', { lineHeight: '1.5' }],       // 16px
        'lg': ['1.125rem', { lineHeight: '1.5' }],     // 18px
        'xl': ['1.25rem', { lineHeight: '1.5' }],      // 20px
        '2xl': ['1.5rem', { lineHeight: '1.25' }],     // 24px
        '3xl': ['2rem', { lineHeight: '1.25' }],       // 32px
        '4xl': ['2.5rem', { lineHeight: '1.25' }],     // 40px
      },

      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },

      fontWeight: {
        light: '300',
        normal: '400',
        medium: '500',
        semibold: '600',
        bold: '700',
      },

      boxShadow: {
        sm: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
        DEFAULT: '0 4px 6px -1px rgb(0 0 0 / 0.3)',
        md: '0 4px 6px -1px rgb(0 0 0 / 0.3)',
        lg: '0 10px 15px -3px rgb(0 0 0 / 0.4)',
        xl: '0 20px 25px -5px rgb(0 0 0 / 0.5)',
        '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.6)',

        // Glow effects
        'glow-primary': '0 0 20px rgb(59 130 246 / 0.3)',
        'glow-secondary': '0 0 20px rgb(139 92 246 / 0.3)',
        'glow-success': '0 0 20px rgb(16 185 129 / 0.3)',
        'glow-error': '0 0 20px rgb(239 68 68 / 0.3)',
      },

      animation: {
        'fade-in': 'fadeIn 0.25s ease-out',
        'fade-out': 'fadeOut 0.25s ease-out',
        'slide-in-right': 'slideInRight 0.25s ease-out',
        'slide-in-left': 'slideInLeft 0.25s ease-out',
        'slide-in-up': 'slideInUp 0.25s ease-out',
        'slide-in-down': 'slideInDown 0.25s ease-out',
        'scale-in': 'scaleIn 0.15s ease-out',
        'bounce-subtle': 'bounceSubtle 0.5s ease-out',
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
        slideInRight: {
          '0%': { transform: 'translateX(100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        slideInUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideInDown: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        bounceSubtle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5px)' },
        },
      },

      transitionDuration: {
        fast: '150ms',
        normal: '250ms',
        slow: '350ms',
      },

      transitionTimingFunction: {
        'in': 'cubic-bezier(0.4, 0, 1, 1)',
        'out': 'cubic-bezier(0, 0, 0.2, 1)',
        'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"),
    require("@tailwindcss/forms"),
  ],
}
