/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          bg: '#070709',
          surface: '#0E0E12',
          elevated: '#14141A',
        },
        alabaster: {
          bg: '#F8F9FA',
          surface: '#FFFFFF',
          border: '#E2E8F0',
        },
        copper: {
          metallic: '#C86D3B',
          light: '#E3C39D',
          deep: '#9A3B12',
          hover: '#B55B2A',
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        copper: '0 0 30px rgba(200, 109, 59, 0.16)',
        executive: '0 10px 30px -10px rgba(15, 23, 42, 0.08)',
      },
    },
  },
  plugins: [],
};
