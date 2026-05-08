/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F4EFE7',
        surface: '#FFFFFF',
        primary: '#111111',
        secondary: '#6F6A63',
        accent: '#8B1E2D',
        luxury: '#B08D57',
        deep: '#151515',
        border: '#E6DED2'
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
      letterSpacing: {
        'extra-widest': '0.5em',
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
      },
      perspective: {
        '1000': '1000px',
        '2000': '2000px',
      }
    },
  },
  plugins: [],
}
