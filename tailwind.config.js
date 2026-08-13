/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: '#1B1611',
          light: '#241D16',
          soft: '#332A20',
        },
        gold: {
          DEFAULT: '#C6973F',
          light: '#E0BD79',
          dark: '#9C7530',
        },
        cream: {
          DEFAULT: '#F6EFE2',
          soft: '#EFE5D2',
        },
        clay: {
          DEFAULT: '#93472A',
          light: '#B6633D',
        },
        stone: {
          DEFAULT: '#8A8073',
          light: '#B4AB9C',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'road-line': 'repeating-linear-gradient(90deg, currentColor 0 22px, transparent 22px 44px)',
      },
      boxShadow: {
        card: '0 20px 50px -20px rgba(20, 15, 8, 0.35)',
      },
    },
  },
  plugins: [],
}
