/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0B1426",
          800: "#111F3B",
          700: "#192D55",
        },
      },
    },
  },
  plugins: [],
};
