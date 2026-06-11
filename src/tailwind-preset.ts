import type { Config } from "tailwindcss";
import animate from "tailwindcss-animate";

/**
 * Lumen UI Tailwind preset.
 *
 * Consumers who use Tailwind in their own project can extend this preset so
 * their utility classes share the same design tokens as Lumen UI:
 *
 * ```ts
 * // tailwind.config.ts
 * import lumenPreset from "lumen-ui/tailwind-preset";
 *
 * export default {
 *   presets: [lumenPreset],
 *   content: ["./src/**\/*.{ts,tsx}"],
 * };
 * ```
 *
 * Projects that do NOT use Tailwind can simply import the prebuilt stylesheet
 * (`import "lumen-ui/styles.css"`) and ignore this preset entirely.
 */
const preset = {
  darkMode: ["class"],
  content: [],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--lumen-border))",
        input: "hsl(var(--lumen-input))",
        ring: "hsl(var(--lumen-ring))",
        background: "hsl(var(--lumen-background))",
        foreground: "hsl(var(--lumen-foreground))",
        primary: {
          DEFAULT: "hsl(var(--lumen-primary))",
          foreground: "hsl(var(--lumen-primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--lumen-secondary))",
          foreground: "hsl(var(--lumen-secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--lumen-destructive))",
          foreground: "hsl(var(--lumen-destructive-foreground))",
        },
        success: {
          DEFAULT: "hsl(var(--lumen-success))",
          foreground: "hsl(var(--lumen-success-foreground))",
        },
        warning: {
          DEFAULT: "hsl(var(--lumen-warning))",
          foreground: "hsl(var(--lumen-warning-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--lumen-muted))",
          foreground: "hsl(var(--lumen-muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--lumen-accent))",
          foreground: "hsl(var(--lumen-accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--lumen-popover))",
          foreground: "hsl(var(--lumen-popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--lumen-card))",
          foreground: "hsl(var(--lumen-card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--lumen-radius)",
        md: "calc(var(--lumen-radius) - 2px)",
        sm: "calc(var(--lumen-radius) - 4px)",
      },
      fontFamily: {
        sans: [
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [animate],
} satisfies Omit<Config, "content"> & { content: Config["content"] };

export default preset;
