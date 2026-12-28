---
name: verify
description: Check a change by having its code read with fresh eyes, then opening the app and trying to break it. Use before finishing any change, except to docs alone.
---

## Read the code

1. Run `pnpm fix`, which sorts and formats the code,
   then `pnpm lint`, and fix what it still reports.
2. Ask a fresh agent to answer [questions.md](questions.md) about the change.
   Give it the branch, but not your reasoning or what you expect it to find.
3. Fix the kind of problem, not only the line:
   look for the same thing in the rest of the change
   and in every pull request stacked with it.
   Each fix goes into the lowest pull request that has the problem.
   Then run both commands again.
4. If the fixes were more than a few lines, ask a new agent again.

## Run the app

Skip this part if the change can't affect what the app shows or does.

1. Run `pnpm build`: some mistakes show up only there.
   Then start the app with `pnpm dev`.
2. Open every page the change touches at phone size, then desktop.
   Use the Playwright already on your machine and don't add it to the repo.
   Look at the screenshots and read the browser console.
3. Try to break the change on every page and in every message it can show:
   empty, odd or huge data, the same tap twice, a reload halfway,
   the back button, dark mode, the narrowest screen.
4. Fix what broke, then go back to step 2.
   Don't add code for a break that is rare and that a reload recovers from:
   give it one line in the report.
   Lost data, or the wrong person getting in, is always fixed.

## Report

Say what the reader found, what you tried in the app and what it showed,
with a screenshot.
If the app didn't start, give the error.

When a reviewer finds something the questions missed
and it could happen in other code too, add a question for it.
