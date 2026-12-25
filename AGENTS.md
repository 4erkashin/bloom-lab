## Before writing code

Look up how the current official docs of the framework and its libraries
solve the task, and start from that, not from memory.
Where the code does it differently,
say why in one line of the pull request description.

Plan the work as a stack of small pull requests,
each with at most one new idea of the framework or a service.
Order them the way a person goes through the feature, starting at the bottom.
Each one must run on its own and say what doesn't work yet.

## Pull request descriptions

Say what the change is and where it fits, in about two short sentences.
Add a link or a command if there is something to see.
Assume the reader hasn't seen earlier changes, and never write "you".
Name the one new idea on its own line, "**New idea:** …", or write "none".

How it works belongs in the code.
If a line would still leave a reviewer stuck, fix the line first,
and explain it only if that fails.

## Markdown files

In `.md` files, put each sentence on its own line, in lists too.
Break a sentence longer than 80 characters where a reader would pause,
because they are reviewed on a phone.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
