import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: [
    "oxc",
    "typescript",
    "unicorn",
    "react",
    "nextjs",
    "jsx-a11y",
    "import",
  ],
  options: { typeAware: true },
  categories: { correctness: "error" },
  rules: {
    curly: "error",
    "no-use-before-define": "error",
    "import/no-relative-parent-imports": "error",
    "import/consistent-type-specifier-style": "error",
    "typescript/no-non-null-assertion": "error",
    "typescript/no-base-to-string": "off",
    "react/rules-of-hooks": "error",
  },
  overrides: [
    {
      files: ["scripts/**"],
      rules: { "import/no-relative-parent-imports": "off" },
    },
  ],
});
