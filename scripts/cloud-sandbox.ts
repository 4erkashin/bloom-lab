export async function startCloudSandbox(
  branch: string,
  files: string[],
): Promise<string> {
  throw new Error(
    `Not ready yet: running ${files.length} files of ${branch} in a cloud sandbox`,
  );
}

export async function deleteCloudSandbox(branch: string): Promise<void> {
  throw new Error(`Not ready yet: deleting the cloud sandbox of ${branch}`);
}
