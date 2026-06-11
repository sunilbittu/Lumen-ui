// Prepend the "use client" directive to the bundled component entry so the
// library works out of the box inside React Server Component frameworks
// (e.g. the Next.js App Router). We do this as a post-build step because
// esbuild strips module-level directives during bundling.
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const targets = ["dist/index.js", "dist/index.cjs"];
const DIRECTIVE = '"use client";';

for (const rel of targets) {
  const file = join(root, rel);
  const code = await readFile(file, "utf8");
  if (code.startsWith(DIRECTIVE)) continue;
  await writeFile(file, `${DIRECTIVE}\n${code}`, "utf8");
  console.log(`[add-use-client] prepended directive to ${rel}`);
}
