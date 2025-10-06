/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        beige: {
          50: '#F5F1EB',
          100: '#E8DCC8',
          200: '#DCC7A5',
          300: '#D4C5B0',
          400: '#C2B59B',
          500: '#B0A086',
          600: '#9E8B72',
          700: '#7D6E5A',
          800: '#5C5143',
          900: '#3B342B',
        },
      },
    },
  },
  plugins: [],
}