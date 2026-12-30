---
name: pull-request
description: Open, stack, preview, update or answer a pull request, or release main. Use before doing any of these on GitHub.
---

Agents are signed in to GitHub as the owner of this repo.
So never approve, submit a review or merge: it would count as the owner's.
Pull requests and comments go through a GitHub App instead, `lab-implementer`.

Run the commands below inside the repo:
`gh` fills in `{owner}` and `{repo}` by itself.

## Open

1. Commit the change.
   Run `pnpm measure` only when the owner asks for it.
2. Push the branch and open the pull request as the app.
   The owner can't approve one opened under their own name.

   ```sh
   gh api -X POST repos/{owner}/{repo}/actions/workflows/open-pull-request.yml/dispatches \
     -f ref=main \
     -f 'inputs[branch]=claude/example' \
     -f 'inputs[title]=Add an example' \
     -f "inputs[description]=$DESCRIPTION" \
     -f 'inputs[checked_commit]=COMMIT' \
     -f "inputs[evidence]=$EVIDENCE"
   ```

   The evidence is the result from [verify](../verify/SKILL.md),
   and `COMMIT` is the hash at its top.
   Copy it from there, not from `git`:
   the workflow fails if the branch holds anything newer.
   If the result is "not verified",
   begin the description with that and the reason, and skip step 4.

   For one that sits on another, add `-f 'inputs[onto]=claude/lower-branch'`.

3. The command prints nothing, even if the workflow fails later.
   Check that the pull request is there.
4. Turn on auto-merge with squash, so the owner's approval merges it.
   Skip this in a stack, where GitHub doesn't allow it.

## Stack

Use GitHub's own stacks, listed from the bottom up:

```sh
gh api -X POST repos/{owner}/{repo}/stacks --input - <<< '{"pull_requests":[1,2]}'
gh api -X POST repos/{owner}/{repo}/stacks/STACK/add --input - <<< '{"pull_requests":[3]}'
```

To insert one in the middle, send a `POST` to `stacks/STACK/unstack`,
set each base again and create a new stack.

The owner approves and merges from the bottom.
After each merge, fetch before changing anything:
GitHub usually rebases the ones above, but not always.
Then check that each one lists only the files it should touch.

## Preview

To let someone try a change, add the label `preview`.
In a stack, only the top pull request gets it,
so move the label when the stack grows.

```sh
gh api -X POST repos/{owner}/{repo}/issues/1/labels -f 'labels[]=preview'
```

A comment on the pull request then links to the preview,
which is ready once Vercel's check is green.
Every later push updates the preview,
except while the pull request has a merge conflict.

## Release

Merging changes nothing at the public address, a tag does.
The owner adds one such as `v1` or `v0.2.0` to the newest commit on `main`,
on [GitHub](https://github.com/4erkashin/bloom-lab/releases/new) or with `git`.
The `Release` workflow then moves the branch `production` to that commit,
and Vercel builds it.
Any other form, such as `v1.0`, releases nothing and shows no error.

If the build fails because of the code, fix it on `main` and tag that commit.
Otherwise redeploy it in Vercel:
another tag on the same commit builds nothing.

Add a tag only when the owner asks for a release,
and never push to `production` yourself.

A commit older than the released one can't be released.
To go back, use [Instant Rollback](https://vercel.com/docs/instant-rollback).
Later releases then don't go live until a deployment is promoted in Vercel.

## Update

A push that changes any line removes an approval.
Look at the reviews right before pushing.
Push only what `verify` has checked, or docs that need no check,
also for an answer to a review:
nothing stops an unchecked push, and an approval would merge it.
Then post the checked commit and its evidence as a comment.

## Answer

```sh
gh api -X POST repos/{owner}/{repo}/actions/workflows/comment.yml/dispatches \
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
