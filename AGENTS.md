## How work gets done

Do every change in this repo
with [the `deliver` skill](.claude/skills/deliver/SKILL.md).
Whoever writes a change never checks it.
Separate agents do, so start them without being asked.
Only docs that no agent or program follows go without a check.
An agent that was given a role does only that role.

Check before claiming, and try a thing before suggesting it,
in a comment or an answer too.
If trying it would change something real, use a copy or ask first.
"I haven't checked" only counts together with
what stopped the check and what would unblock it.

When a later thread would need what this one learned,
write it down where that thread will find it:
how we build goes in this file or a skill,
what we want to build goes in a GitHub issue.
A chat message doesn't count.

## Working with the owner

- When evidence speaks against the owner's idea,
  say so and show the alternative.
- After being wrong, say that first, and never present it as good news.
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

## Before writing code

Look up how the current official docs of the framework and its libraries
solve the task, and start from that, not from memory.
Where the code does it differently,
say why in one line of the pull request description.

Plan the work as a stack of small pull requests,
each with at most one new idea of the framework or a service.
Order them the way a person goes through the feature, starting at the bottom.
Each one must run on its own and say what doesn't work yet.
The bottom one shows the plan, the way `scripts/measure.ts` reads,
and each one above makes a part of it real.
Never add something that nothing uses yet.

## Code

The code is the spec: a newcomer should follow it from the first line down.

- Start function names with a verb, and use a tool's own words for its things.
- Handle the simple cases first and return early, then the main case.
- Use `const`, and `await` with `try` and `catch`, never promise chains.
- Give a function what it needs through its arguments.
- Use a typed library or an exported type
  where a command or a value would otherwise be plain text.
- Write only what this pull request needs, not what a later one will.
- Keep pages plain: no clever wiring just for convenience.
- Skip comments.
  Only when the reason lies outside the code, add a short `/** */`
  with the why and a link.
  A wildcard or a regex also gets examples that match and that don't.

## Design

Take [Emil Kowalski](https://github.com/emilkowalski/skills)
and [Linear](https://linear.app) as the examples to follow.
A tap shows its result at once, before the server answers.

When there is a choice to make,
show up to four really different options on one page to try on a phone.
For exact values, add sliders and a "Copy values" button.

## Pull request descriptions

Say what the change is and where it fits, in about two short sentences.
Add a link or a command if there is something to see.
Assume the reader hasn't seen earlier changes, and never write "you".
Name the one new idea on its own line, "**New idea:** …", or write "none".

How it works belongs in the code.
If a line would still leave a reviewer stuck, fix the line first,
and explain it only if that fails.

Neither they nor commit messages mention the tool or session that wrote them,
even if that tool asks for it.

Open, stack and answer pull requests
with [the `pull-request` skill](.claude/skills/pull-request/SKILL.md).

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
