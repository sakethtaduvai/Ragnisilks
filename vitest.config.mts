import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url));

export default defineConfig({
  resolve: {
    alias: [
      { find: "@ragni/shared", replacement: here("./packages/shared/src/index.ts") },
      { find: /^@\//, replacement: here("./apps/web/src/") },
      // "server-only" throws outside a React Server Component; tests run server code directly.
      { find: "server-only", replacement: here("./tests/stubs/server-only.ts") },
    ],
  },
  test: {
    include: ["tests/**/*.test.ts"],
    environment: "node",
  },
});
