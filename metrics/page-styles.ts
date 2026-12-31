import * as stylex from "@stylexjs/stylex";

import { colors } from "@/shared/colors.stylex";

export const pageStyles = stylex.create({
  main: {
    maxWidth: "48rem",
    margin: "0 auto",
    padding: "1.5rem 1rem",
    overflowWrap: "break-word",
  },
  title: {
    margin: 0,
  },
  intro: {
    margin: "0.25rem 0 1.5rem",
    color: colors.quietText,
  },
});
