---
name: cloud-sandbox
description: Run a pull request in the cloud and get a public link to it. Use when someone should try a change without running it themselves.
---

`pnpm dev:cloud-sandbox --pr 1` runs what is on GitHub, so push first.
It prints the commit and the link.
If the commit is an old one, wait a few seconds and run it again.

- Only the top pull request of a stack gets a sandbox.
  Start its description with the link and the time it stops.
- A sandbox stops after 45 minutes.
  `sandbox.extendTimeout()` gives it longer.
- To run it again while it is still up, add `--delete` first.
  Otherwise the old server keeps answering.
- If it asks for `vercel link`, set `VERCEL_TOKEN`, `VERCEL_TEAM_ID`
  and `VERCEL_PROJECT_ID` instead.
- A hydration error that names `__gcrremoteframetoken`
  comes from Chrome on a phone, not from the code.
