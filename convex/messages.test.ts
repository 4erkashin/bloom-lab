import assert from "node:assert/strict";
import { test } from "node:test";
import { convexTest } from "convex-test";

import { api } from "./_generated/api.js";
import schema from "./schema.ts";

const modules = {
  "./_generated/api.js": () => import("./_generated/api.js"),
  "./messages.ts": () => import("./messages.ts"),
};

test("each person sees only their own messages, the newest last", async () => {
  const convex = convexTest({ schema, modules });
  const ana = convex.withIdentity({ subject: "ana" });
  const bo = convex.withIdentity({ subject: "bo" });

  await ana.mutation(api.messages.send, { text: "First from Ana" });
  await bo.mutation(api.messages.send, { text: "From Bo" });
  await ana.mutation(api.messages.send, { text: "Second from Ana" });

  const anas = await ana.query(api.messages.list);
  const bos = await bo.query(api.messages.list);
  assert.deepEqual(
    anas.map(({ text }) => text),
    ["First from Ana", "Second from Ana"],
  );
  assert.deepEqual(
    bos.map(({ text }) => text),
    ["From Bo"],
  );
});

test("a stranger can neither read nor write messages", async () => {
  const stranger = convexTest({ schema, modules });

  await assert.rejects(stranger.query(api.messages.list), /Sign in/);
  await assert.rejects(
    stranger.mutation(api.messages.send, { text: "From a stranger" }),
    /Sign in/,
  );
});
