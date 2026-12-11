/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        canvas: '#FAFAF8',
        surface: '#FFFFFF',
        subtle: '#F3F2EE',
        hairline: '#E6E4DD',
        ink: {
          DEFAULT: '#141413',
          muted: '#575652',
          soft: '#76746E',
        },
        accent: {
          DEFAULT: '#0F4C5C',
          dark: '#0B3B48',
          soft: '#EDF5F5',
          border: '#C9DFDF',
        },
      },
      boxShadow: {
        card: '0 1px 2px rgba(20, 20, 19, 0.04), 0 4px 16px rgba(20, 20, 19, 0.03)',
        featured: '0 2px 6px rgba(15, 76, 92, 0.07), 0 12px 28px rgba(15, 76, 92, 0.08)',
      },
    },
  },
  plugins: [],
};
