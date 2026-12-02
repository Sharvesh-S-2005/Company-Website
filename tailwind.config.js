/** @type {import('tailwindcss').Config} */
// The palette is exam stationery: stone desk, answer-sheet paper, flint-grey type, ballpoint ink, highlighter.
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        stone: '#E9EAE4',
        sheet: '#FBFBF8',
        flint: '#23272B',
        graphite: '#5E6369',
        rule: '#CFD2CB',
        ink: '#1D3FBF',
        spark: '#F5C518',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '72rem', prose: '34rem' },
    },
  },
  plugins: [],
}
