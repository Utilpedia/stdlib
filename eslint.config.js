import eslint from "@eslint/js";
import tseslint from "typescript-eslint";

/**
 * Custom rule to enforce environment isolation:
 * - core/** cannot import from node:* or use DOM globals
 * - browser/** cannot import from node:*
 * - node/** cannot import DOM globals
 * - No cross-environment imports (browser cannot import from node)
 */

export default tseslint.config(
  eslint.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  },
  {
    // Core environment rules - no Node.js or DOM APIs allowed
    files: ["packages/*/src/core/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["node:*", "fs", "path", "crypto", "os", "child_process"],
              message:
                "Node.js built-ins are not allowed in /core. Use /node entrypoint instead.",
            },
            {
              group: ["*/node", "*/node/*"],
              message:
                "Cannot import from /node entrypoint in /core. Core must be environment-agnostic.",
            },
            {
              group: ["*/browser", "*/browser/*"],
              message:
                "Cannot import from /browser entrypoint in /core. Core must be environment-agnostic.",
            },
          ],
        },
      ],
      "no-restricted-globals": [
        "error",
        {
          name: "window",
          message: "DOM globals are not allowed in /core.",
        },
        {
          name: "document",
          message: "DOM globals are not allowed in /core.",
        },
        {
          name: "navigator",
          message: "DOM globals are not allowed in /core.",
        },
        {
          name: "localStorage",
          message: "DOM globals are not allowed in /core.",
        },
        {
          name: "sessionStorage",
          message: "DOM globals are not allowed in /core.",
        },
        {
          name: "process",
          message: "Node.js globals are not allowed in /core.",
        },
        {
          name: "__dirname",
          message: "Node.js globals are not allowed in /core.",
        },
        {
          name: "__filename",
          message: "Node.js globals are not allowed in /core.",
        },
      ],
    },
  },
  {
    // Browser environment rules - no Node.js APIs allowed
    files: ["packages/*/src/browser/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["node:*", "fs", "path", "crypto", "os", "child_process"],
              message:
                "Node.js built-ins are not allowed in /browser. Use /node entrypoint instead.",
            },
            {
              group: ["*/node", "*/node/*"],
              message: "Cannot import from /node entrypoint in /browser code.",
            },
          ],
        },
      ],
      "no-restricted-globals": [
        "error",
        {
          name: "process",
          message: "Node.js globals are not allowed in /browser.",
        },
        {
          name: "__dirname",
          message: "Node.js globals are not allowed in /browser.",
        },
        {
          name: "__filename",
          message: "Node.js globals are not allowed in /browser.",
        },
      ],
    },
  },
  {
    // Node environment rules - no DOM APIs allowed
    files: ["packages/*/src/node/**/*.ts"],
    rules: {
      "no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["*/browser", "*/browser/*"],
              message: "Cannot import from /browser entrypoint in /node code.",
            },
          ],
        },
      ],
      "no-restricted-globals": [
        "error",
        {
          name: "window",
          message: "DOM globals are not allowed in /node.",
        },
        {
          name: "document",
          message: "DOM globals are not allowed in /node.",
        },
        {
          name: "navigator",
          message: "DOM globals are not allowed in /node.",
        },
        {
          name: "localStorage",
          message: "DOM globals are not allowed in /node.",
        },
        {
          name: "sessionStorage",
          message: "DOM globals are not allowed in /node.",
        },
      ],
    },
  },
  {
    // Ignore dist folders and config files
    ignores: ["**/dist/**", "*.config.js", "*.config.ts"],
  }
);
