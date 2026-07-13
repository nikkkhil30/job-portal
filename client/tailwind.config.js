/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class', // enables manual dark mode toggle
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        outfit: ['"Outfit"', 'sans-serif'],
      },
    },
  },
  plugins: [], // no shadcn or animate
};
