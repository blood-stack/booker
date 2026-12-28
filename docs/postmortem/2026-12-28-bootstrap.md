# Blood test totals on a warm cache

During Day 0, the first runner rejected a valid cached result. No data or deployment was affected.

## Evidence and status

The initial app manifest also needed the explicit FFI grant for the terminal host's libc capability. The app owns that permission. The pure core has no host capabilities. After compilation, the first runner accepted a clean run but returned exit 1 and "incomplete test run" for a repeated `scripts/check core/types.blood 8 --details`. Blood reported `ok listed=0 picked=9 executed=0 passed=9 failed=0 skipped=0 refused=0 cached=9`. The pattern required the line to end at refused=0. A memory search for "blood cached=9 test summary" surfaced a pointer input finding unrelated to compiler summaries.

The runner now permits the optional numeric cache count. Verify the same minimum twice and reject a higher threshold. Keep failed, skipped or refused tests disqualifying.

## Verification

`BLOOD_NO_VERDICT_CACHE=1 scripts/check core/types.blood 8 --details` ran nine tests and exited 0. Two warm runs also passed nine. Minimum 10 exited 1 with "9 tests passed, need 10". The host ignored a group-writable toolchain cache and selected its fallback. No cache permissions changed.

A separate test race surfaced under repetition. A signal sent on the first output byte could interrupt terminal entry. The PTY harness now waits for the host's final device attributes query, then checks raw mode, screen and cursor restoration, exit status and terminal settings. The worker reported 25 passes and the coordinator independently repeated all four exits. Signals during startup remain outside this check.

The original web launcher dry run pointed dev back to its own script and required static HTML for start. Both installed commands now dispatch directly to Next with the selected port. The offline package cache lacked several newly indexed versions. The first lock resolved compatible cached versions and a frozen offline install succeeded. These bootstrap checks make no claim about production readiness.
