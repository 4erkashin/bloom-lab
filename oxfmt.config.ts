import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 80,
  sortImports: {
    groups: ["builtin", { newlinesBetween: false }, "external", "internal"],
  },
  sortPackageJson: { sortScripts: true },
});
