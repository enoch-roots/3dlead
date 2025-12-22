import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

/**
 * Blanket Brand Kit - Tailwind Configuration
 * 
 * A luxury wellness sleep tech design system built on a purple palette.
 * All colors are WCAG 2.1 compliant with documented contrast ratios.
 */
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      /* ========================================================================
         BRAND COLOR SYSTEM
         ======================================================================== */
      colors: {
        // Core Brand Palette (Purple scale)
        brand: {
          950: '#1a0938', // Deepest - ultra-dark sections
          900: '#290e56', // Dark Background - night sky
          800: '#3e1d77', // Secondary Background - rich violet
          700: '#4a2a8a', // Surface Elevated - modals/dropdowns
          600: '#532c97', // Primary - royal purple
          500: '#5b4888', // Secondary - dusty lavender
          400: '#6363d8', // Highlight - electric periwinkle
          300: '#8b7bb8', // Light purple - decorative
          200: '#b8a8d8', // Lighter - subtle accents
          100: '#e8e0f8', // Lightest - light mode
        },
        
        // Semantic Background Colors
        surface: {
          primary: 'var(--color-bg-primary)',
          secondary: 'var(--color-bg-secondary)',
          elevated: 'var(--color-bg-elevated)',
          interactive: 'var(--color-bg-interactive)',
          muted: 'var(--color-bg-muted)',
        },
        
        // Semantic Text Colors
        content: {
          primary: 'var(--color-text-primary)',
          secondary: 'var(--color-text-secondary)',
          tertiary: 'var(--color-text-tertiary)',
          muted: 'var(--color-text-muted)',
          inverse: 'var(--color-text-inverse)',
        },
        
        // Interactive States
        interactive: {
          primary: 'var(--color-interactive-primary)',
          'primary-hover': 'var(--color-interactive-primary-hover)',
          'primary-active': 'var(--color-interactive-primary-active)',
          highlight: 'var(--color-interactive-highlight)',
          'highlight-hover': 'var(--color-interactive-highlight-hover)',
        },
        
        // Accent Colors
        accent: {
          gold: 'var(--color-accent-gold)',
          'gold-soft': 'var(--color-accent-gold-soft)',
          'gold-dark': 'var(--color-accent-gold-dark)',
        },
        
        // Status Colors
        status: {
          success: 'var(--color-success)',
          'success-bg': 'var(--color-success-bg)',
          warning: 'var(--color-warning)',
          'warning-bg': 'var(--color-warning-bg)',
          error: 'var(--color-error)',
          'error-bg': 'var(--color-error-bg)',
          info: 'var(--color-info)',
          'info-bg': 'var(--color-info-bg)',
        },
        
        // Border Colors
        border: {
          subtle: 'var(--color-border-subtle)',
          DEFAULT: 'var(--color-border-default)',
          strong: 'var(--color-border-strong)',
          interactive: 'var(--color-border-interactive)',
          focus: 'var(--color-border-focus)',
        },
        
        // Legacy support (will be removed after migration)
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
      
      /* ========================================================================
         TYPOGRAPHY
         ======================================================================== */
      fontFamily: {
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        body: ['var(--font-body)', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      
      fontSize: {
        'fluid-xs': 'var(--text-xs)',
        'fluid-sm': 'var(--text-sm)',
        'fluid-base': 'var(--text-base)',
        'fluid-lg': 'var(--text-lg)',
        'fluid-xl': 'var(--text-xl)',
        'fluid-2xl': 'var(--text-2xl)',
        'fluid-3xl': 'var(--text-3xl)',
        'fluid-4xl': 'var(--text-4xl)',
        'fluid-5xl': 'var(--text-5xl)',
        'fluid-6xl': 'var(--text-6xl)',
        'fluid-7xl': 'var(--text-7xl)',
      },
      
      /* ========================================================================
         SPACING & LAYOUT
         ======================================================================== */
      spacing: {
        'section': 'var(--space-section)',
        'content': 'var(--space-content)',
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      maxWidth: {
        'brand': 'var(--container-max)',
        'prose-brand': 'var(--container-prose)',
      },
      
      /* ========================================================================
         BORDER RADIUS
         ======================================================================== */
      borderRadius: {
        'brand-sm': 'var(--radius-sm)',
        'brand-md': 'var(--radius-md)',
        'brand-lg': 'var(--radius-lg)',
        'brand-xl': 'var(--radius-xl)',
        'brand-2xl': 'var(--radius-2xl)',
      },
      
      /* ========================================================================
         SHADOWS & GLOWS
         ======================================================================== */
      boxShadow: {
        'brand-sm': 'var(--shadow-sm)',
        'brand-md': 'var(--shadow-md)',
        'brand-lg': 'var(--shadow-lg)',
        'brand-xl': 'var(--shadow-xl)',
        'brand-2xl': 'var(--shadow-2xl)',
        'glow-primary': 'var(--glow-primary)',
        'glow-highlight': 'var(--glow-highlight)',
        'glow-gold': 'var(--glow-gold)',
      },
      
      /* ========================================================================
         TRANSITIONS & ANIMATIONS
         ======================================================================== */
      transitionDuration: {
        'fast': '150ms',
        'base': '250ms',
        'slow': '400ms',
        'smooth': '500ms',
      },
      
      transitionTimingFunction: {
        'brand': 'ease',
        'out-expo': 'cubic-bezier(0.16, 1, 0.3, 1)',
        'in-out-expo': 'cubic-bezier(0.87, 0, 0.13, 1)',
      },
      
      animation: {
        'fade-in': 'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'fade-down': 'fadeDown 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'scale-in': 'scaleIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
      },
      
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeDown: {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(83, 44, 151, 0.5)' },
          '50%': { boxShadow: '0 0 30px rgba(83, 44, 151, 0.7)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      
      /* ========================================================================
         Z-INDEX SCALE
         ======================================================================== */
      zIndex: {
        'base': '0',
        'above': '10',
        'sticky': '100',
        'fixed': '200',
        'overlay': '300',
        'modal': '400',
        'toast': '500',
        'max': '999',
      },
      
      /* ========================================================================
         BACKDROP BLUR
         ======================================================================== */
      backdropBlur: {
        'glass': 'var(--glass-blur)',
      },
      
      /* ========================================================================
         BACKGROUND IMAGE (Gradients)
         ======================================================================== */
      backgroundImage: {
        // Page background gradients
        'brand-gradient': 'var(--gradient-bg-primary)',
        'brand-radial': 'var(--gradient-bg-radial)',
        'brand-night': 'var(--gradient-bg-night)',
        'brand-aurora': 'var(--gradient-aurora)',
        'brand-aurora-radial': 'var(--gradient-aurora-radial)',
        'brand-mesh': 'var(--gradient-mesh)',
        
        // Surface/card gradients
        'surface-gradient': 'var(--gradient-surface)',
        'surface-elevated': 'var(--gradient-surface-elevated)',
        'surface-glow': 'var(--gradient-surface-glow)',
        
        // Glass overlays
        'glass-purple': 'var(--gradient-glass-purple)',
        'glass-highlight': 'var(--gradient-glass-highlight)',
        'glass-deep': 'var(--gradient-glass-deep)',
        
        // Interactive/button gradients
        'gradient-primary': 'var(--gradient-primary)',
        'gradient-primary-hover': 'var(--gradient-primary-hover)',
        'gradient-primary-vibrant': 'var(--gradient-primary-vibrant)',
        'gradient-highlight': 'var(--gradient-highlight)',
        'gradient-highlight-vibrant': 'var(--gradient-highlight-vibrant)',
        'gradient-gold': 'var(--gradient-gold)',
        'gradient-shimmer': 'var(--gradient-shimmer)',
        
        // Text gradients
        'gradient-text': 'var(--gradient-text-primary)',
        'gradient-text-highlight': 'var(--gradient-text-highlight)',
        'gradient-text-gold': 'var(--gradient-text-gold)',
        'gradient-text-vibrant': 'var(--gradient-text-vibrant)',
        
        // Decorative/ambient gradients
        'gradient-radial-glow': 'radial-gradient(ellipse at center, var(--brand-600) 0%, transparent 70%)',
        'gradient-radial-highlight': 'radial-gradient(ellipse at center, var(--brand-400) 0%, transparent 70%)',
        'glow-orb': 'var(--gradient-glow-orb)',
        'glow-ambient': 'var(--gradient-glow-ambient)',
        
        // Border gradients
        'gradient-border': 'var(--gradient-card-border)',
        'gradient-border-glow': 'var(--gradient-border-glow)',
      },
    },
  },
  plugins: [
    /* ========================================================================
       CUSTOM PLUGIN - Brand Kit Utilities
       ======================================================================== */
    plugin(function({ addUtilities, addComponents, theme }) {
      // Glass morphism utilities
      addUtilities({
        '.glass': {
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(var(--glass-blur))',
          '-webkit-backdrop-filter': 'blur(var(--glass-blur))',
          border: '1px solid var(--glass-border)',
        },
        '.glass-subtle': {
          background: 'rgba(62, 29, 119, 0.3)',
          backdropFilter: 'blur(8px)',
          '-webkit-backdrop-filter': 'blur(8px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
        },
        '.glass-strong': {
          background: 'rgba(62, 29, 119, 0.8)',
          backdropFilter: 'blur(16px)',
          '-webkit-backdrop-filter': 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
        },
      })
      
      // Text gradient utilities
      addUtilities({
        '.text-gradient-brand': {
          background: 'var(--gradient-text-primary)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.text-gradient-highlight': {
          background: 'var(--gradient-text-highlight)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
        '.text-gradient-gold': {
          background: 'var(--gradient-text-gold)',
          '-webkit-background-clip': 'text',
          'background-clip': 'text',
          '-webkit-text-fill-color': 'transparent',
        },
      })
      
      // Interactive state utilities
      addUtilities({
        '.interactive-lift': {
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 'var(--shadow-lg)',
          },
          '&:active': {
            transform: 'translateY(0)',
          },
        },
        '.interactive-glow': {
          transition: 'box-shadow 0.2s ease',
          '&:hover': {
            boxShadow: 'var(--glow-primary)',
          },
        },
        '.interactive-highlight-glow': {
          transition: 'box-shadow 0.2s ease',
          '&:hover': {
            boxShadow: 'var(--glow-highlight)',
          },
        },
      })
      
      // Focus ring utilities
      addUtilities({
        '.focus-ring-brand': {
          '&:focus-visible': {
            outline: 'none',
            boxShadow: '0 0 0 2px var(--brand-900), 0 0 0 4px var(--brand-400)',
          },
        },
      })
      
      // Scrollbar utilities
      addUtilities({
        '.scrollbar-hide': {
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
          '&::-webkit-scrollbar': {
            display: 'none',
          },
        },
        '.scrollbar-thin': {
          'scrollbar-width': 'thin',
          'scrollbar-color': 'var(--brand-500) var(--brand-900)',
          '&::-webkit-scrollbar': {
            width: '8px',
            height: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'var(--brand-900)',
            borderRadius: '9999px',
          },
          '&::-webkit-scrollbar-thumb': {
            background: 'var(--brand-500)',
            borderRadius: '9999px',
          },
          '&::-webkit-scrollbar-thumb:hover': {
            background: 'var(--brand-400)',
          },
        },
      })
    }),
  ],
}

export default config
