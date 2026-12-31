import { defineConfig } from "oxlint";

const writeWithStyleX =
  "Write styles with StyleX. The colors are in shared/colors.stylex.ts.";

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
    {
      files: ["app/**"],
      rules: {
        "no-restricted-imports": [
          "error",
          {
            patterns: [
              {
                group: ["*.css", "!./globals.css"],
                message: writeWithStyleX,
              },
              {
                group: ["@/*/**", "!@/shared/**"],
                message:
                  "Import a feature through its index.ts, like @/metrics.",
              },
            ],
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
    // Holds for every folder except app/, so a new feature is covered from its first file
    "no-restricted-imports": [
      "error",
      {
        patterns: [
          { group: ["*.css"], message: writeWithStyleX },
          {
            group: ["@/**", "!@/shared/**"],
            message:
              "A feature doesn't import another feature or app/. Let the route put them together.",
          },
        ],
      },
    ],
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
    "typescript/no-non-null-assertion": "error",
    "unicorn/prefer-at": "error",
  },
  settings: { perfectionist: { type: "natural" } },
});
