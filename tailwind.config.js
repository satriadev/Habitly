/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#4CAF7D',
        'primary-dark': '#28704E',
        bg: '#F7FAF8',
        surface: '#FFFFFF',
        ink: '#17231C',
        muted: '#66736B',
        success: '#36A269',
        warning: '#E8A23A',
        danger: '#D95C5C',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}