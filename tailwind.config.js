export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  darkMode: "class",   // 🔥 Enables dark mode
  theme: {
    extend: {
      colors: {
        primary: "#2E7D32",
        primaryLight: "#4CAF50",
        accent: "#A5D6A7",
        background: "#F4F7F2",
        darkGreen: "#1B5E20",
        danger: "#E53935",
      },
      boxShadow: {
        card: "0 10px 25px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};