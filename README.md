# booker

Booker aims to let you edit a calendar offline in a terminal and sync it to your phone.

**Day 0 bootstrap.** The Blood executable and Next.js test server exercise platform and encryption checks. Calendar commands, accounts and a hosted service are still gated. Do not use real data.

The goal is to let you change an appointment on a disconnected laptop and see it on your phone after reconnecting. If both devices changed the same appointment, Booker should keep a visible copy of the competing edit.

## Where the data goes

| Planned component | Responsibility |
| --- | --- |
| Blood core | Calculate dates, expand recurring events and resolve edits without network access. |
| Local daemon, CLI and terminal UI | Save encrypted edits before acknowledging them and retry when connectivity returns. |
| Next.js web client | Unlock the vault locally, edit offline and approve a terminal by matching its key fingerprint. |
| Vercel and Neon Postgres | Relay ciphertext and consume each pairing grant once, even when two requests arrive together. |

The relay would still see account and device information, event counts, ciphertext sizes and sync timing. The design also depends on trusted browser code. [Review the trust boundaries](plans/booker.md#identity-and-trust) before evaluating the encryption claims.

## Run the bootstrap

Use Linux, Blood 0.0.25, Clang 19 with LLD, Python 3, curl at `/usr/bin/curl` and OpenSSL 3. Start in the repository root. Fetch the locked Blood packages once. With system OpenSSL development files already present, skip the header helper. Its fallback only supports Ubuntu 24.04 amd64 with matching APT metadata. It verifies and extracts headers under ignored pkg/ without installing packages.

```sh
blood pkg fetch
scripts/prepare-openssl
scripts/check core/types.blood 8
scripts/probe-crypto
scripts/probe-terminal
scripts/probe-https
scripts/probe-snapshot
```

Use `CLI_PLAIN=1` for plain script output and `--details` on check or build for compiler diagnostics. The build writes `./booker`. Running it without arguments prints the bootstrap status. All test keys are public.

For web checks use Node 22.15.0, pnpm 9.15.4, Google Chrome and the Playwright WebKit runtime. Leave DATABASE_URL, GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET unset.

```sh
pnpm --dir web install --frozen-lockfile --ignore-scripts
pnpm --dir web test
pnpm --dir web build
pnpm --dir web test:browser
pnpm --dir web start
```

The local health URL ends in `/booker/api/health`. HTTP 503 is expected without credentials. No calendar page is served.

Read the [architecture and evidence](docs/architecture.md), [smoke tests](docs/smoke-tests.md), [encryption fixtures](docs/crypto-and-pairing.md), [sync contract](docs/sync-protocol.md) and [routing checks](docs/vercel-subpath.md). The [gate ledger](plans/booker.md#evidence-and-day-0) decides when a [feature assignment](prompts/booker.md) can start.
