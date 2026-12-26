/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#0F172A',
          soft: '#162036',
          muted: '#1E293B',
        },
        paper: {
          DEFAULT: '#FAF8F5',
          pure: '#FFFFFF',
          warm: '#F3EFE8',
        },
        brass: {
          DEFAULT: '#C59B27',
          light: '#E0BA52',
          dark: '#9A7616',
        },
      },
    },
  },
  plugins: [],
};
