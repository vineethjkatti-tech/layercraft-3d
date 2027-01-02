/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        lavender: '#d8ddef',
        'lavender-grey': '#a0a4b8',
        'air-force-blue': '#7293a0',
        'ocean-mist': '#45b69c',
        'mint-leaf': '#21d19f',
      },
      fontFamily: {
        sans: ['"Space Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        tighter: '-0.03em',
        micro: '0.18em',
      },
    },
  },
  plugins: [],
};
