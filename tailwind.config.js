/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './index.html',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      colors: {
        bg: {
          primary: '#09090B',
          secondary: '#111113',
          card: '#111113',
          'card-hover': '#18181B',
        },
        accent: {
          primary: '#FAFAFA',
          hover: '#E4E4E7',
          blue: '#3B82F6',
        },
        text: {
          primary: '#FAFAFA',
          secondary: '#A1A1AA',
          muted: '#71717A',
        },
        success: '#10B981',
        border: {
          subtle: 'rgba(255, 255, 255, 0.08)',
          active: 'rgba(255, 255, 255, 0.22)',
        },
      },
      borderRadius: {
        base: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
      },
      boxShadow: {
        card: '0 10px 30px -12px rgba(0, 0, 0, 0.6)',
        soft: '0 4px 16px -4px rgba(0, 0, 0, 0.45)',
      },
      keyframes: {
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        fadeInUp: 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
