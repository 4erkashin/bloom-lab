import { openRepository } from "es-git";

const repository = await openRepository(".");

export function getCurrentBranch() {
  return repository.head().shorthand();
}

export function listWorkingTreeFiles() {
  const changes = repository
    .diffIndexToWorkdir(null, {
      includeUnmodified: true,
      includeUntracked: true,
      recurseUntrackedDirs: true,
    })
    .deltas();

  return changes.reduce<string[]>((paths, change) => {
    const file = change.newFile();
    const path = file.path();

    if (file.exists() && path !== null) {
      paths.push(path);
    }

    return paths;
  }, []);
}
