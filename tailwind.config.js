/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        midnight: "#070910",
        navy: "#0B1020",
        charcoal: "#151A29",
        electric: "#3978FF",
        cyan: "#45D9FF",
        violet: "#8055FF",
        purple: "#542DCC",
        softwhite: "#F7F9FF",
        icewhite: "#EEF3FC",
        lightgrey: "#DCE4F1",
        ink: "#111827",
      },
      fontFamily: {
        display: ['"Space Grotesk"', "sans-serif"],
        sans: ['"Inter"', "sans-serif"],
        mono: ['"Space Mono"', "monospace"],
      },
      boxShadow: {
        glass: "0 20px 60px -15px rgba(7, 9, 16, 0.55), inset 0 1px 0 0 rgba(255, 255, 255, 0.16)",
        "glass-light": "0 20px 50px -15px rgba(17, 24, 39, 0.08), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)",
        "glow-blue": "0 0 40px -8px rgba(57, 120, 255, 0.55)",
        "glow-violet": "0 0 45px -10px rgba(128, 85, 255, 0.5)",
      },
      backgroundImage: {
        "gradient-zoriq": "linear-gradient(135deg, #3978FF 0%, #8055FF 100%)",
        "gradient-cyan-blue": "linear-gradient(135deg, #45D9FF 0%, #3978FF 100%)",
      },
    },
  },
  plugins: [],
};
