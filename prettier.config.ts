import type { PrettierConfig } from "@ianvs/prettier-plugin-sort-imports";

const blankLine = "";

const config: PrettierConfig = {
  plugins: ["@ianvs/prettier-plugin-sort-imports"],
  importOrder: [
    "<BUILTIN_MODULES>",
    "<THIRD_PARTY_MODULES>",
    blankLine,
    "^@/",
    blankLine,
    "^[.]",
  ],
};

export default config;
