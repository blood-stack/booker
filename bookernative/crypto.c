// Blood passes each slice as (pointer, size_t). No EVP handles escape this file.
#include <limits.h>
#include <string.h>
#include <openssl/crypto.h>
#include <openssl/evp.h>
#include <openssl/kdf.h>
#include <openssl/rand.h>

typedef unsigned char byte;
enum { KEY = 32, NONCE = 12, TAG = 16, MAX_PLAIN = 65536 };

int booker_random(byte *out, size_t len) {
    return len > 0 && len <= INT_MAX && RAND_bytes(out, (int)len) == 1;
}

int booker_pbkdf2(const byte *password, size_t plen, const byte *salt, size_t slen,
                  byte *out, size_t cap) {
    if (!plen || plen > INT_MAX || slen != 16 || cap != KEY) return 0;
    return PKCS5_PBKDF2_HMAC((const char *)password, (int)plen, salt, 16,
                             600000, EVP_sha256(), KEY, out) == 1;
}

int booker_pair_key(const byte *secret, size_t n, const byte *peer, size_t p,
                    const byte *salt, size_t s, const byte *info, size_t len,
                    byte *out, size_t cap) {
    if (n != KEY || p != KEY || s != KEY || !len || len > INT_MAX || cap != KEY) return 0;
    EVP_PKEY *local = EVP_PKEY_new_raw_private_key(EVP_PKEY_X25519, NULL, secret, n);
    EVP_PKEY *remote = EVP_PKEY_new_raw_public_key(EVP_PKEY_X25519, NULL, peer, p);
    EVP_PKEY_CTX *dh = local ? EVP_PKEY_CTX_new(local, NULL) : NULL;
    EVP_PKEY_CTX *hk = EVP_PKEY_CTX_new_id(EVP_PKEY_HKDF, NULL);
    byte shared[KEY], zero[KEY] = {0};
    size_t size = sizeof shared;
    int ok = remote && dh && hk &&
        EVP_PKEY_derive_init(dh) == 1 &&
        EVP_PKEY_derive_set_peer(dh, remote) == 1 &&
        EVP_PKEY_derive(dh, shared, &size) == 1 && size == KEY &&
        CRYPTO_memcmp(shared, zero, KEY) != 0 &&
        EVP_PKEY_derive_init(hk) == 1 &&
        EVP_PKEY_CTX_set_hkdf_md(hk, EVP_sha256()) == 1 &&
        EVP_PKEY_CTX_set1_hkdf_salt(hk, salt, KEY) == 1 &&
        EVP_PKEY_CTX_set1_hkdf_key(hk, shared, KEY) == 1 &&
        EVP_PKEY_CTX_add1_hkdf_info(hk, info, (int)len) == 1 &&
        EVP_PKEY_derive(hk, out, &cap) == 1 && cap == KEY;
    OPENSSL_cleanse(shared, sizeof shared);
    EVP_PKEY_CTX_free(hk);
    EVP_PKEY_CTX_free(dh);
    EVP_PKEY_free(remote);
    EVP_PKEY_free(local);
    return ok;
}

static int gcm(int seal, const byte *key, const byte *nonce, const byte *aad, size_t a,
               const byte *in, size_t len, byte *out) {
    if (len > MAX_PLAIN || a > INT_MAX) return 0;
    EVP_CIPHER_CTX *ctx = EVP_CIPHER_CTX_new();
    // Never copy unauthenticated plaintext into the caller's buffer.
    byte *tmp = OPENSSL_malloc(len + TAG);
    int written = 0, extra = 0;
    int ok = ctx && tmp &&
        EVP_CipherInit_ex2(ctx, EVP_aes_256_gcm(), key, nonce, seal, NULL) == 1 &&
        (!a || EVP_CipherUpdate(ctx, NULL, &extra, aad, (int)a) == 1) &&
        (!len || EVP_CipherUpdate(ctx, tmp, &written, in, (int)len) == 1) &&
        written == (int)len &&
        (seal || EVP_CIPHER_CTX_ctrl(ctx, EVP_CTRL_GCM_SET_TAG, TAG, (void *)(in + len)) == 1) &&
        EVP_CipherFinal_ex(ctx, tmp + written, &extra) == 1 && extra == 0 &&
        (!seal || EVP_CIPHER_CTX_ctrl(ctx, EVP_CTRL_GCM_GET_TAG, TAG, tmp + len) == 1);
    if (ok && (seal || len)) memcpy(out, tmp, seal ? len + TAG : len);
    OPENSSL_clear_free(tmp, len + TAG);
    EVP_CIPHER_CTX_free(ctx);
    return ok;
}

int booker_seal(const byte *key, size_t k, const byte *nonce, size_t n,
                const byte *aad, size_t a, const byte *in, size_t len,
                byte *out, size_t cap) {
    return k == KEY && n == NONCE && cap >= TAG && cap - TAG == len &&
        gcm(1, key, nonce, aad, a, in, len, out);
}

int booker_open(const byte *key, size_t k, const byte *nonce, size_t n,
                const byte *aad, size_t a, const byte *in, size_t len,
                byte *out, size_t cap) {
    return k == KEY && n == NONCE && len >= TAG && len - TAG == cap &&
        gcm(0, key, nonce, aad, a, in, cap, out);
}
