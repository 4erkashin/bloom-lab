import { join } from "node:path";

export default {
  parserOpts: { plugins: ["typescript", "jsx"] },
  plugins: [
    [
      "@stylexjs/babel-plugin",
      {
        propertyValidationMode: "throw",
        unstable_moduleResolution: { type: "commonJS" },
        aliases: { "@/*": join(import.meta.dirname, "*") },
      },
    ],
  ],
};
