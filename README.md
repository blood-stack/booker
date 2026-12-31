# booker

**Edit a calendar offline in a terminal, sync it to your phone when the connection returns, and keep a visible copy of the competing edit instead of silently losing one.**

[Run](#run-the-bootstrap) · [Architecture](docs/architecture.md) · [Smoke tests](docs/smoke-tests.md) · [Crypto and pairing](docs/crypto-and-pairing.md) · [Sync contract](docs/sync-protocol.md) · [Plan](plans/booker.md)

![The repository's social card](assets/social-preview.png)

*The 1280 × 640 social card committed with the plan. It is artwork, not a screenshot: the bootstrap serves no calendar page.*

The goal is the ordinary case, not a demo: change an appointment on a disconnected laptop, then see it on your phone after reconnecting. If both devices changed the same appointment, Booker keeps both versions and shows the conflict rather than picking a winner. Edits are encrypted before they leave the device, saved before they are acknowledged, and retried until the server confirms them.

**Day 0 bootstrap.** The Blood executable, the native OpenSSL boundary and a Next.js server exercise platform and encryption checks. Calendar commands, accounts and a hosted service are still gated. Do not use real data.

## Where the data goes

| Planned component | Responsibility |
| --- | --- |
| Blood core | Calculate dates, expand recurring events and resolve edits without network access. |
| Local daemon, CLI and terminal UI | Save encrypted edits before acknowledging them and retry when connectivity returns. |
| Next.js web client | Unlock the vault locally, edit offline and approve a terminal by matching its key fingerprint. |
| Vercel and Neon Postgres | Relay ciphertext and consume each pairing grant once, even when two requests arrive together. |

The relay would still see account and device information, event counts, ciphertext sizes and sync timing, and the design also depends on trusted browser code. Read the [identity and trust](plans/booker.md#identity-and-trust) section before evaluating any encryption claim.

## Run the bootstrap

Linux, Blood 0.0.25, Clang 19 with LLD, Python 3, curl at `/usr/bin/curl` and OpenSSL 3. Start in the repository root. With system OpenSSL development files present, skip `scripts/prepare-openssl`; its fallback only supports Ubuntu 24.04 amd64 with matching APT metadata, verifies and extracts headers under the ignored `pkg/`, and installs no packages.

```sh
blood pkg fetch
scripts/prepare-openssl
scripts/check core/types.blood 8
scripts/probe-crypto
scripts/probe-terminal
scripts/probe-https
scripts/probe-snapshot
```

`scripts/check FILE MIN` selects the pinned compiler, checks packages, lints the source, runs the sibling tests and requires the real passed count to meet `MIN`. Use `CLI_PLAIN=1` for plain script output and `--details` on check or build for compiler diagnostics. `scripts/build` writes `./booker`; running it with no arguments prints the bootstrap status on stderr. All test keys are public.

The recorded Day 0 evidence: nine tests pass on `core/types.blood` (and a raised minimum of ten exits 1 on purpose), the crypto probe reproduces fixed vectors and a fresh key round trip, the terminal probe restores the PTY on `q`, SIGINT, SIGTERM and a runtime assertion, the HTTPS probe refuses untrusted certificates, redirects, large and slow replies, and the snapshot probe survives a killed writer. The bootstrap milestone covers 24 Blood tests, 20 Vitest tests and six Playwright checks; workspace lint and both builds passed.

## Web checks

Node 22.15.0, pnpm 9.15.4, Google Chrome and the Playwright WebKit runtime. Leave `DATABASE_URL`, `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` unset.

```sh
pnpm --dir web install --frozen-lockfile --ignore-scripts
pnpm --dir web test
pnpm --dir web build
pnpm --dir web test:browser
pnpm --dir web start
```

The local health URL ends in `/booker/api/health`; without credentials it returns HTTP 503 with `{"configured":false}` and `Cache-Control: no-store`. The port advances if 3000 is busy. A phone needs the same tailnet, and browser cryptography on a phone needs HTTPS.

## Honest limits

- No database, account system or production service exists. [G2 is blocked](docs/vercel-subpath.md): the production host returns 404 for Booker. An isolated Vercel preview of `b7cbed4` passed health, redirect and chunk checks, but host forwarding is unverified.
- G3 is partial: the secret-free build and no-store 503 checks pass, free Neon preview and GitHub OAuth setup are authorized, but both need human sign-in and Marketplace acceptance.
- G4 is local evidence only. Fixed vectors reproduce across Blood, Node, Chrome and mobile-emulated WebKit; production integration and HTTPS mobile behaviour are unverified.
- No calendar page is served, and every estimate in the plan is marked unverified.
- The plan says no feature work is authorized by this log. Treat the gate ledger as the entry point, not the README.
- No license file is present in this repository.

## Docs

[Architecture and evidence](docs/architecture.md) · [Smoke tests](docs/smoke-tests.md) · [Crypto and pairing](docs/crypto-and-pairing.md) · [Sync contract](docs/sync-protocol.md) · [Routing checks](docs/vercel-subpath.md) · [Plan and gate ledger](plans/booker.md) · [Postmortems](docs/postmortem/)
