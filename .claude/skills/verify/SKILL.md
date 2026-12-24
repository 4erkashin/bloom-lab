---
name: verify
description: Check a change to the app by opening it in a browser and trying to break it. Use before finishing any change to what the app shows or does, but not for docs or types alone.
---

1. Start the app with `pnpm dev`.
2. Open every page the change touches at phone size, then desktop. Use the Playwright already on your machine and don't add it to the repo. Look at the screenshots and read the browser console.
3. Try to break the change on every page and in every message it can show: empty, odd or huge data, the same tap twice, a reload halfway, the back button, dark mode, the narrowest screen.
4. Fix what broke, then go back to step 2.
5. In your reply, say what you tried and what it showed, with a screenshot. If the app didn't start, give the error.
