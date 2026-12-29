import assert from "node:assert/strict";
import { once } from "node:events";
import { createServer } from "node:http";
import type { AddressInfo } from "node:net";
import { after, test } from "node:test";
import next from "next";

import { routes } from "./app/routes.ts";

const openPages: string[] = [routes.membership, routes.welcome];
const closedPages = Object.values(routes).filter(
  (page) => !openPages.includes(page),
);

const app = next({ dev: false });
await app.prepare();
const server = createServer(app.getRequestHandler()).listen(0);
await once(server, "listening");
const { port } = server.address() as AddressInfo;

after(async () => {
  server.close();
  await app.close();
});

async function openPage(page: string, headers?: HeadersInit) {
  return fetch(`http://localhost:${port}${page}`, {
    redirect: "manual",
    headers,
  });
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
