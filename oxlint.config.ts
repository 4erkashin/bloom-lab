import { defineConfig } from "oxlint";

function putFirst(name: string) {
  return {
    customGroups: [{ elementNamePattern: `^${name}$`, groupName: "first" }],
    groups: ["first", "unknown"],
  };
}

/**
 * Perfectionist sorts only what no other tool sorts.
 * If one of its rules disagrees with another tool, turn off that rule here.
 * Imports, for example, belong to oxfmt and `sort-imports`.
 */
export default defineConfig({
  categories: { correctness: "error" },
  jsPlugins: ["eslint-plugin-perfectionist"],
  options: { typeAware: true },
  overrides: [
    {
      files: ["*.config.ts"],
      rules: { "perfectionist/sort-objects": "error" },
    },
    {
      files: ["oxlint.config.ts"],
      rules: {
        "perfectionist/sort-arrays": [
          "error",
          {
            useConfigurationIf: {
              matchesAstSelector:
                "Property[key.name='plugins'] > ArrayExpression",
            },
          },
        ],
      },
    },
  ],
  plugins: [
    "import",
    "jsx-a11y",
    "nextjs",
    "oxc",
    "react",
    "typescript",
    "unicorn",
  ],
  rules: {
    curly: "error",
    "import/consistent-type-specifier-style": "error",
    "import/no-relative-parent-imports": "error",
    "no-use-before-define": "error",
    "perfectionist/sort-interfaces": ["error", putFirst("name")],
    "perfectionist/sort-jsx-props": ["error", putFirst("key")],
    "perfectionist/sort-modules": [
      "error",
      {
        groups: [
          ["export-interface", "export-type"],
          ["interface", "type"],
          { group: "function", type: "unsorted" },
        ],
      },
    ],
    "perfectionist/sort-named-exports": "error",
    "perfectionist/sort-object-types": ["error", putFirst("name")],
    "perfectionist/sort-objects": [
      "error",
      { useConfigurationIf: { objectType: "destructured" } },
      { type: "unsorted" },
    ],
    "perfectionist/sort-union-types": [
      "error",
      { groups: ["unknown", "nullish"] },
    ],
    "react/rules-of-hooks": "error",
    "sort-imports": [
      "error",
      { ignoreCase: true, ignoreDeclarationSort: true },
    ],
    "typescript/no-floating-promises": [
      "error",
      {
        allowForKnownSafeCalls: [
          { from: "package", name: "test", package: "node:test" },
        ],
      },
    ],
    "typescript/no-non-null-assertion": "error",
  },
  settings: { perfectionist: { type: "natural" } },
});
