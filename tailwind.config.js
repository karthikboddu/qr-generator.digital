/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: '1.25rem', sm: '1.5rem', lg: '2rem' },
      screens: { '2xl': '1200px' },
    },
    extend: {
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['Geist', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      fontSize: {
        // Display scale — tight tracking, set in one place
        'display-xl': ['clamp(2.5rem, 5.6vw, 4.25rem)', { lineHeight: '1.02', letterSpacing: '-0.04em', fontWeight: '600' }],
        'display-lg': ['clamp(2rem, 3.8vw, 3rem)', { lineHeight: '1.08', letterSpacing: '-0.035em', fontWeight: '600' }],
        'display-md': ['clamp(1.5rem, 2.6vw, 2rem)', { lineHeight: '1.15', letterSpacing: '-0.03em', fontWeight: '600' }],
      },
      colors: {
        // Semantic tokens (light + dark values live in index.css)
        canvas: token('canvas'),
        surface: token('surface'),
        subtle: token('subtle'),
        line: { DEFAULT: token('line'), strong: token('line-strong') },
        fg: { DEFAULT: token('fg'), muted: token('fg-muted'), subtle: token('fg-subtle') },
        brand: { DEFAULT: token('brand'), soft: token('brand-soft'), ink: token('brand-ink') },
        success: { DEFAULT: token('success'), soft: token('success-soft') },
        danger: token('danger'),
        warning: token('warning'),

        // Legacy aliases kept so older class names keep working
        bg: { primary: token('canvas'), secondary: token('subtle'), card: token('surface'), 'card-hover': token('subtle') },
        accent: { primary: token('fg'), hover: token('fg'), blue: token('brand') },
        text: { primary: token('fg'), secondary: token('fg-muted'), muted: token('fg-subtle') },
        border: { subtle: token('line'), active: token('line-strong') },
      },
      borderRadius: {
        base: '10px',
        lg: '12px',
        xl: '14px',
        '2xl': '18px',
        '3xl': '24px',
      },
      boxShadow: {
        // Quiet, layered elevation — no glow
        xs: '0 1px 2px rgb(var(--shadow) / 0.05)',
        card: '0 1px 2px rgb(var(--shadow) / 0.04), 0 4px 12px -2px rgb(var(--shadow) / 0.05)',
        soft: '0 1px 2px rgb(var(--shadow) / 0.04), 0 8px 24px -8px rgb(var(--shadow) / 0.08)',
        float: '0 1px 2px rgb(var(--shadow) / 0.05), 0 12px 32px -12px rgb(var(--shadow) / 0.16), 0 32px 64px -32px rgb(var(--shadow) / 0.12)',
        ring: '0 0 0 1px rgb(var(--line))',
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(6px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: { from: { opacity: '0' }, to: { opacity: '1' } },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1) both',
        fadeIn: 'fadeIn 0.4s ease-out both',
      },
    },
  },
  plugins: [],
};
