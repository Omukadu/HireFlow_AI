/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      fontFamily: { sans: ["Inter", "ui-sans-serif", "system-ui"] },
      colors: {
        primary: "#2563eb",
        "primary-600": "#1d4ed8",
        navy: "#0f172a",
        slate50: "#f8fafc",
        slate100: "#f1f5f9",
        slate200: "#e2e8f0",
        slate500: "#64748b",
        success: "#16a34a",
        warning: "#d97706",
        danger: "#dc2626",
      },
      borderRadius: { xl: "0.75rem", "2xl": "1rem", "3xl": "1.5rem" },
      boxShadow: {
        micro: "0 1px 2px rgba(0,0,0,.05)",
        soft: "0 10px 15px -3px rgba(0,0,0,.08)",
        ambient: "0 20px 25px -5px rgba(0,0,0,.10)",
      },
    },
  },
  plugins: [],
};
