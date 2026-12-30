import type { AuthConfig } from "convex/server";

import { env } from "./_generated/server.js";

const workosAddress = `http://${env.WORKOS_API_HOSTNAME}:${env.WORKOS_API_PORT}`;

export default {
  providers: [
    {
      type: "customJwt",
      applicationID: env.WORKOS_CLIENT_ID,
      issuer: `${workosAddress}/user_management/${env.WORKOS_CLIENT_ID}`,
      jwks: `${workosAddress}/sso/jwks/${env.WORKOS_CLIENT_ID}`,
      algorithm: "RS256",
    },
  ],
} satisfies AuthConfig;
