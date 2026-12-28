# Synthetic encryption vectors

Use [crypto.json](../fixtures/crypto.json) to compare byte-level results in each runtime. The passphrase, keys, salts and nonces are public test inputs. Never use them for real data. The fixture does not grant account access.

## Byte layout

Binary fields are unpadded base64url. Encode text as UTF-8 without normalization. Each envelope stores nonce (12 bytes), ciphertext and tag (16 bytes) separately for inspection. Concatenate ciphertext then tag for AES-256-GCM. For production, generate a fresh nonce for every encryption under the same key.

| Fixture | Key and authenticated context |
| --- | --- |
| vault | Derive a 32-byte key from the passphrase and 16-byte salt with PBKDF2-HMAC-SHA256, 600000 iterations. Wrap the 32-byte VEK with empty additional data. |
| live | Encrypt the exact UTF-8 event bytes with the VEK. Authenticate the compact array `["booker.event.v1",account,id,1,false]`. |
| tombstone | Authenticate empty plaintext under the VEK with `["booker.event.v1",account,id,2,true]`. |
| pair | Use the ephemeral X25519 shared secret as HKDF-SHA256 input with the 32-byte pairSalt. Use the compact array `["booker.pair.v1",account,pairing,device.x,browser.x]` as both HKDF info and authenticated data. Wrap the VEK with the derived 32-byte key. |

The two private JWK fields exist only to make the test deterministic. Each x field holds a raw 32-byte public key. Validate key lengths and reject an all-zero shared secret. Unsupported clients must stop. Never substitute a weaker algorithm.

## Verification boundary

`pnpm --dir web test` and `pnpm --dir web test:browser` exited 0. The original unverified stub failed in both engines. Node produced the four envelopes, each engine opened and reproduced them, and Node reopened the results. Tests run in installed Chrome and Playwright WebKit with an iPhone profile on loopback. The probe checks account, event ID, version, tag, nonce length, key length, zero public key, pairing ID, passphrase and iteration changes. It uses a fixed ordered event and does not implement a general canonical JSON codec.

The browser runs the same [Web Crypto adapter](../web/src/lib/web-crypto.ts) as Node. Only the fixture loader uses fixed secrets. It does not test a physical phone, an HTTPS preview, production key custody, OAuth, unlock UI or the pairing relay. The [pairing protocol](../plans/booker.md#pairing-and-account-api) still requires manual comparison, confirmation, rate limits and single-use consumption.

## Blood and OpenSSL

`scripts/probe-crypto --details` disables cached verdicts, reads the same JSON in Blood and rebuilds the executable. The all-reject shim failed six of the original ten tests (exit 1). The OpenSSL implementation passed all ten (exit 0). The final suite passes eleven including the 64 KiB limit, oversized inputs and short output buffers. Both peers derived the same wrap key. Blood sealed each stored plaintext to the fixed bytes and opened each stored payload. This comparison uses the common file as the interchange. No live network or account was involved. The executable also opened a fresh randomly keyed message. A wrong password and changed identity, version or tag released no plaintext. Bad key, salt or nonce sizes and an all-zero public key failed.

`bookernative.Crypto` provides random, pbkdf2, seal, open and pair_key. The five slice bindings return i32 with 1 for success. The [C boundary](../bookernative/crypto.c) keeps OpenSSL context pointers local, uses EVP, RAND and PKCS5_PBKDF2_HMAC, cleans the shared secret and copies decrypted bytes only after tag verification. It rejects plaintext over 65536 bytes. Use the lengths in this document and allocate exactly plaintext length plus 16 for seal or ciphertext length minus 16 for open. The fixture loader is test code. Validate untrusted envelopes separately before using these primitives. No independent audit has been performed.
