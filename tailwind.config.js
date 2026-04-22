/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#3B82F6',
        secondary: '#D1D5DB',
        accent: '#F97316',
        background: '#FFFFFF',
        foreground: '#374151',
        muted: {
          DEFAULT: '#F0F2F5',
          foreground: '#6B7280',
        },
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}