import { defineConfig } from "eslint/config";
import js from "@eslint/js";
import tseslint from "typescript-eslint";

export default defineConfig([
  js.configs.recommended, // Recommended ESLint rules for JavaScript
  ...tseslint.configs.recommended, // Recommended rules for TypeScript from @typescript-eslint
  // You can add more configurations here, e.g., for specific style guides
  // ...tseslint.configs.strict, // Stricter TypeScript rules
  // ...tseslint.configs.stylistic, // Stylistic TypeScript rules

  {
    files: ["**/*.ts", "**/*.tsx"], // Apply these rules to TypeScript files
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        project: "./tsconfig.json", // Path to your tsconfig.json
        ecmaVersion: "latest",
        sourceType: "module",
      },
    },
    rules: {
      // Add or override specific rules here
      "no-unused-vars": "warn",
      "@typescript-eslint/no-unused-vars": "warn", // TypeScript specific unused variable rule
    },
  },
  {
    ignores: ["node_modules/", "dist/", "build"], // Ignore files and directories
  },
]);