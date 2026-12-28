import { join } from "node:path";

export default {
  presets: ["next/babel"],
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
