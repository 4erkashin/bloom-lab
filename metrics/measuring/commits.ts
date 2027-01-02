import { openRepository } from "es-git";

const repository = await openRepository(".");

export function getCommit(id: string) {
  return repository.getCommit(id);
}

export function getCheckedOutCommit() {
  return repository.getCommit(repository.revparseSingle("HEAD"));
}
