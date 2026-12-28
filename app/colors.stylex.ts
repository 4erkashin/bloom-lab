import * as stylex from "@stylexjs/stylex";

const ink = "#1e1b3b";

export const colors = stylex.defineVars({
  "--ink": ink,
  "--page": "light-dark(#faf8f5, #121020)",
  "--surface": "light-dark(#ffffff, #1c1930)",
  "--border": "light-dark(#e4dfd6, #37334f)",
  "--text": `light-dark(${ink}, #f3f0ea)`,
  "--quiet-text": "light-dark(#6a677f, #a9a5bd)",
  "--quiet-mark": "light-dark(#99948c, #4a4562)",
  "--accent": `light-dark(${ink}, #6f66cc)`,
});
