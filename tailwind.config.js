/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        fundo: '#090b0d',
        painel: '#101418',
        campo: '#161a1e',
        linha: '#24292e',
        texto: '#ecebe8',
        suave: '#a0a5aa',
        marca: '#a9c9f5',
      },
      fontFamily: {
        sans: ['var(--fonte-interface)', 'system-ui', 'sans-serif'],
        serif: ['var(--fonte-titulo)', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
