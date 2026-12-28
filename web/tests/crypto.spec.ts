import { webCrypto } from "../src/lib/web-crypto";
import { expect, test } from "@playwright/test";
import fixture from "../../fixtures/crypto.json";
import { probe, mutations } from "./crypto-probe";

test("Node and the browser open each other's Web Crypto output", async ({ page }) => {
  await page.goto("/booker/api/health");
  await page.addScriptTag({ content: `globalThis.bookerCrypto = (${webCrypto.toString()})();` });
  const node = await probe(fixture, webCrypto());
  const browser = await page.evaluate(probe, node);
  expect(browser).toEqual(fixture);
  expect(await probe(browser, webCrypto())).toEqual(fixture);
  for (const [name, alter] of mutations) {
    const changed = structuredClone(fixture);
    alter(changed);
    await expect(page.evaluate(probe, changed), name).rejects.toThrow();
  }
});
