import { execFileSync } from "node:child_process";
import { ConflictException, NotFoundException } from "@workos-inc/node";
import type { WorkOS } from "@workos-inc/node";

const signOutAddresses = "/user_management/logout_uris";

/**
 * `https://bloom-lab-git-preview-96-bloom-us.vercel.app/welcome` matches.
 * `https://bloom-lab-git-preview-*-bloom-us.vercel.app/welcome` and
 * `https://bloom-lab-git-main-bloom-us.vercel.app/welcome` don't.
 * https://vercel.com/docs/deployments/generated-urls
 */
const previewAddress =
  /^https:\/\/[\w-]+-git-preview-(\d+)-([\w-]+)\.vercel\.app(\/|$)/;

function readPreviewAddress(address: string) {
  const [, number, team] = previewAddress.exec(address) ?? [];
  return { number, team };
}

/** Two builds can add or remove the same address at the same time. */
async function ignoreError(
  expected: typeof ConflictException | typeof NotFoundException,
  request: Promise<unknown>,
) {
  try {
    await request;
  } catch (error) {
    if (!(error instanceof expected)) {
      throw error;
    }
  }
}

export async function addPreviewAddress(workos: WorkOS, address: string) {
  if (!readPreviewAddress(address).number) {
    throw new Error(`"${address}" isn't the address of a numbered preview`);
  }

  await ignoreError(
    ConflictException,
    workos.post(signOutAddresses, { uri: address }),
  );
}

export function listPreviewBranches(repository: string) {
  const lines = execFileSync(
    "git",
    ["ls-remote", repository, "refs/heads/preview/*"],
    { encoding: "utf8" },
  );

  return lines.split("\n").map((line) => line.split("refs/heads/")[1]);
}

/**
 * The branches are read after the addresses. The other way round, a preview
 * that starts in between would have an address but no branch, and lose it.
 */
export async function removeAddressesWithoutBranch(
  workos: WorkOS,
  ownAddress: string,
  listBranches: () => (string | undefined)[],
) {
  const answer = await workos.get<{
    data: { id: string; uri: string; default: boolean }[];
  }>(signOutAddresses, { query: { limit: 100 } });
  const branches = listBranches();
  const own = readPreviewAddress(ownAddress);

  for (const { id, uri, default: isDefault } of answer.data.data) {
    const { number, team } = readPreviewAddress(uri);
    const isClosedPreview =
      number && team === own.team && !branches.includes(`preview/${number}`);

    if (!isClosedPreview || isDefault || uri === ownAddress) {
      continue;
    }

    await ignoreError(
      NotFoundException,
      workos.delete(`${signOutAddresses}/${id}`),
    );
    console.log(`Removed ${uri}, because its branch is gone`);
  }
}
