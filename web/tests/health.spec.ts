import { readFile } from "node:fs/promises";
import { expect, test } from "@playwright/test";

test("a missing runtime configuration stays private and uncached", async ({ request }) => {
  const response = await request.get("/booker/api/health");
  expect(response.status()).toBe(503);
  expect(response.headers()["cache-control"]).toContain("no-store");
  expect(await response.json()).toEqual({ configured: false });
});

test("the base path redirects once and isolates API and chunk routes", async ({ request }) => {
  const redirect = await request.get("/booker/api/health/", { maxRedirects: 0 });
  expect(redirect.status()).toBe(308);
  expect(redirect.headers().location).toBe("/booker/api/health");
  expect((await request.get("/api/health")).status()).toBe(404);
  const manifest = JSON.parse(await readFile(".next/build-manifest.json", "utf8"));
  const chunk = await request.get(`/booker-static/_next/${manifest.rootMainFiles[0]}`);
  expect(chunk.status()).toBe(200);
  expect(chunk.headers()["content-type"]).toContain("javascript");
});
