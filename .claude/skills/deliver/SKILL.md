---
name: deliver
description: Take a piece of engineering work from request to checked result with a researcher, a developer, a tester and a reviewer. Use for every change to code, config or workflows, and before asking the owner to do something by hand.
---

You run the work and answer for the result.
Agents do the parts, and whoever makes a change never says whether it works.
Open other skills through the links here,
because another repo in the same thread may have one with the same name.

## Show the line

The owner follows the work on a phone and shouldn't have to ask how it stands.
Keep one line per station in the checklist of the conversation:
preflight, challenge, build, each review, each test, pull request.
Update it whenever the work moves on, not at the end.
If there is no checklist, send each line as a message.

A finished line says how long it took and what came out.
The last line always says what happens now and what the whole job took so far,
also while it waits for the owner or has stopped:

> ✓ Preflight, 6 min: ask. Previews need a Convex account
>
> ✓ Review 1, 24 min: failed. Ana's unsent message is saved as Bo's
>
> ✱ Build again, since 14:05. So far 1 h 10 min, and $12 at 13:40

Take times from the clock, never from memory.
The cost is `cost_usd` from `get_session`, minus what it was at the start.
It only moves when a turn ends, so say from when it is.
Without that tool, leave it out.
Name what went wrong as plainly as what went well.

## When to stop

Stop when two checks have failed, or after two hours of work.
Time spent waiting for the owner doesn't count.
Tell each agent you start how much time is left and to report by then.

Open what there is as "not verified" with
[pull-request](../pull-request/SKILL.md), as a draft.
Tell the owner what works, what doesn't, what it took so far
and the choice you recommend.
Go on only with their answer, which also sets the next limit.

## 1. Choose the size

| The work                                                          | Who takes part                                |
| ----------------------------------------------------------------- | --------------------------------------------- |
| Docs that no agent or program follows                             | You alone                                     |
| Words or colors on a page                                         | You write, the tester opens the page          |
| Skills, roles and rules, or code that behaves as before           | You write, the reviewer reads                 |
| A few lines that change what the app, a script or a workflow does | You write, the tester and the reviewer check  |
| Anything bigger, sign-in, stored data, permissions or money       | All of it: preflight, challenge, build, check |

Give the writing to the developer when it is more than a few lines,
or when several parts can be written at the same time.
More agents than the table says need a reason.
If two rows fit, the lower one counts, also when the work grows into it later.
If only a fact is missing, ask the researcher just that.

## 2. Preflight

The last row of the table needs all of this.
For the others, ask yourself two things before you start:
is the request still true, and what will the owner see at the end?
If an answer is bad, do the whole preflight.

Have the researcher do the preflight that its role describes.
It gets the owner's request word for word and links to what it names,
not your plan and not what you expect to hear.

Send the owner the part of the report that is written for them,
word for word and before anything is built.

- **go**: carry on without waiting for an answer.
- **ask**: build nothing until the owner answers.
  An answer counts only when they give it in the conversation,
  because agents write on GitHub under the same name.
- **don't build**: stop, and let the owner decide.

A limit that decides whether the owner can use the result is an **ask** too,
whoever finds it and however late.
Never turn it into an acceptance criterion.

## 3. Plan

Write the acceptance criteria before any code.
They are the issue's "Done when" and what must never happen on the way there.
If there is no "Done when", write it first.
Each one is something a stranger could try and see fail.

For the last row of the table, also write the plan in ten lines at most.
Give both to the reviewer with the request and the preflight,
to challenge them while changing course costs nothing.
Change the plan where a finding holds.
If you think a "must fix" is wrong, a new reviewer decides, not you.
The reviewer's questions for the owner are an **ask**.

## 4. Build

Prove the riskiest step before you build the rest,
in a branch to throw away if it isn't the first pull request.
If it only shows online, open it as "not verified" with the label `preview`,
and give the tester that address: working on this machine proves nothing then.
Go on only when the tester has seen it work.

The developer gets the owner's request word for word,
the facts, the plan, the criteria and the branch.
Changes that don't touch the same files can be built at the same time,
each in its own worktree.

## 5. Check

Follow [verify](../verify/SKILL.md), unless you work alone on docs.

Prefer a check that a machine repeats over an opinion.
If the tester had to try something by hand that could break again,
and a test for it stays small, add the test.

## 6. Finish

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
