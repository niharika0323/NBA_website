/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F1E36',
          light: '#162A4A',
          dark: '#0A1526',
        },
        brass: {
          DEFAULT: '#B08D57',
          light: '#C8A978',
          dark: '#8F7041',
        },
        ivory: '#F8F7F4',
        slatecharcoal: '#1E293B',
      },
      fontFamily: {
        serif: ['var(--font-serif)', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', '"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
