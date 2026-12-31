import { openRepository, RevwalkSort } from "es-git";
import type { Commit } from "es-git";

const repository = await openRepository(".");

export function getCommit(id: string) {
  return repository.getCommit(id);
}

export function listCommitsAfter(id: string) {
  const commitIds = repository
    .revwalk()
    .pushRange(`${id}..HEAD`)
    .setSorting(RevwalkSort.Topological | RevwalkSort.Reverse);
  const oldestFirst: Commit[] = [];

  let next = commitIds.next();
  while (next) {
    oldestFirst.push(repository.getCommit(next));
    next = commitIds.next();
  }

  return oldestFirst;
}
