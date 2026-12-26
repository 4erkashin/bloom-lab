import { defineConfig } from "oxlint";

export default defineConfig({
  plugins: ["oxc", "typescript", "unicorn", "react", "nextjs", "jsx-a11y"],
  options: { typeAware: true },
  categories: { correctness: "error" },
  rules: {
    curly: "error",
    "no-use-before-define": "error",
    "typescript/no-non-null-assertion": "error",
    "react/rules-of-hooks": "error",
  },
});
