/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cpt-marrom': '#300500', // [cite: 103]
        'cpt-laranja': '#FF4900', // [cite: 105]
        'cpt-ouro': '#FF8C00',    // [cite: 107]
        'cpt-amarelo': '#F4AD2F', // [cite: 109]
        'cpt-verde': '#9EB408',   // [cite: 111]
      },
      fontFamily: {
        'manrope': ['Manrope', 'sans-serif'], // [cite: 114]
      }
    },
  },
  plugins: [],
}