/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#f2f8f4',
          100: '#e0efe5',
          200: '#c2dfcc',
          300: '#95c7a8',
          400: '#63a97f',
          500: '#3f8c60',
          600: '#2d704b',
          700: '#255a3e',
          800: '#1f4833',
          900: '#1a3b2b',
          950: '#0d2118',
        },
        emerald2: {
          50: '#ecfdf6',
          100: '#d1fae7',
          200: '#a7f3d3',
          300: '#6ee7ba',
          400: '#34d39c',
          500: '#10b981',
          600: '#059667',
          700: '#047a53',
          800: '#065f43',
          900: '#064e3a',
          950: '#022c1f',
        },
        sand: {
          50: '#faf8f4',
          100: '#f4f0e8',
          200: '#e8e0d1',
          300: '#d9cbb2',
          400: '#c4b08c',
          500: '#ab936a',
          600: '#8f7752',
          700: '#6f5c41',
          800: '#4e4030',
          900: '#322a20',
          950: '#1d1812',
        },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Jost"', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 2px 16px rgba(26, 59, 43, 0.08)',
        card: '0 4px 24px rgba(26, 59, 43, 0.1)',
        lifted: '0 16px 40px rgba(26, 59, 43, 0.16)',
      },
      borderRadius: {
        '2.5xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      maxWidth: {
        '8xl': '88rem',
      },
      backgroundImage: {
        'hero-overlay':
          'linear-gradient(to top, rgba(13, 33, 24, 0.85) 0%, rgba(13, 33, 24, 0.35) 45%, rgba(13, 33, 24, 0.15) 100%)',
      },
    },
  },
  plugins: [],
};
