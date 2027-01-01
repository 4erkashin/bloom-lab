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

   `COMMIT` is the full hash of the newest commit on the branch,
   and the evidence says what was tried and what came out.
   The workflow fails if the hash is another one or the evidence is empty.

   For one that sits on another, add `-f 'inputs[onto]=claude/lower-branch'`.

3. The command prints nothing, even if the workflow fails later.
   Check that the pull request is there.
4. Turn on auto-merge, so the owner's approval merges it.
   Skip this in a stack, where GitHub doesn't allow it.

   ```sh
   gh api -X PUT repos/{owner}/{repo}/pulls/1/ccr/auto_merge -f merge_method=squash
   ```

   Addresses with `ccr` exist only in cloud threads.

## Describe

The owner skips walls of text, so the shorter the better:

```markdown
Closes #1.

What changes and why, in one or two sentences.

**Key interfaces:** what other code or people use that is new or different, by name.

**Can it be undone?** Yes or no, and how.

**What could it break?** The worst that could realistically happen.
```

Leave out a line that has nothing to say, except the last two.
While more of the issue is still to come, say `Part of #1`,
because merging one with `Closes` closes the issue.
A review fix says `Closes #1` if any pull request below it does.
A workflow keeps the issue open until all of them are merged.
Don't edit a description, because that adds an attribution line.
Show the key interfaces as a short code block if that says it faster.
The answers from the research stay in the issue, so link it and don't repeat them.
What you tried goes into the evidence, which GitHub shows folded.

## Stack

Use GitHub's own stacks, listed from the bottom up.
GitHub refuses a pull request that still has auto-merge, so turn that off first
and tell the owner that their approval alone no longer merges it.

```sh
gh api -X DELETE repos/{owner}/{repo}/pulls/1/ccr/auto_merge
gh api -X POST repos/{owner}/{repo}/stacks --input - <<< '{"pull_requests":[1,2]}'
gh api -X POST repos/{owner}/{repo}/stacks/STACK/add --input - <<< '{"pull_requests":[3]}'
```

To insert one in the middle, send a `POST` to `stacks/STACK/unstack`,
set each base again and create a new stack.

The owner chooses which pull request of a stack to merge.
It lands together with all the ones below it, so don't ask for an order.
Merging the top one starts no CI,
while a merge further down restarts it for every pull request above.
After each merge, fetch before changing anything:
GitHub usually rebases the ones above, but not always.
Then check that each one lists only the files it should touch.

## Preview

Add the label `preview` only when the owner asks for it.
They may also add it themselves.
If something has to be checked on a preview, ask the owner for one.
In a stack, the top pull request shows everything below it too.
When a fix goes on top of a pull request with a preview,
tell the owner that this preview doesn't have the fix.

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
Merging or closing the pull request deletes all its builds.
Removing the label doesn't, and neither does closing one with a merge conflict.

## Release

Merging changes nothing at the public address, a tag does.
The owner adds one such as `v.0.1.0` to a commit on `main`,
on [GitHub](https://github.com/4erkashin/bloom-lab/releases/new) or with `git`.
The `Release` workflow then deploys that commit.
If it fails, its log says why.
A tag that doesn't start with `v.` releases nothing and shows no error.

To go back, add a new tag to an older commit that already has this workflow.
If a locked action stops the release, older commits with the same lock stop too.
The owner can then use [Instant Rollback](https://vercel.com/docs/instant-rollback) in Vercel,
and has to promote a deployment there before new releases go live again.

Add a tag only when the owner asks for a release.

## Add or update an action

`.github/workflows/actions.lock` holds the exact commit of every action our workflows use.
Only GitHub's tool may write it, and that tool doesn't run in cloud threads.
So the workflow `Locked actions` runs it on every push,
and if something is missing, it fails and prints the patch.
Until the patch is in, the changed workflow may not start at all.

1. Change only the `uses:` line, commit and push.
2. Once `locked-actions` has failed, apply its patch, commit and push again:

   ```sh
   job=$(gh api repos/{owner}/{repo}/commits/"$(git rev-parse HEAD)"/check-runs \
     --jq '[.check_runs[] | select(.name == "locked-actions" and .conclusion == "failure")] | max_by(.completed_at).id')
   gh api repos/{owner}/{repo}/actions/jobs/"$job"/logs \
     | sed -E 's/^\xef\xbb\xbf?//; s/^[0-9T:.-]+Z //' \
     | sed -n '/^diff --git/,/##\[error\]/p' | grep -v '##\[error\]' | git apply
   ```

If the log has no patch, it says what is wrong.
On "Pinned commit not in upstream history", stop and tell the owner:
someone may have moved the tag to other code.
Never run the tool with `--accept-moved`.
If the owner agrees, name another version and follow the steps above.

If `create-github-app-token` is the action that is stuck,
opening a pull request from `main` fails too.
Use `-f ref=` with the branch that has the fix.

## Fix what a review found

Leave a reviewed pull request as it is,
so its comments stay next to the lines they are about.
This also goes for Claude's automatic review.

1. Open the fix as a new pull request on top of the stack.
   On top of a single pull request, it makes a stack of two.
   If the reviewed one is already merged, start from `main`.
2. Answer the comment with a link to the fix.
   If you don't fix it, answer why.
3. Leave the conversation open.
   Only the owner resolves it, and until then GitHub blocks the merge.

Push to a reviewed pull request only if it can't be merged otherwise,
for example because CI fails.
Look at the reviews right before,
because a push that changes any line removes an approval.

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
