import type { Config } from "tailwindcss";
import preset from "./src/tailwind-preset";

/**
 * This config is used ONLY to compile Lumen UI's own prebuilt stylesheet
 * (`dist/styles.css`). It scans the library source so every utility class used
 * by a component is included in the shipped CSS.
 */
export default {
  presets: [preset],
  content: ["./src/**/*.{ts,tsx}"],
} satisfies Config;
