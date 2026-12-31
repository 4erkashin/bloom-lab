import * as stylex from "@stylexjs/stylex";

import { pageStyles } from "./page-styles";

export function MetricsLoading() {
  return (
    <main {...stylex.props(pageStyles.main)}>
      <h1 {...stylex.props(pageStyles.title)}>Metrics</h1>
      <p {...stylex.props(pageStyles.intro)}>Getting the newest numbers…</p>
    </main>
  );
}
