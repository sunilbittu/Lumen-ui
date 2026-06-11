import { defineConfig, type Options } from "tsup";

const shared: Options = {
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: false,
  treeshake: true,
  splitting: false,
  minify: false,
  // React is resolved from the consumer's node_modules (peer dependency), so
  // it is never bundled. Radix and other runtime deps stay external too.
  external: ["react", "react-dom"],
};

export default defineConfig([
  {
    ...shared,
    entry: { index: "src/index.ts" },
    // The "use client" directive is added to the bundled output by the
    // `scripts/add-use-client.mjs` post-build step (esbuild strips module-level
    // directives during bundling, so a banner here would not survive).
  },
  {
    ...shared,
    // The Tailwind preset is build-time config (consumed in Node), so it must
    // NOT carry a "use client" directive.
    entry: { "tailwind-preset": "src/tailwind-preset.ts" },
  },
]);
