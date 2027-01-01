import type { Config } from "tailwindcss"

const color = (name: string) => `hsl(var(--${name}) / <alpha-value>)`

export default {
  darkMode: "class",
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    container: { center: true, padding: "2rem", screens: { "2xl": "1400px" } },
    extend: {
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      borderRadius: { lg: "1rem", md: "0.875rem", sm: "0.75rem" },
      colors: {
        background: color("background"),
        foreground: color("foreground"),
        border: color("border"),
        card: color("card"),
        primary: { DEFAULT: color("primary"), foreground: color("primary-foreground") },
        muted: { DEFAULT: color("muted"), foreground: color("muted-foreground") },
        accent: { DEFAULT: color("accent"), foreground: color("accent-foreground") },
      },
    },
  },
} satisfies Config
