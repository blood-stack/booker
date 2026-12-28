import { afterEach, expect, it, vi } from "vitest";
import { GET } from "../src/app/api/health/route";

const required = ["DATABASE_URL", "GITHUB_CLIENT_ID", "GITHUB_CLIENT_SECRET"];

afterEach(() => vi.unstubAllEnvs());

it.each(required)("fails closed without %s", async (name) => {
  for (const key of required) vi.stubEnv(key, "synthetic-private-value");
  for (const missing of [undefined, "", "  "]) {
    vi.stubEnv(name, missing);
    const response = GET();
    expect(response.status).toBe(503);
    expect(response.headers.get("cache-control")).toBe("no-store");
    expect(await response.json()).toEqual({ configured: false });
  }
});

it("reports only configuration presence", async () => {
  for (const key of required) vi.stubEnv(key, "synthetic-private-value");
  const response = GET();
  expect(response.status).toBe(200);
  expect(response.headers.get("cache-control")).toBe("no-store");
  expect(await response.json()).toEqual({ configured: true });
});
