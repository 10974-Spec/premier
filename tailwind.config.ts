import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        // Exact SAWISHA font system (Poppins + SAWISHA fallback stack).
        heading: ['Poppins', 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
        body: ['Poppins', 'Segoe UI', '-apple-system', 'BlinkMacSystemFont', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
      // SAWISHA exact type scale (styles.css): body 14, hero clamp max 50,
      // section clamp max 36, mod-card h3 16.5, price 40. Spacing is the
      // restored default Tailwind scale (halved remap reverted 2026-12-28).
      fontSize: {
        xs: ["12px", { lineHeight: "1.45" }],
        sm: ["14px", { lineHeight: "1.55" }],
        base: ["14px", { lineHeight: "1.5" }],
        lg: ["16.5px", { lineHeight: "1.55" }],
        xl: ["16.5px", { lineHeight: "1.4" }],
        "2xl": ["22px", { lineHeight: "1.3" }],
        "3xl": ["26px", { lineHeight: "1.2" }],
        "4xl": ["36px", { lineHeight: "1.15" }],
        "5xl": ["40px", { lineHeight: "1.1" }],
        "6xl": ["50px", { lineHeight: "1.1" }],
        "7xl": ["50px", { lineHeight: "1.1" }],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        forest: {
          DEFAULT: "hsl(var(--forest))",
          light: "hsl(var(--forest-light))",
          deep: "hsl(var(--forest-deep))",
        },
        olive: {
          DEFAULT: "hsl(var(--olive))",
          dark: "hsl(var(--olive-dark))",
          light: "hsl(var(--olive-light))",
        },
        tan: {
          DEFAULT: "hsl(var(--tan))",
          light: "hsl(var(--tan-light))",
        },
        clay: {
          DEFAULT: "hsl(var(--clay))",
          dark: "hsl(var(--clay-dark))",
        },
        cream: {
          DEFAULT: "hsl(var(--cream))",
          dark: "hsl(var(--cream-dark))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
    },
  },
  plugins: [animate],
} satisfies Config;
