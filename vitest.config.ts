import { defineConfig } from "vitest/config";
import { fileURLToPath } from "node:url";
const r = (p: string) => fileURLToPath(new URL(p, import.meta.url));
export default defineConfig({
  resolve: {
    alias: {
      "@plumb/core": r("./packages/core/src/index.ts"),
      "@plumb/tokens": r("./packages/tokens/src/index.ts"),
      "@plumb/providers": r("./packages/providers/src/index.ts"),
      "@plumb/lint": r("./packages/lint/src/index.ts"),
      "@plumb/interview": r("./packages/interview/src/index.ts"),
    },
  },
  test: {
    include: ["packages/*/test/**/*.test.ts", "apps/*/test/**/*.test.ts"],
    // @material/material-color-utilities@0.4.0 ships extensionless ESM imports that plain Node cannot resolve.
    server: { deps: { inline: ["@material/material-color-utilities"] } },
  },
});
