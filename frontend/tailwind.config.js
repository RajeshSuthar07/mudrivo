/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        navy: { DEFAULT: '#173D72', dark: '#0F2A50', soft: '#E6ECF5' },
        mint: { DEFAULT: '#80F0C0', dark: '#3BBF8C', soft: '#E3FBF1' },
        surface: '#F5F7FA',
        ink: '#202B3C',
        night: { DEFAULT: '#0E1726', card: '#152238', line: '#25364F' },
      },
      fontFamily: {
        sans: ['system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'Noto Sans', 'Noto Sans Devanagari', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
