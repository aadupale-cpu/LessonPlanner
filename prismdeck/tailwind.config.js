export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        dawnPrism: {
          sky: {
            50: "#f0f9ff",
            100: "#e0f4ff",
            200: "#c0e8ff",
            300: "#a0d8ff",
            400: "#80c8ff",
            500: "#60b8ff",
            600: "#40a8ff",
            700: "#2098ff",
            800: "#1088ff",
            900: "#0078ff"
          },
          lavender: {
            50: "#f5f0ff",
            100: "#e5e0ff",
            200: "#d5c0ff",
            300: "#c5a0ff",
            400: "#b580ff",
            500: "#a560ff",
            600: "#8540ff",
            700: "#6520ff",
            800: "#4510ff",
            900: "#2500ff"
          },
          gold: {
            50: "#fffaf0",
            100: "#fff5e6",
            200: "#ffe0cc",
            300: "#ffd9b3",
            400: "#ffd299",
            500: "#ffcb7a",
            600: "#ffc55a",
            700: "#ffbf3a",
            800: "#ffb91a",
            900: "#ffb300"
          }
        }
      }
    }
  },
  plugins: [require("autoprefixer")]
}