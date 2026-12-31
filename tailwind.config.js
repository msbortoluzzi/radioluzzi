/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fundo: '#0f1214',
        painel: '#171b1e',
        linha: '#2a3034',
        texto: '#e9ebeb',
        suave: '#a3abae',
        marca: '#8ab8ff',
      },
      fontFamily: {
        sans: ['var(--fonte-interface)', 'system-ui', 'sans-serif'],
        serif: ['var(--fonte-titulo)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
