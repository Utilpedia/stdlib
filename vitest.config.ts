import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    // Global test configuration
    globals: false,
    include: ["packages/*/test/**/*.test.ts"],

    // Environment-specific test configurations
    environmentMatchGlobs: [
      // Browser tests use happy-dom
      ["packages/*/test/browser/**/*.test.ts", "happy-dom"],
      // Core and Node tests use Node environment
      ["packages/*/test/core/**/*.test.ts", "node"],
      ["packages/*/test/node/**/*.test.ts", "node"],
    ],

    // Coverage configuration
    coverage: {
      provider: "v8",
      include: ["packages/*/src/**/*.ts"],
      exclude: ["packages/*/src/**/index.ts", "packages/*/src/**/_error.ts"],
    },
  },
});
