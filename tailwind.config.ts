import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zoo: {
          bg: "#0a0f0a",
          "bg-light": "#111a11",
          panel: "#0d150d",
          border: "#1a2a1a",
          "border-light": "#2a3a2a",
          text: "#c8d8c0",
          secondary: "#8a9a80",
          muted: "#556650",
          accent: "#5a8a5a",
          "accent-hover": "#6aaa6a",
          danger: "#aa3333",
          "danger-glow": "#ff4444",
          warning: "#aa8833",
          safe: "#33aa55",
        },
        laundry: {
          bg: "#080a10",
          "bg-light": "#0e1320",
          panel: "#0c1018",
          border: "#1a2035",
          "border-light": "#283050",
          text: "#c0d0e8",
          secondary: "#7888a8",
          muted: "#4a5570",
          accent: "#38bdf8",         /* sky-400 */
          "accent-hover": "#7dd3fc",
          neon: "#38bdf8",
          danger: "#e03040",
          "danger-glow": "#ff4455",
          warning: "#d4a030",
          safe: "#40c070",
        },
      },
      fontFamily: {
        narrative: [
          "Georgia",
          "Noto Serif TC",
          "PMingLiU",
          "serif",
        ],
        sans: [
          "-apple-system",
          "PingFang TC",
          "Microsoft JhengHei",
          "Noto Sans TC",
          "sans-serif",
        ],
      },
      animation: {
        "fog-drift": "fogDrift 20s ease-in-out infinite alternate",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "text-reveal": "textReveal 0.6s ease forwards",
        shake: "shake 0.5s ease-in-out",
        "shake-hard": "shake 0.8s ease-in-out",
        blob1: "blob1 25s ease-in-out infinite alternate",
        blob2: "blob2 30s ease-in-out infinite alternate",
        blob3: "blob3 28s ease-in-out infinite alternate",
        blob4: "blob4 22s ease-in-out infinite alternate",
      },
      keyframes: {
        blob1: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(60px, 40px) scale(1.1)" },
          "100%": { transform: "translate(-30px, 60px) scale(0.95)" },
        },
        blob2: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-50px, 30px) scale(1.15)" },
          "100%": { transform: "translate(40px, -20px) scale(1.05)" },
        },
        blob3: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(30px, -40px) scale(1.08)" },
          "100%": { transform: "translate(-40px, 20px) scale(0.97)" },
        },
        blob4: {
          "0%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(-20px, -30px) scale(1.12)" },
          "100%": { transform: "translate(50px, 10px) scale(1)" },
        },
        fogDrift: {
          "0%": { transform: "translateX(-5%) translateY(-3%) scale(1.1)" },
          "50%": { transform: "translateX(3%) translateY(2%) scale(1.05)" },
          "100%": {
            transform: "translateX(-2%) translateY(-1%) scale(1.15)",
          },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
        textReveal: {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shake: {
          "0%, 100%": { transform: "translate(0)" },
          "10%": { transform: "translate(-3px, 2px)" },
          "20%": { transform: "translate(3px, -1px)" },
          "30%": { transform: "translate(-2px, 3px)" },
          "40%": { transform: "translate(2px, -2px)" },
          "50%": { transform: "translate(-3px, 1px)" },
          "60%": { transform: "translate(3px, 2px)" },
          "70%": { transform: "translate(-1px, -3px)" },
          "80%": { transform: "translate(2px, 3px)" },
          "90%": { transform: "translate(-2px, -1px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
