/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        spotloc: {
          pink: '#ff1678',
          magenta: '#e90074',
          purple: '#7119f5',
          bg: '#fff7fc',
          ink: '#111114',
          muted: '#5f6368',
          subtle: '#f6f7f9',
          blush: '#ffe6f2',
          lilac: '#f3ebff',
        },
        ig: {
          purple: '#833AB4',
          magenta: '#C13584',
          pink: '#E1306C',
          orange: '#F77737',
          yellow: '#FCAF45',
        },
      },
      fontFamily: {
        sans: ['"DM Sans"', '"Manrope"', '-apple-system', 'BlinkMacSystemFont', '"Segoe UI"', 'sans-serif'],
        display: ['"Manrope"', '"DM Sans"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 12px rgba(17, 17, 20, 0.04)',
        card: '0 10px 32px rgba(17, 17, 20, 0.06)',
        phone: '0 28px 70px rgba(17, 17, 20, 0.16), 0 8px 24px rgba(193, 53, 132, 0.08)',
        pink: '0 10px 28px rgba(225, 48, 108, 0.24)',
      },
    },
  },
  plugins: [],
};
