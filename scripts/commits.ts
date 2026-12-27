import { openRepository } from "es-git";
import type { Commit } from "es-git";

const repository = await openRepository(".");

export function listCommitsBackTo(title: string) {
  const history = repository.revwalk().pushHead();
  const commits: Commit[] = [];

  let id = history.next();
  while (id) {
    const commit = repository.getCommit(id);
    commits.push(commit);
    if (commit.summary() === title) {
      return commits;
    }

    id = history.next();
  }

  throw new Error(`No commit is titled "${title}"`);
}
