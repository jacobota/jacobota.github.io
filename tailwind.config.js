/** @type {import('tailwindcss').Config} */
const color = (name) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Figtree", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Bricolage Grotesque", "Figtree", "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        photo: "0 18px 34px -20px rgb(var(--shadow) / 0.7)",
        viewer: "0 30px 60px -30px rgb(var(--shadow) / 0.8)",
        highlight: "inset 0 1px 0 rgb(var(--shine) / 0.7), 0 12px 20px -14px rgb(var(--teal-shade) / 0.9)",
        progress: "0 2px 8px rgb(var(--teal-shade) / 0.45)",
      },
      colors: {
        ground: color("ground"),
        paper: color("paper"),
        ink: color("ink"),
        muted: color("muted"),
        line: color("line"),
        teal: { DEFAULT: color("teal"), soft: color("teal-soft") },
      },
    },
  },
  plugins: [],
};
