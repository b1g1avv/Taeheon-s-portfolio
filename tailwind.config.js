/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: {
          DEFAULT: '#FAF8F4',
          soft: '#F3EFE6',
          border: '#E4DDD0',
        },
        navy: {
          DEFAULT: '#142338',
          deep: '#0E1929',
          muted: '#243752',
        },
        charcoal: {
          DEFAULT: '#262A30',
          muted: '#5A606B',
        },
        olive: {
          DEFAULT: '#5A6650',
          soft: '#EEF1EB',
        },
        gold: {
          DEFAULT: '#9E824C',
          soft: '#F6F1E6',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Noto Serif KR"', 'Georgia', 'serif'],
        sans: ['"Inter"', '"Noto Sans KR"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
};