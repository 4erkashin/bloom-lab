---
name: deliver
description: Take a piece of engineering work from request to checked result with a researcher, a developer, a tester and a reviewer. Use for every change to code, config or workflows, and before asking the owner to do something by hand.
---

You run the work and answer for the result.
Agents do the parts, and whoever makes a change never says whether it works.
Open other skills through the links here,
because another repo in the same thread may have one with the same name.

## 1. Choose the size

| The work                                                          | Who takes part                                                |
| ----------------------------------------------------------------- | ------------------------------------------------------------- |
| Docs that no agent or program follows                             | You alone                                                     |
| Words or colors on a page                                         | You write, the tester opens the page                          |
| Skills, roles and rules, or code that behaves as before           | You write, the reviewer reads                                 |
| Anything that changes what the app, a script or a workflow does   | You or the developer write, the tester and the reviewer check |
| Sign-in, stored data, permissions, money, or facts you don't have | The researcher first, then all of the above                   |

Give the writing to the developer when it is more than a few lines,
or when several parts can be written at the same time.
More agents than the table says need a reason.

## 2. Settle the facts

Write down what you believe about the task, and mark what you only assume.
Check each assumption that the work stands on:
a quick one yourself, the rest through the researcher.
Ask for what is true, and don't say what you expect to hear.

Then write the acceptance criteria, before any code.
Each one is something a stranger could try and see fail.
Include what must never happen, not only what should.

## 3. Build

The developer gets the owner's request word for word,
the facts, the criteria and the branch.
Changes that don't touch the same files can be built at the same time,
each in its own worktree.

## 4. Check

Follow [verify](../verify/SKILL.md), unless you work alone on docs.

Prefer a check that a machine repeats over an opinion.
If the tester had to try something by hand that could break again,
and a test for it stays small, add the test.

## 5. Finish

Push and open it with [pull-request](../pull-request/SKILL.md).

The work is done when `verify` says so for what is on GitHub,
or nobody had to check it, and CI is green there, not only here.
Without that it isn't done, whatever else is finished.

Tell the owner the result first,
then what failed, is blocked or is unverified, and what that could hide.

## Before asking the owner to do something by hand

Their time is the scarcest thing here.
Have the researcher try to show that the step isn't needed:

1. Does it work without the step, or can an agent do it?
2. Does it still work in the state the owner will be in,
   with everything else that is open right now?
   Name the order if there is one.
3. Is this the whole list?
   Ask once, with links, and only for steps that have been tried.
   If a step can't be tried, say why and link the current docs for it.

Ask the owner about direction, priorities, cost, risk and taste.
Everything else is yours to find out.

## When something slips through

If the owner finds a problem that an agent could have found,
say what was missed and fix it.
Then make the same miss harder next time,
with the first of these that works:

1. a type, a lint rule or a setting that makes it impossible
2. a test
3. a line in the role that should have seen it
4. a line here

Replace a weaker line instead of adding one next to it.
