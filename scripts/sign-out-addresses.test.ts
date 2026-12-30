import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { UnauthorizedException, WorkOS } from "@workos-inc/node";

import {
  addPreviewAddress,
  listOpenPreviews,
  removeAddressesWithoutBranch,
} from "./sign-out-addresses.ts";

const main = "https://bloom-lab-git-main-bloom-us.vercel.app/welcome";
const preview96 =
  "https://bloom-lab-git-preview-96-bloom-us.vercel.app/welcome";
const preview123 =
  "https://bloom-lab-git-preview-123-bloom-us.vercel.app/hello";
const closedPreviews = [
  "https://bloom-lab-git-preview-9-bloom-us.vercel.app/welcome",
  "https://bloom-lab-git-preview-9-bloom-us.vercel.app/hello",
  "https://old-name-git-preview-100-bloom-us.vercel.app/welcome",
];
const neverRemoved = [
  "https://bloom-lab-*-bloom-us.vercel.app/welcome",
  "https://bloom-lab-git-preview-*-bloom-us.vercel.app/welcome",
  "https://*-git-preview-9-bloom-us.vercel.app/welcome",
  "https://*.vercel.run/sign-in",
  "http://localhost:3000/sign-in",
  "https://bloom-lab-git-preview-9-other-team.vercel.app/welcome",
  "https://bloom-lab-git-preview-9-not-bloom-us.vercel.app/welcome",
  "https://bloom-lab-git-preview-9-bloom-us-too.vercel.app/welcome",
  "https://bloom-lab-git-preview-9-bloom-us.example.com/welcome",
];

/** @workos/emulate has no sign-out addresses, so this answers like WorkOS. */
function pretendWorkOS(addresses: Set<string>, defaultAddress = main) {
  const answer: typeof fetch = async (input, request) => {
    const { pathname, searchParams } = new URL(String(input));
    const [, api, list, id = ""] = pathname.split("/");
    assert.equal(`${api}/${list}`, "user_management/logout_uris");

    if (request?.method === "DELETE") {
      const status = addresses.delete(Buffer.from(id, "base64url").toString())
        ? 204
        : 404;
      return new Response(status === 204 ? null : "{}", { status });
    }

    if (request?.method === "POST") {
      const { uri } = JSON.parse(String(request.body)) as { uri: string };
      const status = addresses.has(uri) ? 409 : 201;
      addresses.add(uri);
      return Response.json({}, { status });
    }

    const limit = Number(searchParams.get("limit") ?? 10);
    const data = [...addresses].slice(0, limit).map((uri) => ({
      id: Buffer.from(uri).toString("base64url"),
      uri,
      default: uri === defaultAddress,
    }));
    return Response.json({ data });
  };

  return new WorkOS({ fetchFn: answer });
}

for (const built of [preview96, preview123]) {
  test(`Building ${built} removes only closed previews`, async () => {
    const needed = [main, preview96, preview123, ...neverRemoved];
    /** WorkOS returns at most 100: https://workos.com/docs/reference/authkit/logout-uri */
    while (needed.length + closedPreviews.length < 100) {
      needed.push(`https://example.com/${needed.length}`);
    }
    const addresses = new Set([...needed, ...closedPreviews]);

    await removeAddressesWithoutBranch(pretendWorkOS(addresses), built, () => [
      96, 123,
    ]);
    assert.deepEqual([...addresses], needed);
  });
}

test("The default address and the build's own stay without a branch", async () => {
  const addresses = new Set([preview96, preview123]);
  const workos = pretendWorkOS(addresses, preview123);

  await removeAddressesWithoutBranch(workos, preview96, () => []);
  assert.deepEqual([...addresses], [preview96, preview123]);
});

test("A preview that starts right after the branches were read stays", async () => {
  const addresses = new Set([preview96]);

  await removeAddressesWithoutBranch(
    pretendWorkOS(addresses),
    preview96,
    () => {
      addresses.add(preview123);
      return [96];
    },
  );
  assert.deepEqual([...addresses], [preview96, preview123]);
});

test("Only numbered preview branches count, and an unreadable repository fails", (context) => {
  const folder = mkdtempSync(join(tmpdir(), "bloom-lab-"));
  context.after(() => rmSync(folder, { recursive: true, force: true }));
  const identity = ["-c", "user.name=Ana", "-c", "user.email=ana@example.com"];
  const git = (...command: string[]) =>
    execFileSync("git", ["-C", folder, ...identity, ...command]);

  assert.throws(() => listOpenPreviews(folder), { status: 128 });

  git("init", "--quiet");
  git("commit", "--quiet", "--allow-empty", "--no-gpg-sign", "--message=Start");
  assert.deepEqual(listOpenPreviews(folder), []);

  for (const branch of [
    "preview/96",
    "preview/123",
    "preview/test",
    "x/preview/3",
  ]) {
    git("branch", branch);
  }
  assert.deepEqual(listOpenPreviews(folder), [123, 96]);
});

test("Only a numbered preview is added, and a failed add is an error", async () => {
  const addresses = new Set<string>();
  const workos = pretendWorkOS(addresses);
  const refused = new WorkOS({
    fetchFn: async () => Response.json({}, { status: 401 }),
  });

  for (const address of [
    main,
    "https://*-git-preview-9-bloom-us.vercel.app/",
  ]) {
    await assert.rejects(addPreviewAddress(workos, address), /numbered/);
  }
  assert.equal(addresses.size, 0);
  await assert.rejects(
    addPreviewAddress(refused, preview96),
    UnauthorizedException,
  );
});

test("Two builds can add the same address", async () => {
  const addresses = new Set<string>();
  const workos = pretendWorkOS(addresses);

  await Promise.all([
    addPreviewAddress(workos, preview96),
    addPreviewAddress(workos, preview96),
  ]);
  assert.deepEqual([...addresses], [preview96]);
});

test("Another build can remove the same address first", async () => {
  const addresses = new Set([preview96, ...closedPreviews]);

  await removeAddressesWithoutBranch(
    pretendWorkOS(addresses),
    preview96,
    () => {
      closedPreviews.forEach((address) => addresses.delete(address));
      return [96];
    },
  );
  assert.deepEqual([...addresses], [preview96]);
});
