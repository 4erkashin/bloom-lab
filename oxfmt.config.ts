import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 80,
  ignorePatterns: ["convex/_generated"],
  sortImports: {
    groups: ["builtin", { newlinesBetween: false }, "external", "internal"],
  },
});
