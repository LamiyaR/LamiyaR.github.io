/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: {
          900: "#0b1a3a",
          800: "#0e254f",
          700: "#16284f",
          600: "#1f3a6e",
        },
        paper: "#f7f7f2",
        ink: "#0a0e1a",
        burgundy: {
          DEFAULT: "#7a1f2b",
          dark: "#5c1721",
          light: "#9d2a39",
        },
        cream: "#ede7d3",
        blush: "#b9526a",
      },
      fontFamily: {
        serif: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        editorial: '0.18em',
      },
    },
  },
  plugins: [],
}
