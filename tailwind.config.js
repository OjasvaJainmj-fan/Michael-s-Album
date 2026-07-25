/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        primary: "#D4AF37",     // Gold
        secondary: "#8B0000",   // Dark Crimson
        dark: "#0A0A0A",        // Background
        card: "#171717",        // Cards
        light: "#F5F5F5",
      },

      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Raleway", "sans-serif"],
      },

      backgroundImage: {
        hero: "url('/images/mj-bg.jpg')",
      },

      boxShadow: {
        gold: "0 0 20px rgba(212,175,55,0.35)",
      },

      borderRadius: {
        xl2: "1.5rem",
      },

      animation: {
        float: "float 5s ease-in-out infinite",
        fade: "fade 1s ease-in-out",
      },

      keyframes: {
        float: {
          "0%,100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-12px)",
          },
        },

        fade: {
          from: {
            opacity: "0",
          },
          to: {
            opacity: "1",
          },
        },
      },
    },
  },

  plugins: [],
};