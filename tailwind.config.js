/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fdfbf4',
          100: '#f8f4e2',
          200: '#efe4be',
          300: '#e5d095',
          400: '#d7b864',
          500: '#c6a85c', // Signature Card Gold
          600: '#b28e46',
          700: '#926f34',
          800: '#75572e',
          900: '#614829',
          light: '#dfc27d',
          DEFAULT: '#c6a85c',
          dark: '#9b7c38',
        },
        dark: {
          950: '#07080a', // Ultra deep black
          900: '#0e1014', // Page dark bg
          850: '#14171d', // Card dark bg
          800: '#1b2028', // Card header/borders
          700: '#262d39',
          600: '#3c4657',
        }
      },
      fontFamily: {
        cairo: ['Cairo', 'Tajawal', 'sans-serif'],
      },
      boxShadow: {
        'gold-glow': '0 0 25px -5px rgba(198, 168, 92, 0.3)',
        'gold-glow-lg': '0 0 40px -5px rgba(198, 168, 92, 0.45)',
      }
    },
  },
  plugins: [],
}
