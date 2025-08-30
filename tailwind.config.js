/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./app/**/*.{js,ts,jsx,tsx}",
      "./components/**/*.{js,ts,jsx,tsx}",
    ],
  theme: {
    colors: {
      customGreen: "hsl(141, 53%, 40%)", // Reemplaza oklch con hsl

    },
      extend: {},
    },
    plugins: [],
  };
  