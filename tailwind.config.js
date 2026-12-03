/** @type {import("tailwindcss").Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif: [
          "var(--font-display)",
          "Cormorant Garamond",
          "Georgia",
          "Times New Roman",
          "serif",
        ],
      },
      colors: {
        // Luxury palette: the existing `blue-*` utilities resolve to deep navy
        // so every CTA, link and badge inherits the brand without per-file edits.
        blue: {
          50: "#f3f5f9",
          100: "#e4e9f1",
          200: "#c6d0e0",
          300: "#9aabc6",
          400: "#c9a96a",
          500: "#2c4470",
          600: "#14274a",
          700: "#0f1f3d",
          800: "#0b1830",
          900: "#081226",
          950: "#050b18",
        },
        gold: {
          50: "#fbf8f1",
          100: "#f5eedd",
          200: "#ead9b4",
          300: "#dcc38a",
          400: "#c9a96a",
          500: "#b38d4a",
          600: "#8f6f37",
          700: "#6e552c",
        },
        ink: "#0b1830",
        ivory: "#faf8f4",
      },
      letterSpacing: {
        luxe: "0.18em",
      },
    },
  },
  plugins: [],
};
