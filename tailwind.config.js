/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#F7F9F7',
        ink: {
          950: '#0B0E11',
          900: '#12161A',
          800: '#232930',
          700: '#3B434E',
          600: '#5A6575',
          500: '#7E8B9D',
          200: '#D9DFE7',
          100: '#EBEFF4',
        },
        warm: {
          50: '#FDFCF9',
          100: '#F7F9F7',
          200: '#F1ECE0',
          300: '#D6E0D9',
          400: '#D4C8B2',
        },
        crimson: {
          500: '#CF102D',
          600: '#B50B25',
        },
        lime: {
          300: '#B3FC6A',
          400: '#9CEE48',
        },
        nursing: {
          50: '#F0FDFA',
          100: '#CCFBF1',
          500: '#14B8A6',
          600: '#0D9488',
          700: '#0F766E',
          900: '#134E4A',
        },
        pharmacy: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          500: '#22C55E',
          600: '#16A34A',
          700: '#15803D',
          900: '#14532D',
        },
        allied: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
          900: '#1E3A8A',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        urbanist: ['Plus Jakarta Sans', 'Urbanist', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'educaare': '0 4px 20px -2px rgba(18, 22, 26, 0.06), 0 2px 6px -1px rgba(18, 22, 26, 0.04)',
        'educaare-hover': '0 20px 35px -5px rgba(18, 22, 26, 0.1), 0 10px 15px -3px rgba(18, 22, 26, 0.05)',
      }
    },
  },
  plugins: [],
}
