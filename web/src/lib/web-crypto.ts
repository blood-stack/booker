type Bytes = Uint8Array<ArrayBuffer>;

// Keep this factory self-contained so browser conformance tests can load it directly.
export function webCrypto() {
  const { subtle } = globalThis.crypto;
  const aes = { name: "AES-GCM", length: 256 };
  const usages: KeyUsage[] = ["encrypt", "decrypt"];
  function requireSize(bytes: Bytes, size: number) {
    if (bytes.length !== size) throw new Error("Invalid cryptographic input length");
    return bytes;
  }
  function importKey(key: Bytes) {
    return subtle.importKey("raw", requireSize(key, 32), aes, false, usages);
  }
  async function passwordKey(passphrase: string, salt: Bytes) {
    if (!passphrase) throw new Error("Empty password");
    const password = new TextEncoder().encode(passphrase);
    const material = await subtle.importKey("raw", password, "PBKDF2", false, ["deriveKey"]);
    return subtle.deriveKey({
      name: "PBKDF2", hash: "SHA-256", salt: requireSize(salt, 16), iterations: 600000,
    }, material, aes, false, usages);
  }
  async function pairKey(local: CryptoKey, peer: Bytes, salt: Bytes, context: Bytes) {
    if (!context.length) throw new Error("Empty context");
    const pub = await subtle.importKey("raw", requireSize(peer, 32), "X25519", false, []);
    const shared = await subtle.deriveBits({ name: "X25519", public: pub }, local, 256);
    if (!new Uint8Array(shared).some(Boolean)) throw new Error("Zero shared secret");
    const material = await subtle.importKey("raw", shared, "HKDF", false, ["deriveKey"]);
    return subtle.deriveKey({
      name: "HKDF", hash: "SHA-256", salt: requireSize(salt, 32), info: context,
    }, material, aes, false, usages);
  }
  function seal(key: CryptoKey, nonce: Bytes, aad: Bytes, plaintext: Bytes) {
    if (plaintext.length > 65536) throw new Error("Oversized plaintext");
    return subtle.encrypt({
      name: "AES-GCM", iv: requireSize(nonce, 12), additionalData: aad, tagLength: 128,
    }, key, plaintext);
  }
  function open(key: CryptoKey, nonce: Bytes, aad: Bytes, ciphertext: Bytes) {
    if (ciphertext.length < 16 || ciphertext.length > 65552) throw new Error("Invalid ciphertext length");
    return subtle.decrypt({
      name: "AES-GCM", iv: requireSize(nonce, 12), additionalData: aad, tagLength: 128,
    }, key, ciphertext);
  }
  return { importKey, passwordKey, pairKey, seal, open };
}
