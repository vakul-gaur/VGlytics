/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#0A0D16',
        raised: '#10141F',
        raised2: '#151B2B',
        violet: '#7C5CFC',
        violetDim: '#6b4ce8',
        teal: '#22D3B0',
        amber: '#F2A63C',
        ink: '#EEF0F7',
        muted: '#8890A8',
        faint: '#545A70',
        line: '#202536',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        sans: ['"IBM Plex Sans"', 'sans-serif'],
      },
      borderRadius: {
        card: '10px',
      },
    },
  },
  plugins: [],
}
