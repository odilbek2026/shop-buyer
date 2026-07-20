/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1F3B2C",
          light: "#2E5240",
          50: "#EAF0EC",
        },
        sage: {
          DEFAULT: "#7C9A78",
          light: "#A8C2A2",
          dark: "#5C7A58",
        },
        blush: {
          DEFAULT: "#F3D9DF",
          dark: "#E8BFC8",
        },
        rose: {
          DEFAULT: "#C77B92",
          dark: "#A85C74",
        },
        cream: {
          DEFAULT: "#FBF6EF",
          dark: "#F3ECE0",
        },
        gold: {
          DEFAULT: "#C9A15A",
          light: "#DFC189",
        },
        ink: "#221F1A",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Manrope", "sans-serif"],
      },
      borderRadius: {
        blob: "42% 58% 65% 35% / 45% 40% 60% 55%",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(31, 59, 44, 0.25)",
        card: "0 4px 20px -4px rgba(31, 59, 44, 0.12)",
      },
      backgroundImage: {
        "leaf-pattern": "radial-gradient(circle at 20% 20%, rgba(124,154,120,0.15), transparent 40%), radial-gradient(circle at 80% 0%, rgba(199,123,146,0.12), transparent 45%)",
      },
    },
  },
  plugins: [],
};
