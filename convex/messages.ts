import type { Auth } from "convex/server";
import { v } from "convex/values";

import { mutation, query } from "./_generated/server.js";

async function requireOwner(auth: Auth) {
  const identity = await auth.getUserIdentity();
  if (!identity) {
    throw new Error("Sign in to use the chat");
  }

  return identity.tokenIdentifier;
}

export const list = query({
  args: {},
  handler: async (ctx) => {
    const owner = await requireOwner(ctx.auth);
    const newestFirst = await ctx.db
      .query("messages")
      .withIndex("by_owner", (index) => index.eq("owner", owner))
      .order("desc")
      .take(50);

    return newestFirst.reverse().map(({ _id, text }) => ({ _id, text }));
  },
});

export const send = mutation({
  args: { text: v.string() },
  handler: async (ctx, { text }) => {
    const owner = await requireOwner(ctx.auth);
    await ctx.db.insert("messages", { owner, text });
  },
});
