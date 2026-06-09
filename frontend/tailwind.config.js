export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#0b1010",
        panel: "rgba(20, 27, 25, 0.74)",
        cyanline: "#34d399",
      },
      boxShadow: {
        glow: "0 0 42px rgba(52, 211, 153, 0.2)",
      },
    },
  },
  plugins: [],
};
