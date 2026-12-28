# Day 0 architecture and evidence

Run the [smoke checks](smoke-tests.md) to reproduce the local bootstrap. Booker cannot yet store appointments, pair a device or serve accounts. Leave the [feature waves](../plans/booker.md#work-table) closed.

## Blood and host boundary

The Linux workspace pins Blood 0.0.25. `blood --version` exited 0 at store vintage e480e909. `blood pkg --help` exited 0. From app, `blood pkg add terminal --offline --caps Env --allow-ffi` exited 0. From the root, `blood pkg lock --offline` verified terminal, ansi and ui.tokens at 427981f4d5a5 (exit 0). Use the committed lock on subsequent builds. Never edit packages in the cache.

- The core declares no host capabilities. `bookercore.valid_span(Span) -> bool` requires start_utc < end_utc on signed 64-bit seconds. `bookercore.valid_revision(Revision) -> bool` requires a positive u64 version one above expected_version without wraparound. These checks alone do not validate a calendar event.
- The entry point is `booker.main`. The Linux probe provides `std.sys.SystemEnv`, `std.sys.SystemStdio`, `std.sys.SystemProcess`, `std.sys.SystemFs`, `terminal.HostSys`, `std.os.Libc` and `std.os.ExitCleanup`. The app grants terminal access to Env and FFI. Only the native package binds OpenSSL.
- The [terminal host](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/pkg/terminal/host.blood) calls used here are `Host.open_options(opts: HostOptions) -> Host`, `Host.read(mut h: Host, deadline: u64, mut dest: [u8]) -> i64` and `Host.close(move h: Host) -> i32`. The deadline uses `Host.now(h: Host) -> u64` in nanoseconds.

## Local observations

All results below are from Linux with synthetic inputs. Exit codes apply to the command in the first column.

| Check | Exit | Observation |
| --- | --- | --- |
| `scripts/check core/types.blood 8` | 0 | The first predicates passed six of nine before the fix. All nine pass with and without the verdict cache. |
| `scripts/check core/types.blood 10` | 1 | Nine passed, need ten. See the [runner incident](postmortem/2026-12-28-bootstrap.md). |
| `scripts/build`, then `scripts/probe-terminal` | 0 each | The PTY entered raw mode and restored settings, screen and cursor on q, SIGINT, SIGTERM and a runtime assertion after initialization. |
| `scripts/probe-https` | 0 | Loopback curl 8.5.0 refused an untrusted certificate (60), then accepted the test CA and returned ok (0). The Blood caller also rejected a redirect (1), a 1025-byte reply (63) and a slow relay (28). |
| `scripts/probe-snapshot` | 0 | SIGKILL after temporary-file fsync preserved the old envelope. Rename plus directory fsync published the replacement with mode 0600 in a 0700 directory. The new revision rejected the old AAD. Truncation, altered tags and a symlink were refused without overwriting the file or link target. |

Both harnesses exited 1 against the previous binary. Python creates an isolated server or private directory and drives the rebuilt [Blood probes](../app/host_probe.blood). The HTTPS probe uses `std.sys.command` and `std.sys.spawn_stdin` with an absolute curl executable, empty environment, no default configuration, HTTPS-only argv and a fixed synthetic header and body sent on stdin. It accepts only a local port and a test trust mode. Do not interpolate user input into curl configuration.

For recovery, Blood authenticates old and replacement fixture envelopes with OpenSSL. The harness kills a child after `std.sys.Fs.sync(fd, .Stable)` and before rename. Normal replacement uses `std.sys.AtomicFile.commit_durable(move temp, .Stable)`. Test keys and AAD are supplied separately. This does not simulate power loss or a concurrent attacker. A production store still has to persist complete authenticated state, handle locking and reject races. No daemon or IPC has been built.

With BLOOD_CC pointing to scripts/cc, BLOOD_OFFLINE=1 and BLOOD_NO_VERDICT_CACHE=1, `blood check --frozen`, `blood lint --frozen` and `blood test --frozen` each exited 0. The compiler reported zero lint findings and 24 executed tests, all passed. The calendar, pairing and sync contract examples first failed on overlap, an invalid poll interval and a reused account ID. Both loaders now agree on the examples.

## Native crypto eligibility

Both [std.crypto](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/std/crypto/README.md) and [pkg/http](https://github.com/anomalyco/blood/blob/427981f4d5a53da52eaa1f70b75170bd23c2de46/pkg/http/README.md) explicitly warn against production use. Do not use either for secrets.

`pkg-config --exists openssl` and a Clang 19 include check for openssl/evp.h exited 1. System libcrypto.so.3 was present. The Node header set belonged to a different patch release. On Ubuntu 24.04 amd64, `scripts/prepare-openssl` exited 0 after checking the matching libssl-dev 3.0.13-0ubuntu3.18 download against the local APT index and extracting headers only. Nothing was installed system-wide. A compiled version comparison against OpenSSL_version_num returned 0 with 3.0.13 on both sides. A second setup call reused the local files. See [fixture boundaries](crypto-and-pairing.md).

## Web runtime

`serve-web --init` in web exited 0. The installed wrapper dispatches Next directly and chooses a free port for development and production. Node 22.15.0, pnpm 9.15.4, Next 15.5.31, TypeScript 5.9.3, Vitest 3.2.7 and Playwright 1.58.2 were exercised.

`pnpm --dir web install --offline --frozen-lockfile --ignore-scripts`, `typecheck`, `lint`, `test`, `build` and `test:browser` each exited 0. The final suite covers 20 Vitest cases and six Playwright cases. No credentials were needed. The health endpoint originally returned 200 in the negative test. It now returns 503 and a no-store response if DATABASE_URL, GITHUB_CLIENT_ID or GITHUB_CLIENT_SECRET is blank or absent. All three were absent locally. The synthetic positive case checks presence only. No value is returned, no database connection is attempted and no remote environment was inspected. Both local and tailnet URLs returned the expected 503. See [route evidence](vercel-subpath.md).

[Neon via Vercel Marketplace](https://vercel.com/marketplace/neon) remains the proposed SQL provider. Its listing starts at $0. [Neon's pricing](https://neon.com/pricing) lists usage-based Launch compute at $0.106 per CU-hour and storage at $0.35 per GB-month at review time. Reconfirm the actual integration price and limits before provisioning. The CLI listed free_v3 for Neon. Installation stopped at the human Marketplace terms step. No billing, OAuth account, preview database or production database was configured. Keep environments isolated.
