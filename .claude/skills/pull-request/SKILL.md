---
name: pull-request
description: Open, stack, update or answer a pull request. Use before doing any of these on GitHub.
---

Agents are signed in to GitHub as the owner of this repo.
So never approve, submit a review or merge: it would count as the owner's.
Pull requests and comments go through a GitHub App instead, `lab-implementer`.

## Open

1. If the code changed, commit it, run `pnpm measure`
   and add the new `snapshots.json` to the same commit.
2. Push the branch and open the pull request as the app.
   One opened as the owner can never be merged,
   because nobody can approve their own.

   ```sh
   gh api -X POST repos/4erkashin/bloom-lab/actions/workflows/open-pull-request.yml/dispatches \
     -f ref=main \
     -f 'inputs[branch]=claude/example' \
     -f 'inputs[title]=Add an example' \
     -f "inputs[description]=$DESCRIPTION"
   ```

   For one that sits on another, add `-f 'inputs[onto]=claude/lower-branch'`.

3. The command prints nothing, even if the workflow fails later.
   Check that the pull request is there.
4. Turn on auto-merge with squash, so the owner's approval merges it.
   Skip this in a stack, where GitHub doesn't allow it.

## Stack

Use GitHub's own stacks, listed from the bottom up:

```sh
gh api -X POST repos/4erkashin/bloom-lab/stacks --input - <<< '{"pull_requests":[1,2]}'
gh api -X POST repos/4erkashin/bloom-lab/stacks/STACK/add --input - <<< '{"pull_requests":[3]}'
```

To insert one in the middle, send a `POST` to `stacks/STACK/unstack`,
set each base again and create a new stack.

The owner approves and merges from the bottom.
After each merge, fetch before changing anything:
GitHub usually rebases the ones above, but not always.
Then check that each one lists only the files it should touch.

## Update

A push that changes any line removes an approval, even in `snapshots.json`.
Look at the reviews right before pushing.

## Answer

```sh
gh api -X POST repos/4erkashin/bloom-lab/actions/workflows/comment.yml/dispatches \
  -f ref=main \
  -f 'inputs[pull_request]=1' \
  -f 'inputs[reply_to]=COMMENT_ID' \
  -f "inputs[body]=$BODY"
```

Leave out `reply_to` for a comment that answers no review comment.
Otherwise it is the first comment of that conversation.
Check that the answer appeared.

Read the newest comments on every open pull request, not only the reported one,
because notifications get lost.
A review marked `PENDING` is a draft: ask the owner to submit it.
