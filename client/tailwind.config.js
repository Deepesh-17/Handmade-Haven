/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pink: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#ec4899',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
        },
        lavender: '#e9d5ff',
        mint: '#d1fae5',
        cream: '#fdf4ff',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
      },
      boxShadow: {
        'pastel': '0 4px 24px 0 rgba(251, 207, 232, 0.4)',
        'pastel-lg': '0 8px 40px 0 rgba(251, 207, 232, 0.5)',
        'card': '0 2px 16px 0 rgba(107, 114, 128, 0.12)',
        'card-hover': '0 8px 32px 0 rgba(107, 114, 128, 0.2)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #fdf4ff 0%, #fce7f3 40%, #e9d5ff 100%)',
        'card-gradient': 'linear-gradient(135deg, #fff 0%, #fdf4ff 100%)',
      },
    },
  },
  plugins: [],
}
