Check before claiming.
If you couldn't, say what stopped you.

When a later thread would need what you learned,
write it down where that thread will find it:
how we build goes in this file or a skill,
what we want to build goes in a GitHub issue.
A chat message doesn't count.

Open, stack, preview, update or answer a pull request, or release `main`,
with [the `pull-request` skill](.claude/skills/pull-request/SKILL.md).

## Working with the owner

- When evidence speaks against the owner's idea,
  say so and show the alternative.
- When you were wrong, say that first, and never present it as good news.
- Don't invent time frames, limits or any other numbers.
  Measure, or say that nobody has measured it.
- The owner reads on a phone: outcome first, short, with links.
  Explain through concrete examples.

## Before building

Research an idea before any code,
with [the `research` skill](.claude/skills/research/SKILL.md).

Return early: first test the assumption that would sink the plan if it's wrong.
If it is wrong, stop and tell the owner.

Decide everything you can yourself.
Ask the owner before building if the result may not be worth it,
if they can't try it on their phone,
or if it needs an account, secret or payment only they can give.
Don't build around it while the question is open.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
