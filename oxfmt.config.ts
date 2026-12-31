import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 80,
  sortPackageJson: { sortScripts: true },
  sortImports: {
    groups: ["builtin", { newlinesBetween: false }, "external", "internal"],
  },
});
