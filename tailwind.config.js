/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        gold: {
          primary: '#D4AF37',
          bright: '#F1C75B',
          dark: '#A88724',
          soft: '#F7E8B0',
          pale: '#FBF6E8',
          'dark-tint': '#302817',
        },
        noir: {
          deep: '#0B0B0D',
          primary: '#141414',
          charcoal: '#202020',
          secondary: '#292929',
          surface: '#303030',
        },
        ivory: {
          pure: '#FFFFFF',
          soft: '#FAFAFA',
          gray: '#F3F3F3',
          border: '#E5E5E5',
          muted: '#666666',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['Fira Code', 'JetBrains Mono', 'monospace'],
      },
    },
  },
  plugins: [],
}
