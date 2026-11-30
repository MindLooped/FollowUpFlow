/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'Georgia', 'serif'],
      },
      colors: {
        ink: '#24302a',
        muted: '#6e756c',
        paper: '#f4f0e8',
        sand: { 50: '#fbf8f2', 100: '#f5efe4', 200: '#e7ddca', 300: '#d6c8ae' },
        line: '#ded7ca',
        forest: { 50: '#edf4ef', 100: '#dbe9de', 200: '#bcd5c2', 500: '#3f7d64', 600: '#2f624e', 700: '#244a3c', 800: '#1c3a30' },
        rust: { 50: '#fdf1eb', 100: '#f8ddd0', 200: '#efbaa1', 500: '#c66848', 600: '#a94f35', 700: '#833c29' },
      },
      boxShadow: {
        card: '0 1px 0 rgba(36, 48, 42, 0.04), 0 10px 30px rgba(36, 48, 42, 0.05)',
        pop: '0 24px 60px rgba(36, 48, 42, 0.18)',
      },
    },
  },
  plugins: [],
}
