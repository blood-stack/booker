import { webCrypto } from "../src/lib/web-crypto";
import { expect, it } from "vitest";
import fixture from "../../fixtures/crypto.json";
import { probe, mutations } from "./crypto-probe";

it("reproduces and opens the fixed vault, event, tombstone and pairing bytes", async () => {
  expect(await probe(fixture, webCrypto())).toEqual(fixture);
});

it.each(mutations)("rejects altered %s", async (_, alter) => {
  const changed = structuredClone(fixture);
  alter(changed);
  await expect(probe(changed, webCrypto())).rejects.toThrow();
});

it("rejects empty passwords and pairing contexts before derivation", async () => {
  const api = webCrypto();
  await expect(api.passwordKey("", new Uint8Array(16))).rejects.toThrow("Empty password");
  const local = await crypto.subtle.importKey("jwk", fixture.device, "X25519", false, ["deriveBits"]);
  const peer = Uint8Array.from(Buffer.from(fixture.browser.x, "base64url"));
  await expect(api.pairKey(local, peer, new Uint8Array(32), new Uint8Array())).rejects.toThrow("Empty context");
});

it("accepts exactly 64 KiB and refuses larger plaintext", async () => {
  const api = webCrypto();
  const key = await api.importKey(new Uint8Array(32));
  const nonce = new Uint8Array(12);
  const aad = new Uint8Array();
  const sealed = await api.seal(key, nonce, aad, new Uint8Array(65536));
  expect(sealed.byteLength).toBe(65552);
  expect(() => api.seal(key, nonce, aad, new Uint8Array(65537))).toThrow("Oversized plaintext");
});
