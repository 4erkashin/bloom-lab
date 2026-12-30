---
name: verify
description: Have a committed change tested and reviewed by agents that didn't write it, and settle what they find. Use before pushing any change, except to docs that no agent or program follows.
---

Whoever wrote the change doesn't check it, and neither do you if you wrote it.

## Check

1. Run `pnpm fix` and `pnpm lint`,
   then do step 1 of "Open" in [pull-request](../pull-request/SKILL.md),
   which commits the change.
   Don't push yet, unless it is the riskiest step
   and [only shows online](../deliver/SKILL.md#4-build).
   The commit is what gets checked, so nothing may change it afterwards.
2. Start the `tester` and the `reviewer` together on that commit,
   or the one that the table in [deliver](../deliver/SKILL.md) names.
   - Both get the owner's request word for word, the branch
     and the full hash of the commit.
   - Both get the acceptance criteria, and the tester how to start the app.
   - Neither gets your reasoning, the developer's report,
     the other one's findings or what you expect.
3. Look at `git status` and `git log`.
   Neither of them may have changed the branch.

The roles live in `.claude/agents`.
If your agent types don't include one,
start a general agent and tell it to follow only that file.

## Settle what they find

- Try each finding yourself before you accept or reject it.
  When two agents disagree, the one who can show it is right.
- Never drop a finding silently.
  Each one you reject goes into the result, with what shows it is wrong.
  If you wrote the change, a "must fix" isn't yours to reject:
  a new agent in the same role decides, with your evidence.
- Hand the accepted ones back to whoever wrote the code.
  Each fix goes into the lowest pull request of a stack that has the problem.
- A fix makes a new commit.
  The role that found the problem checks it again,
  with everything else the fix could affect.
  The other results still count, with the commit they came from.
  A fix of more than a few lines also gets a new reviewer.
- After a rebase the results still count
  if `git range-diff` shows no change.
  Put the new commit on top and the one they came from beside them.
- If the third round still finds something that must be fixed,
  the approach is wrong.
  Go back to the facts instead of patching.

## Result

Write one line per criterion: **passed** with evidence someone can repeat,
**failed**, **blocked** by what, or **unverified** and why.
Without a tester, the reviewer decides each one:
code needs a command that shows it, instructions need the lines.
The change is verified when every criterion passed
and nothing that must be fixed is open.
Otherwise say "not verified" and what that could hide.

Put the full hash of the commit above the lines.
For docs that nobody checked, the line is "not checked, docs only".
