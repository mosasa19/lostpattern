/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#080605',
          soft: '#0F0C09',
        },
        charcoal: {
          DEFAULT: '#141009',
          light: '#1E1811',
          soft: '#2A2218',
        },
        gold: {
          DEFAULT: '#C6973F',
          light: '#E9CC8F',
          dark: '#9C7530',
        },
        cream: {
          DEFAULT: '#F6EFE2',
          soft: '#E7DCC7',
        },
        clay: {
          DEFAULT: '#93472A',
          light: '#C0714A',
        },
        stone: {
          DEFAULT: '#8A8073',
          light: '#C3BAAC',
        },
      },
      fontFamily: {
        display: ['"Fraunces"', 'Georgia', 'serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        'fluid-hero': ['clamp(2.7rem, 7.4vw, 5.6rem)', { lineHeight: '0.98', letterSpacing: '-0.02em' }],
        'fluid-h2': ['clamp(1.85rem, 4.2vw, 3.1rem)', { lineHeight: '1.05', letterSpacing: '-0.015em' }],
      },
      boxShadow: {
        card: '0 20px 50px -20px rgba(20, 15, 8, 0.35)',
        glow: '0 0 0 1px rgba(198, 151, 63, 0.28), 0 0 40px -10px rgba(198, 151, 63, 0.4)',
        'glow-lg': '0 0 0 1px rgba(198, 151, 63, 0.4), 0 0 70px -10px rgba(198, 151, 63, 0.55)',
        book: '0 50px 90px -35px rgba(0, 0, 0, 0.9), 0 0 70px -25px rgba(198, 151, 63, 0.45)',
      },
      backgroundImage: {
        'road-line': 'repeating-linear-gradient(90deg, currentColor 0 22px, transparent 22px 44px)',
        'grid-fine':
          'linear-gradient(to right, rgba(198, 151, 63, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(198, 151, 63, 0.07) 1px, transparent 1px)',
        'gold-sheen':
          'linear-gradient(110deg, #9C7530 0%, #E9CC8F 30%, #F6EFE2 45%, #E9CC8F 58%, #C6973F 78%, #9C7530 100%)',
      },
      keyframes: {
        floaty: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '50%': { transform: 'translate3d(0, -16px, 0)' },
        },
        drift: {
          '0%, 100%': { transform: 'translate3d(-4%, 0, 0) scale(1)' },
          '50%': { transform: 'translate3d(5%, -4%, 0) scale(1.12)' },
        },
        sheen: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' },
        },
        'pulse-ring': {
          '0%': { boxShadow: '0 0 0 0 rgba(198, 151, 63, 0.35)' },
          '70%': { boxShadow: '0 0 0 16px rgba(198, 151, 63, 0)' },
          '100%': { boxShadow: '0 0 0 0 rgba(198, 151, 63, 0)' },
        },
        scan: {
          '0%': { transform: 'translateY(-120%)' },
          '100%': { transform: 'translateY(120%)' },
        },
        'spin-slow': {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        floaty: 'floaty 7s ease-in-out infinite',
        drift: 'drift 20s ease-in-out infinite',
        sheen: 'sheen 7s linear infinite',
        'pulse-ring': 'pulse-ring 2.8s ease-out infinite',
        'spin-slow': 'spin-slow 48s linear infinite',
      },
    },
  },
  plugins: [],
}
