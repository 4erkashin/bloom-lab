import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { after, test } from "node:test";
import { WorkOS } from "@workos-inc/node";
import { createEmulator } from "@workos/emulate";
import next from "next";

import { routes } from "./app/routes.ts";
import seed from "./workos-emulate.config.json" with { type: "json" };

const openPages: string[] = [routes.membership, routes.welcome];
const closedPages = Object.values(routes).filter(
  (page) => !openPages.includes(page),
);

const emulator = await createEmulator({ port: 0, seed });
process.env.WORKOS_API_PORT = String(emulator.port);

const app = next({ dev: false });
await app.prepare();
const server = createServer(app.getRequestHandler()).listen(0);
await once(server, "listening");
const { port } = server.address() as AddressInfo;

after(async () => {
  server.close();
  await app.close();
  await emulator.close();
});

async function openPage(page: string, headers?: HeadersInit) {
  return fetch(`http://localhost:${port}${page}`, {
    redirect: "manual",
    headers,
  });
}

async function signIn(email: string, password: string) {
  const workos = new WorkOS({
    apiKey: emulator.apiKey,
    apiHostname: "localhost",
    port: emulator.port,
    https: false,
  });
  const { sealedSession } =
    await workos.userManagement.authenticateWithPassword({
      clientId: process.env.WORKOS_CLIENT_ID,
      email,
      password,
      session: {
        sealSession: true,
        cookiePassword: process.env.WORKOS_COOKIE_PASSWORD,
      },
    });

  return sealedSession;
}

for (const page of openPages) {
  test(`${page} opens for a stranger`, async () => {
    const response = await openPage(page);
    assert.equal(response.status, 200);
  });
}

for (const page of [...closedPages, "/no-such-page"]) {
  const welcome = `${routes.welcome}?${new URLSearchParams({ returnTo: page })}`;

  test(`${page} sends a stranger to sign in`, async () => {
    const response = await openPage(page);
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), welcome);
  });

  test(`${page} sends someone with a made-up session to sign in`, async () => {
    const response = await openPage(page, { cookie: "wos-session=made-up" });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), welcome);
  });
}

for (const { first_name, email, password } of seed.users) {
  const session = await signIn(email, password);

  for (const page of closedPages) {
    test(`${page} opens for ${first_name}`, async () => {
      const response = await openPage(page, {
        cookie: `wos-session=${session}`,
      });
      assert.equal(response.status, 200);
    });
  }
}
