import { EnvHttpProxyAgent, fetch } from "undici";

const dispatcher = new EnvHttpProxyAgent();

/**
 * Cloud machines reach the internet only through a proxy.
 * The Vercel library misses it, because it hands every request, even one made
 * by a custom `fetch`, to its own dispatcher: the part that delivers requests.
 * Here that dispatcher is replaced with one that goes through the proxy.
 *
 * Checked on 2026-12-24 with @vercel/sandbox 5.4.1.
 *
 * @see {@link https://github.com/vercel/sandbox/blob/@vercel/sandbox@5.4.1/packages/vercel-sandbox/src/api-client/base-client.ts#L134 | Where the library sets its own dispatcher}
 * @see {@link https://undici.nodejs.org/api/EnvHttpProxyAgent | The dispatcher that goes through the proxy}
 */
export const fetchThroughProxy: typeof globalThis.fetch = (url, request) =>
  fetch(url, { ...request, dispatcher });
