import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        sindoor: "#B03A2E",
        haldi: "#C9933C",
        saffron: "#E07A3B",
        indigo: {
          DEFAULT: "#2C3E6B",
          deep: "#1F2D4F",
        },
        peepal: "#5D7F4C",
        terracotta: "#A85438",
        parchment: {
          DEFAULT: "#F7F1E3",
          deep: "#EFE6D0",
        },
        ink: {
          DEFAULT: "#1C1917",
          2: "#403E3B",
          3: "#6B6864",
        },
        dust: "#A8A29E",
        line: {
          DEFAULT: "#D8CFB8",
          soft: "#E8DFC8",
        },
        charcoal: "#1C1615",
        clay: "#2A211D",
        brass: "#A07A2D",
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        deva: ['"Noto Serif Devanagari Variable"', '"Noto Serif Devanagari"', 'Fraunces', 'serif'],
        hand: ['Kalam', 'cursive'],
        mono: ['"Courier New"', 'ui-monospace', 'monospace'],
      },
      fontSize: {
        kicker: ['11px', { lineHeight: '1.4', letterSpacing: '0.15em' }],
      },
      letterSpacing: {
        kicker: '0.15em',
      },
      boxShadow: {
        passport: '0 1px 0 #00000010, 0 6px 14px #00000010',
      },
    },
  },
  plugins: [],
} satisfies Config;
