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
    "sort-imports": [
      "error",
      { ignoreDeclarationSort: true, ignoreCase: true },
    ],
    "import/no-relative-parent-imports": "error",
    "import/consistent-type-specifier-style": "error",
    "typescript/no-floating-promises": [
      "error",
      {
        allowForKnownSafeCalls: [
          { from: "package", package: "node:test", name: "test" },
        ],
      },
    ],
    "typescript/no-non-null-assertion": "error",
    "typescript/no-base-to-string": "off",
    "react/rules-of-hooks": "error",
  },
});
