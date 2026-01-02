/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class", 
  content: [
    "./index.html",             
    "./src/**/*.{js,jsx,ts,tsx}", 
  ],
  theme: {
    extend: {
       keyframes: {
        scaleIn: {
          "0%": { transform: "scale(0.95)", opacity: "0" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },
      },
      animation: {
        scaleIn: "scaleIn 0.2s ease-out",
      },
    },
  },
  plugins: [],
};
