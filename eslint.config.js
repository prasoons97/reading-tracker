import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

// Covers backend, packages and e2e. The frontend has its own config with React rules.
export default defineConfig([
  globalIgnores([
    "frontend",
    "**/dist",
    "**/coverage",
    "playwright-report",
    "test-results",
    ".history",
  ]),
  {
    files: ["**/*.{js,ts}"],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: { globals: globals.node },
  },
]);
