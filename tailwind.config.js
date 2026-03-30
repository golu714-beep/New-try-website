/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#080809",
        foreground: "#FDFDFD",
        primary: "#A78BFA",
        secondary: "#06B6D4",
        accent: "#C4B5FD",
      },
      borderRadius: {
        "3xl": "1.5rem",
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "pulse-slow": "pulse-slow 4s ease-in-out infinite",
        reveal: "reveal 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        scanline: "scanline 8s linear infinite",
      },
      fontFamily: {
        "plus-jakarta": ["Plus Jakarta Sans", "sans-serif"],
        syne: ["Syne", "sans-serif"],
        "space-grotesk": ["Space Grotesk", "sans-serif"],
        "geist-sans": ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
