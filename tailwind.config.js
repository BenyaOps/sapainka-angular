/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        'chasqui': {
          red: '#D40000',
          'red-dark': '#A00000',
          'red-light': '#FF2222',
          black: '#0A0A0A',
          'gray-dark': '#1A1A1A',
          'gray-mid': '#2D2D2D',
          'gray-light': '#F5F5F5',
          gold: '#F5A623',
          'gold-light': '#FFD166',
        }
      },
      fontFamily: {
        'display': ['Bebas Neue', 'Impact', 'Arial Black', 'sans-serif'],
        'body': ['Barlow', 'system-ui', 'sans-serif'],
        'accent': ['Oswald', 'Impact', 'sans-serif'],
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.5s ease-out forwards',
        'slide-right': 'slideRight 0.8s ease-out forwards',
        'progress-fill': 'progressFill 1.5s ease-out forwards',
        'pulse-red': 'pulseRed 2s infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(-30px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        progressFill: {
          '0%': { width: '0%' },
          '100%': { width: 'var(--progress-width)' },
        },
        pulseRed: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(212,0,0,0.4)' },
          '50%': { boxShadow: '0 0 0 12px rgba(212,0,0,0)' },
        },
      },
    },
  },
  plugins: [],
}
