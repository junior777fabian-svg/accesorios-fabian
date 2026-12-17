/** @type {import('tailwindcss').Config} */
// Nota: "ink" es el fondo (marfil) y "pearl" el color de texto (carbón cálido).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#FBF9F5',
        panel: '#F2EDE4',
        panel2: '#E9E2D6',
        pearl: { DEFAULT: '#26221F', dim: '#4F4841', deep: '#8A6B3F' },
        mute: '#6B645B',
        wa: { DEFAULT: '#1F9D55', dark: '#188046' },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
