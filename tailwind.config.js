/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        mint: {
          primary: '#BDEBE5',
          secondary: '#DDF5EF',
          soft: '#EEF9F6',
        },
        teal: {
          brand: '#19B5A9',
          dark: '#078F86',
          light: '#E6F8F6',
        },
        peach: {
          soft: '#FFE0D3',
          light: '#FFF0E9',
          coral: '#F58A71',
        },
        navy: {
          dark: '#203247',
          muted: '#334155',
        },
        slate: {
          secondary: '#64748B',
        },
        borderSoft: '#E5EEEC',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 10px 30px -10px rgba(32, 50, 71, 0.08)',
        glass: '0 12px 32px -8px rgba(25, 181, 169, 0.14)',
        glow: '0 8px 24px -4px rgba(25, 181, 169, 0.35)',
        peachGlow: '0 8px 24px -4px rgba(245, 138, 113, 0.35)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
    },
  },
  plugins: [],
};
