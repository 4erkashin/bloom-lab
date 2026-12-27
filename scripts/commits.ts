import { openRepository } from "es-git";
import type { Commit } from "es-git";

const repository = await openRepository(".");

export function listCommitsNewestFirst() {
  const history = repository.revwalk().pushHead();
  const commits: Commit[] = [];

  let id = history.next();
  while (id) {
    commits.push(repository.getCommit(id));
    id = history.next();
  }

  return commits;
}
