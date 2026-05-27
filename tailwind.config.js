/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        box: {
          blue: '#032774',
          orange: '#E06820',
          black: '#0A0A0A',
          white: '#FFFFFF',
        }
      },
      fontFamily: {
        barlow: ['Barlow', 'sans-serif'],
        condensed: ['Barlow Condensed', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
