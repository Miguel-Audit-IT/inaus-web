/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          bg: '#071739',
          surface: '#0C214D',
          elevated: '#112B63',
          deep: '#051029',
        },
        paper: {
          bg: '#F8FAFC',
          surface: '#FFFFFF',
          border: '#CDD5DB',
        },
        sand: {
          light: '#E3C39D',
          bronze: '#A68868',
        },
        editorial: {
          secondary: '#4B6382',
          muted: '#A4B5C4',
        },
        // Alias semánticos sincronizados a la paleta Editorial Navy & Sand Copper
        obsidian: {
          bg: '#071739',
          surface: '#0C214D',
          elevated: '#112B63',
        },
        alabaster: {
          bg: '#F8FAFC',
          surface: '#FFFFFF',
          border: '#CDD5DB',
        },
        copper: {
          metallic: '#E3C39D',
          light: '#E3C39D',
          deep: '#071739',
          hover: '#A68868',
        },
      },
      fontFamily: {
        serif: ['Newsreader', 'Georgia', 'serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        copper: '0 10px 30px -12px rgba(7, 23, 57, 0.25)',
        executive: '0 8px 28px -12px rgba(7, 23, 57, 0.08)',
      },
    },
  },
  plugins: [],
};
