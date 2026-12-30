import { defineApp } from "convex/server";
import { v } from "convex/values";

export default defineApp({
  env: {
    WORKOS_API_HOSTNAME: v.string(),
    WORKOS_API_PORT: v.string(),
    WORKOS_CLIENT_ID: v.string(),
  },
});
