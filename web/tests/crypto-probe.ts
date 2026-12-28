import type { webCrypto } from "../src/lib/web-crypto";
import type fixture from "../../fixtures/crypto.json";

// Self-contained for page.evaluate. All fixed nonces and keys are test-only.
type Adapter = ReturnType<typeof webCrypto>;
export async function probe(input: typeof fixture, adapter?: Adapter) {
  const api = adapter ?? (globalThis as typeof globalThis & { bookerCrypto: Adapter }).bookerCrypto;
  const utf8 = new TextEncoder();
  function encode(bytes: Uint8Array) {
    return btoa(String.fromCharCode(...bytes)).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  }
  function decode(value: string, length?: number) {
    const raw = atob(value.replaceAll("-", "+").replaceAll("_", "/"));
    const bytes = Uint8Array.from(raw, c => c.charCodeAt(0));
    if (encode(bytes) !== value || (length !== undefined && bytes.length !== length)) {
      throw new Error("Invalid fixture encoding or length");
    }
    return bytes;
  }
  async function verify(row: typeof input.live, key: CryptoKey, aad: string,
                        plaintext: Uint8Array<ArrayBuffer>, recipient = key) {
    const iv = decode(row.nonce);
    const data = utf8.encode(row.aad);
    const received = new Uint8Array([...decode(row.ciphertext), ...decode(row.tag, 16)]);
    const opened = await api.open(recipient, iv, data, received);
    if (row.aad !== aad || row.plaintext !== encode(plaintext)) throw new Error("Fixture context mismatch");
    if (encode(new Uint8Array(opened)) !== row.plaintext) throw new Error("Plaintext mismatch");
    const sealed = new Uint8Array(await api.seal(key, iv, data, plaintext));
    return { ...row, ciphertext: encode(sealed.slice(0, -16)), tag: encode(sealed.slice(-16)) };
  }

  const { account, id, device, browser, pairing } = input;
  const context = JSON.stringify(["booker.pair.v1", account, pairing, device.x, browser.x]);
  async function pairKey(local: typeof device, peer: typeof browser) {
    const priv = await crypto.subtle.importKey("jwk", local, "X25519", false, ["deriveBits"]);
    return api.pairKey(priv, decode(peer.x), decode(input.pairSalt), utf8.encode(context));
  }
  const vek = decode(input.vek, 32);
  const pair = await verify(input.pair, await pairKey(browser, device), context, vek, await pairKey(device, browser));
  const key = await api.importKey(vek);
  const live = await verify(input.live, key, JSON.stringify(["booker.event.v1", account, id, 1, false]),
    utf8.encode(JSON.stringify(input.event)));
  const tombstone = await verify(input.tombstone, key, JSON.stringify(["booker.event.v1", account, id, 2, true]),
    new Uint8Array());

  if (input.iterations !== 600000) throw new Error("Invalid PBKDF2 parameters");
  const kek = await api.passwordKey(input.passphrase, decode(input.salt));
  const vault = await verify(input.vault, kek, "", vek);
  return { ...input, pair, live, tombstone, vault };
}

export const mutations = [
  ["account", (f: typeof fixture) => { f.account += "x"; }],
  ["event ID", (f: typeof fixture) => { f.live.aad = f.live.aad.replace(f.id, f.account); }],
  ["version", (f: typeof fixture) => { f.live.aad = f.live.aad.replace(",1,", ",2,"); }],
  ["tag", (f: typeof fixture) => { f.tombstone.tag = "A".repeat(22); }],
  ["nonce length", (f: typeof fixture) => { f.live.nonce = ""; }],
  ["public key length", (f: typeof fixture) => { f.device.x = "AA"; }],
  ["zero public key", (f: typeof fixture) => { f.device.x = "A".repeat(43); }],
  ["pairing ID", (f: typeof fixture) => { f.pairing += "x"; }],
  ["password", (f: typeof fixture) => { f.passphrase += "x"; }],
  ["KDF cost", (f: typeof fixture) => { f.iterations = 1; }],
] as const;
