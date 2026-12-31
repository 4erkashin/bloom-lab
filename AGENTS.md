Check before claiming.
If you couldn't, say what stopped you.

When a later thread would need what you learned,
write it down where that thread will find it:
how we build goes in this file or a skill,
what we want to build goes in a GitHub issue.
A chat message doesn't count.

Open, stack, preview, update or answer a pull request, or release `main`,
with [the `pull-request` skill](.claude/skills/pull-request/SKILL.md).
Don't add attribution lines or session links to commits and pull requests.

## Working with the owner

- When evidence speaks against the owner's idea,
  say so and show the alternative.
- When you were wrong, say that first, and never present it as good news.
- When you ask the owner for a yes,
  say in that message what stops the change from being merged today,
  or how you checked that nothing does.
  A note in an attached file doesn't count.
- Don't invent time frames, limits or any other numbers.
  Measure, or say that nobody has measured it.
- The owner reads on a phone: outcome first, short, with links.
  Explain through concrete examples.

## Before building

Research an idea before any code,
with [the `research` skill](.claude/skills/research/SKILL.md).
An idea that holds up becomes an issue with the label `ready for dev`,
and building starts from that issue.
Small fixes and bugs don't need one.

Return early: first test the assumption that would sink the plan if it's wrong.
If it is wrong, stop and tell the owner.

Decide everything you can yourself.
Ask the owner before building if the result may not be worth it,
if they can't try it on their phone,
or if it needs an account, secret or payment only they can give.
Don't build around it while the question is open.

## Building in a stack

Build a feature as a stack of small pull requests,
each with at most one new idea of the framework or a service.
From the bottom up:

1. **Intent:** the whole feature, readable in one small pull request,
   the way `metrics/measuring/measure.ts` reads.
   For large or risky work, build nothing on top until the owner approves it.
2. **The riskiest part, made real:** the one that would sink the plan.
   In [#64](https://github.com/4erkashin/bloom-lab/issues/64)
   that was whether the chat works on a preview, not only on a laptop.
3. **The other parts,** made real one by one.
4. **Polish,** and a check of the whole feature on the owner's phone.

Each one must run on its own and say what doesn't work yet.
Check each one before building the next, not everything at the top.
A small fix stays a single pull request.

## Where code lives

Ask what could be deleted in one go.
Without a feature's folder and its route, the rest should still work.

- **Route:** an address in `app/`, almost empty.
  `app/page.tsx` only shows the metrics page.
- **Feature:** something a user would name, in a folder of its own, like `metrics/`.
  Everything only it needs lives there, scripts and styles too.
- **Shared:** what two features already use, in `shared/`.
  Something that might be shared later stays in its feature.

Two rules, checked by `pnpm lint`:

1. Others use a feature only through its `index.ts`.
2. A feature doesn't import another feature or `app/`.
   If a page needs two, the route puts them together.

Inside a feature, imports only go down, like `./measuring/measured-commits`.

## Naming

When a name needs "and",
check whether one step can fail or be used without the other.
If so, split them.
If not, name the result.

A name should make sense without opening its file.
If it leaves the reader asking "of what?",
put the answer in the name: `MeasuredCommit`, not `Entry`.
Use one word for one thing: `newest` everywhere, not `latest` in some files.

Read a function call out loud.
If it sounds like a thing, it should cost nothing and change nothing.
If it does work, start with a verb.
[Swift's naming guide](https://www.swift.org/documentation/api-design-guidelines/)
draws the same line, and JavaScript often does too:

- **Only returns something, a noun:**
  `x.distance(to: y)` in Swift,
  `Math.max(a, b)` and `Object.keys(user)` in JavaScript.
- **Changes or does something, a verb:** `x.sort()` in both.

So `secondsFor("pnpm build")` is wrong for a function that runs the build:
it sounds like it looks up a number.
`measureCommand("pnpm build")` says that work happens.

Our own functions start with a verb even when they only return something,
like `formatSeconds`.
React components are nouns, like `MetricCard`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
