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
   begin the description with that and the reason, skip step 4
   and send a `POST` to `repos/{owner}/{repo}/pulls/1/ccr/convert_to_draft`.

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

Vercel then builds it and comments with a link,
which has the name of the branch in it.
Once the workflow `Preview` is green,
the same build also opens at an address with the number,
`https://bloom-lab-git-preview-1-bloom-us.vercel.app`.
Give the owner that one.
Every later push updates the preview,
except while the pull request has a merge conflict.

## Release

Merging changes nothing at the public address, a tag does.
The owner adds one such as `v.0.1.0` to a commit on `main`,
on [GitHub](https://github.com/4erkashin/bloom-lab/releases/new) or with `git`.
The `Release` workflow then deploys that commit.
If it fails, its log says why.
A tag that doesn't start with `v.` releases nothing and shows no error.

To go back, add a new tag to an older commit that already has this workflow.

Add a tag only when the owner asks for a release.

## Update

A push that changes any line removes an approval.
Look at the reviews right before pushing.
Push only what `verify` has checked, docs that need no check,
or a riskiest step that [only shows online](../deliver/SKILL.md#4-build),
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
