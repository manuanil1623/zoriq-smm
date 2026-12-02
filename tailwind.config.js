/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#090506",
        navy: "#11080A",
        charcoal: "#1A0D10",
        electric: "#FF3B30",
        cyan: "#FF8A3D",
        violet: "#C81E4A",
        purple: "#8F1133",
        softwhite: "#FAF7F6",
        icewhite: "#140A0D",
        lightgrey: "#C8B9B6",
        ink: "#FAF7F6",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ['"Inter"', "sans-serif"],
        mono: ['"Space Mono"', "monospace"],
      },
      boxShadow: {
        glass: "0 20px 60px -15px rgba(0, 0, 0, 0.75), inset 0 1px 0 0 rgba(255, 255, 255, 0.12)",
        "glass-light": "0 20px 50px -15px rgba(0, 0, 0, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.1)",
        "glow-blue": "0 0 42px -8px rgba(255, 59, 48, 0.55)",
        "glow-violet": "0 0 48px -10px rgba(255, 138, 61, 0.5)",
      },
      backgroundImage: {
        "gradient-zoriq": "linear-gradient(135deg, #FF8A3D 0%, #FF3B30 50%, #C81E4A 100%)",
        "gradient-cyan-blue": "linear-gradient(135deg, #FF8A3D 0%, #FF3B30 100%)",
      },
    },
  },
  plugins: [],
};
