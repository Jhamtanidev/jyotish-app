module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#FF6B00",
        secondary: "#FFB347",
        dark: "#1A0A00",
        surface: "#FFF8F0",
        muted: "#8B7355",
        success: "#2D7A3A",
        danger: "#C0392B",
      },
    },
  },
  plugins: [],
};
