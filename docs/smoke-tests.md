# Day 0 smoke tests

Run these checks from the repository root on Linux. Prepare the [toolchain and dependencies](../README.md#run-the-bootstrap) first. Use synthetic data and leave credentials unset.

## Blood

- **Action** — Run `scripts/check core/types.blood 8` twice, then `scripts/check core/types.blood 10`.
  **Expected** — Nine tests pass on each of the first two calls. The last exits 1 because nine is below ten.
- **Action** — Run `scripts/probe-crypto`, then `./booker --plain`.
  **Expected** — The probe rebuilds the executable and verifies the shared vectors and a fresh key round trip. The executable reports bootstrap status on stderr without a glyph. It does not connect or save data.
- **Action** — Run `scripts/probe-terminal`, `scripts/probe-https` and `scripts/probe-snapshot`.
  **Expected** — Each exits 0. The terminal restores the PTY on q, SIGINT, SIGTERM and runtime assertion. Blood runs curl against a TLS relay, refuses untrusted certificates, redirects, large replies and slow responses, and accepts the supplied test CA. A killed writer leaves the prior snapshot intact. The replacement is private and truncated data survives a refused write.
- **Action** — Set BLOOD_CC to the absolute path to scripts/cc and BLOOD_OFFLINE to 1. Run `blood check --frozen`, `blood lint --frozen` and `blood test --frozen`.
  **Expected** — No compiler errors, lint findings or failing, skipped or refused tests. Set BLOOD_NO_VERDICT_CACHE to 1 for a fresh test run after editing fixtures.

## Web

- **Action** — Run `pnpm --dir web typecheck`, `pnpm --dir web lint`, `pnpm --dir web test`, `pnpm --dir web build`, then `pnpm --dir web test:browser`. Leave loopback port 31971 free for the test process.
  **Expected** — The build needs no secrets. Both browsers reproduce the fixture and reject altered inputs. The health, slash, prefix and chunk checks pass. Mobile WebKit uses an emulated device profile.
- **Action** — Run `pnpm --dir web start` and load the printed local and tailnet health URLs. Stop with Ctrl-C. For development use `pnpm --dir web dev` and rebuild before testing production again.
  **Expected** — Each URL returns HTTP 503 with `{"configured":false}` and Cache-Control no-store when any required setting is missing. The port advances if 3000 is busy. The test endpoint checks presence only. A phone needs the same tailnet. Browser cryptography on a phone requires HTTPS.
