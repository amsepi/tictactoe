/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0b1020",
        card: "rgba(255,255,255,0.08)",
        accent: "#7c5cff",
        accent2: "#00d1ff",
        x: "#ff6b6b",
        o: "#4cd964"
      },
      boxShadow: {
        glow: "0 0 30px rgba(124,92,255,0.35)",
        inset: "inset 0 0 20px rgba(255,255,255,0.06)"
      },
      fontFamily: {
        inter: ['Inter', 'system-ui', 'Segoe UI', 'Roboto', 'Arial', 'sans-serif']
      }
    },
  },
  plugins: [],
};
