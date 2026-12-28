# Booker v1 delivery plan

Use this plan to verify the platform, freeze the protocol and deliver a local calendar across terminal and web. Start with the gate ledger. Only the coordinator can open a wave.

**Status — Day 0 local bootstrap verified. Feature waves closed.** An isolated preview exists. No database, account system or production service exists. The eight original work areas below are split into smaller ownership slices. Estimates are unverified. The work table is a dependency map until every gate passes. Do not issue feature assignments before then.

## Day 0 work log

Started from clean main at 646127d. The coordinator retains gate decisions, shared configuration, dependency locks, evidence and integration. The requested single worker assists with local bootstrap only. No feature cards, live services, provisioning or promotion. Standard OpenSSL headers were missing. After authorization for dependency downloads, the coordinator verified matching headers against the distribution index and runtime. Test the native boundary without installing OS packages.

| Job | Goal | Owned files | Forbidden | Done-check | Role |
| --- | --- | --- | --- | --- | --- |
| booker-bootstrap | Offline scaffold and fixture probes | core/types*.blood, app/main.blood, app/contracts_tests.blood, app/crypto*.blood, app/host_probe*.blood, bookernative sources, scripts/check, scripts/build, scripts/cc, scripts/probe-*, fixtures, web/src, web/tests | Config, locks, plan, docs, vendor, feature cards, outside repos | `scripts/check core/types.blood 8`, reject raised minimum, `scripts/build`, web tests and build | Writer |

- [x] Confirm baseline, dependency authority and compiler pin.
- [x] Verify offline core, app build and terminal cleanup.
- [x] Verify the native OpenSSL boundary and byte parity with the same fixed fixture.
- [x] Verify web build, missing-secret response and synthetic fixture parity.
- [x] Record remaining gates and review the scaffold diff.
- [ ] Rerun the checks before any feature launch. Roll back by reverting the scaffold commit. No user data or live routes change.

### Review and remaining gates

- **G1 passed locally.** [Linux evidence](../docs/architecture.md) covers the pinned compiler, frozen packages, nine core tests, raised minimum rejection, compiled OpenSSL shim and terminal restoration. The compiled Blood probes rejected untrusted TLS, redirects, slow and oversized responses. Authenticated recovery survived a pre-rename kill and rejected damaged data and symlinks.
- **G2 blocked.** [Public routes and CSS](../docs/vercel-subpath.md) were rechecked. The production host still returns 404 for Booker. An isolated Vercel preview of b7cbed4 passed health, redirect and chunk checks. Host forwarding remains unverified.
- **G3 partial.** The secret-free web build and no-store 503 checks passed. Pricing was reviewed. Free preview Neon and GitHub OAuth setup are authorized. Neon requires human Marketplace terms acceptance and GitHub requires browser sign-in. No production setup is authorized.
- **G4 local evidence.** [Fixed vectors](../docs/crypto-and-pairing.md) reproduce across Blood, Node, Chrome and mobile-emulated WebKit. Verify production integration and HTTPS mobile behavior before opening sync. No feature work is authorized by this log.

The bootstrap milestone `feat(booker): verify local calendar platform and encryption gates` covers 24 Blood tests, 20 Vitest tests and six Playwright checks. Workspace lint, web lint, both builds and the native probes passed.

Read [the smoke checks](../docs/smoke-tests.md) for reproduction and the [sync contract](../docs/sync-protocol.md) for conflict handling. If a check regresses, keep the affected gate closed. Do not use real data. Next steps are preview credential setup, host routing verification and mobile HTTPS checks. See [preview results](../docs/vercel-subpath.md#isolated-preview-2026-12-28). No feature workers started.

## Evidence and Day 0

Record command, exit status and sanitized output in the named documents. Replace previews of expected results with observations. Keep secrets, account identifiers and machine paths out of the log.

- [x] G5. Before initialization, `ls -A` exited 0 with empty output. `git status --short` exited 128 outside Git. After `git init -b main`, status was empty. Preserve this planning commit.
- [x] G1. `blood --version` exited 0 with `blood 0.0.25 (store vintage #e480e909)`. Pin 0.0.25. The proposed older pins are stale. `blood pkg --help` lists add and lock. Use those commands to pin dependencies, ignore pkg/ and .worktrees/, never edit vendored sources. Create workspace.blood with core and app, packages bookercore and booker, and only the G1-proven native boundary. Copy the **contract** of banger/scripts/check lines 3–10. It takes a source path and derives the sibling test path. Passing the draft's test path would double the suffix.
- [x] In docs/architecture.md prove a real build and round trip for each adapter. In the Blood compiler tree, std/crypto/README.md and pkg/http/README.md explicitly warn against production use. Treat this as a failed production eligibility check even if their tests pass. Prefer bookernative binding maintained OpenSSL 3 EVP/RAND through supported FFI. Add a tiny C shim only for calls Blood cannot bind safely. The system exposes libcrypto.so.3 but pkg-config did not find openssl, libcurl or sqlite3. Block if headers or verified bindings are unavailable. Never invent ABI declarations or install OS packages. Probe HTTPS using argv-only curl with default config disabled, HTTPS only, certificate checks, bounded time and size, no redirects, tokens and body via stdin, no shell or secret argv. Test a refused certificate. Probe pkg/terminal host cleanup and encrypted snapshot crash recovery. pkg/bsqlite exists but a single writer and atomic snapshot avoid a DB dependency.
- [ ] G2. [Site source](https://github.com/blood-stack/bloodstack-site/blob/b3626ddcbf3834dc17a5ac8540057d36e6d6a6c9/vercel.json) serves static plans/prototype with Brightwick rewrites. There is no Next host config to edit. [Live CSS](https://bloodstack.dev/style.css) matched style.css lines 1–9. In docs/vercel-subpath.md record a fresh comparison, preview routes, redirects, asset probes and destination. See routing below.
- [ ] G3. Choose [Neon via Marketplace](https://vercel.com/marketplace/neon) for SQL transactions and rate limits. Turso requires a different SQL concurrency design. Supabase bundles auth but adds a second account model. Skip Redis and do not rely on stated free quotas. Confirm current cost before provisioning. Use isolated preview and production databases, server-only DATABASE_URL and GitHub OAuth credentials. Verify variable names without printing values. Run serve-web --init in web/, pin Next App Router, TypeScript, pnpm, Vitest and Playwright, commit the lockfile. Run pnpm build without secrets and verify missing runtime secrets fail closed. Record evidence in docs/architecture.md.
- [ ] G4. Node v22.15.0 generated an X25519 key. This alone proves no interoperability. Freeze fixtures/crypto.json and docs/crypto-and-pairing.md using synthetic fixed keys, salts, nonces, AAD, UTF-8 bytes, ciphertext, tag and wrapped key. Prove exact bytes and reciprocal decrypt in Node, Chrome, mobile WebKit and Blood using production adapters. Reject altered identity, version, tag, nonce length, malformed keys and all-zero shared secret. Block unsupported clients. Never downgrade. No sync implementation before this passes.

Coordinator owns bootstrap and gate probes. Create scripts/check, scripts/build, the web build/test harness, shared manifests, app entry point, fixture loaders and adapter interfaces first. Verify offline type check, lint and tests on core/types.blood (minimum 8). Verify the check rejects a raised minimum. Commit interfaces, docs/sync-protocol.md, gate evidence and updated plan before branching. Network, paid resources, external account setup and production promotion stay with the coordinator under explicit authorization. Worker launch requires a separate request.

## Contracts to freeze

### Identity and trust

Use GitHub OAuth authorization code with state and PKCE for passwordless account access. Explicit v1 choice for the developer audience. Use the immutable provider ID, discard provider tokens after identity lookup. Never use a login credential as the vault secret. Rotate random session IDs at sign-in, persist hashes only, set host-only Secure HttpOnly SameSite=Lax cookies with Path=/booker. Check canonical Origin and session-bound CSRF token on browser mutations. Return generic errors. No permissive CORS. Use no-store on every API response including failures. Use nonce-based restrictive CSP, no third-party scripts, analytics, sensitive logs or API caching.

The database is an untrusted ciphertext store. The delivered browser code and every app on bloodstack.dev share an origin and must be trusted. Cookie paths do not isolate scripts or IndexedDB. Review sibling scripts and service workers before launch. Disclose size, counts, device metadata, account identity, timing, network visibility, rollback limits and backup retention at /booker/privacy. Revocation cuts future access and cannot erase downloaded data. A lost passphrase without an unlocked device means lost data.

Browser generates a 32-byte VEK. Wrap with Web Crypto PBKDF2-HMAC-SHA256 (600000 iterations, random 16-byte salt, UTF-8 passphrase, 32-byte KEK) and AES-256-GCM. Persist only salt, fixed validated parameters and wrapped key. Unlock in memory. AES-256-GCM uses fresh random 12-byte nonces and appended 16-byte tags. Encode binary as unpadded base64url. For events use UTF-8 AAD of canonical array ["booker.event.v1",account_id,event_id,version,deleted]. Authenticate tombstones too. Reject lower known versions. AAD alone cannot detect whole-store rollback.

### Pairing and account API

All paths below are relative to /booker/api. Follow [RFC 8628](https://www.rfc-editor.org/rfc/rfc8628) polling semantics. Use parameterized SQL, strict JSON bounds, DB time and unique indexes. Store users, hashed sessions, devices, pairing_sessions, rate buckets and events. Scope every resource query to authenticated account. Persist device name, OS, public key, timestamps, revocation and SHA-256 token hash. Never persist raw bearer tokens or codes server-side.

1. POST pair/start takes device_name, os, arch, client_version and ephemeral raw X25519 pubkey. Restrict display fields to printable bounded text. Return device_code (32 random bytes), user_code (8 unbiased symbols from ABCDEFGHJKMNPQRSTUVWXYZ23456789 formatted XXXX-XXXX), verification_uri https://bloodstack.dev/booker/pair, expires_in 300 and interval 5. Hash device codes with SHA-256 and short codes with server-keyed HMAC-SHA256. Retry active collisions. Keep device_code in CLI memory only.
2. Limit start and lookup separately to five attempts per trusted IP per five minutes in atomic SQL buckets. Expire buckets and sessions. POST pair/lookup accepts manually entered user_code, requires authenticated session and unlocked client, ignores query parameters. Return generic invalid/expired feedback. Bind confirmation to session, pairing ID and exact public key. Show name, OS, architecture, truncated trusted source prefix, scope “Sync encrypted calendar events” and SHA-256 fingerprint. Require matching at least 128 displayed bits on both screens. Show “Only approve if YOU just ran booker connect on this machine.” Offer explicit approve and deny.
3. POST pair/approve conditionally transitions pending to approved or denied before expiry. Browser uses ephemeral X25519, HKDF-SHA256 and AES-GCM. Bind account, pairing ID and both raw public keys in canonical wrap context ["booker.pair.v1",account_id,pairing_id,device_pubkey,browser_pubkey] as HKDF info and AAD. Return browser public key, fresh 32-byte salt, nonce and wrapped VEK through the relay. No server-side proof of unlock is implied.
4. POST pair/poll accepts only device_code. Respect authorization_pending, slow_down (+5 seconds thereafter), access_denied and expired_token. Consume approved once with conditional update and device insert in one transaction. Return device_token (32 random bytes), device_id, user_id, pairing_id and wrapped_vek_device once. Erase pending secrets. Lost response requires new pairing. Unwrap before saving and first pull. GET devices and POST devices/{id}/revoke support authorized web and CLI. Recheck revocation per request and return 401 immediately.
5. DELETE account requires fresh web authentication and explicit destructive confirmation. Cascade through all account rows and pending approvals, purge local cache and invalidate sessions. Verify a second client loses access. Offer local plaintext JSON and ICS before deletion.

### Calendar and replication

Pure bookercore takes time, IDs and zone transitions as inputs. No C, I/O, environment, clocks or network. Use checked arithmetic and recoverable parsing. Clients share fixture bytes for canonical JSON (RFC 8785, integer-only numbers, reject duplicate keys). Event v1 includes title, description, location, url, notes, attendees, calendar_id, color, reminders, all_day, tzid, start_utc, end_utc, local dates for all-day events and optional rrule. Use ISO dates, UTC seconds, exclusive end and opaque UUIDs. Require valid ranges and UTF-8, cap plaintext at 64 KiB and reject unknown schema without overwriting data.

Monday weeks. Expand daily, weekly, monthly and yearly rules within the requested range. Support interval and either count or inclusive until. Skip impossible dates and nonexistent local occurrences, choose earlier repeated instant, keep wall time across DST. Reject nonexistent initial times. Load IANA transitions from system TZif outside core, support fixed offsets, test browser parity. Cap expansion at 10000 occurrences and report truncation. Edit recurring series as a unit. Half-open intervals overlap only when both starts precede the opposite end. Export RFC 5545 with stable UID, escaped text, CRLF, UTF-8 safe folding and zone-aware recurrence.

GET sync/pull?cursor=0&limit=200 returns rows ordered by increasing seq, next_cursor and has_more. Use decimal strings for 64-bit cursors. POST sync/push accepts up to 200 rows with event_id, expected_version, version, deleted, nonce, ciphertext. Version starts at 1 and advances by one. Return accepted with seq or conflict with encrypted current row. Keep one latest row per account and ID. Serialize writes under an account row lock **before** allocating seq. [Sequences](https://www.postgresql.org/docs/current/functions-sequence.html) alone do not enforce commit order. Exact encrypted retries return the original acceptance. Never advance a pull cursor from push acknowledgments.

Commit a validated pull page, queue and cursor atomically. Stop on authentication failure or malformed envelopes. Preserve dirty concurrent edits under fresh IDs as visible conflict copies. Persist the mapping before retry to avoid duplicates. Tombstones remain indefinitely and win at the original ID. Preserve an edit displaced by deletion as a separate recoverable copy. Never silently overwrite. Apply the same cases in Blood and TypeScript.

### Clients and routing

Linux first. Use needs/provide for storage, HTTPS, clock and crypto. A single daemon owns the encrypted snapshot and dirty queue. Auto-start on first command under an exclusive lock. Bind only 127.0.0.1 on an ephemeral port. Publish port and random bearer in a user-only runtime file. Reject browser origins, foreign hosts and missing bearer. Keep ~/.config/booker/auth.json (token, account, device and VEK) and runtime files at 0600 in 0700 directories. Reject symlinks. Write temporary file, fsync, rename and fsync directory before acknowledging writes. Local account compromise can read credentials. Preserve corrupt snapshots. Back off with jitter to five minutes. Manual sync and SIGUSR1 wake immediately. Stop on 401 and preserve queued edits.

CLI commands are connect, status, devices, revoke ID, add, edit ID, list [today|week|month], rm ID, sync, daemon, ui and export --ics or --json. Add and edit prompt for event fields in the terminal to avoid shell history. Send progress to stderr. Keep exports clean. Support --plain, NO_COLOR and --details without exposing secrets. Restore terminal on q, SIGINT, SIGTERM and runtime trap through the proven host mechanism. Use truecolor, 256-color fallback and text labels. Month, Week, Agenda with Tab, hjkl/arrows, t today, n quick-add (14:00-15:00 Dentist), e edit, d delete, s sync, p devices. Show selection, conflicts, lock and queue. Split at 100 columns, stack below. Sanitize event text before rendering.

Use Hack regular/bold, monospace fallback, ground #0a0a0a, surface #131211, rule #343230, red #ea2a43, red text #ff4258, ink #f4f2ee, body #a8a5a0. Verify text contrast ≥4.5:1 including buttons. Use 1px borders, 0–2px radius, labeled status and visible focus. At ≥1024px show mini-month, calendar filters, devices, privacy and sync rail. Add Today navigation, Month/Week/Day/Agenda, local search and New Event. Support arrows, j/k, t/n/m/w/d/a/s, slash, Cmd-K and Escape outside inputs. Collapse rail on tablets. Below 768px default to month strip and agenda, with month grid, day timeline, sticky date, Agenda/Month/Pair/Settings tabs, floating add button, swipe navigation and safe-area bottom sheet. Use native date/time and ≥44px targets. IndexedDB stores encrypted rows, wrapped key, cursor and durable queue per account. Unlock offline after reload. Cache only static shell assets, never API or personalized responses.

Set Next basePath /booker and assetPrefix /booker-static. Follow [multi-zones](https://nextjs.org/docs/app/guides/multi-zones). Resolve BOOKER_ORIGIN to a verified fixed HTTPS deployment origin in the host patch. Static vercel.json cannot evaluate JavaScript environment expressions. Preserve paths for /booker, /booker/:path* and /booker-static/:path+. Keep Brightwick and existing redirects. Use plain anchors across zones and a #booker suite entry. Test slash canonicalization without loops, subpath cookies, callbacks, fonts, manifest start_url and scope /booker/, worker scope, API and chunk paths. Never duplicate the base path on Next links. Keep preview and production isolated.

### Coordinator handoff before branching

Publish the type declarations and fixtures from these contracts before launching consumers. Gate G4 owns app/crypto.blood and its adapter tests. The coordinator owns web/next.config.ts, workspace config, the route test harness, shared CSS tokens and deployment probes. The original scaffold-gates area is coordinator work. Record exact tested import names and compiler signatures in docs/architecture.md. Never guess an import from this plan.

| Boundary | Required fixture or signature |
|---|---|
| Calendar | `expand(event, rangeStart, rangeEnd, transitions) -> Result<Occurrence[]>`, sorted by start then ID. `toIcs(events, transitions) -> Result<bytes>`. |
| Replica | `encode(event) -> Result<bytes>`, `decode(bytes) -> Result<Event>`, `merge(state, page) -> Result<State>`. State holds cursor, authenticated rows, pending writes and conflict mapping. |
| IPC | POST /v1/command on loopback with Authorization Bearer, JSON fields command and args. Return either result or error. Cap body at 1 MiB. Keep secrets out of diagnostics. |
| Web auth | GET auth/start and auth/callback, POST auth/logout, GET vault and create-only PUT vault with salt, kdf_params and wrapped_vek_web. Return 409 on duplicate creation. Require a new login for purge within five minutes. |
| Database | Primary key (user_id,event_id). Every pull row includes event_id, seq, version, deleted, nonce, ciphertext. Cursor 0 starts a full pull. Empty page preserves the request cursor. Per-row push result carries event_id and either accepted with seq or conflict with current row. |
| Tests | Freeze calendar, crypto, pairing and sync fixtures in fixtures/ and bind each to a Blood and web test. Include synthetic two-account data, stale tombstone and interrupted retry. |

These signatures describe behavior, not verified Blood syntax. Validate all paths and interfaces against the committed scaffold. Before wave 3 supply session validation and CSRF helpers in web/src/lib/session.ts so pairing tests do not depend on unmerged account work. Before wave 4 supply a shared unlocked-vault context and stable page props. Coordinator wires navigation after merge.

## Work table

All checks and launches below are **unverified future commands**. From main, coordinator creates each branch with `git worktree add -b booker-ID .worktrees/booker-ID main` replacing ID with the row name. Launch from that checkout only. Dependencies are all earlier waves. Same-wave files are exclusive. No worker may touch other paths. Read common contracts above and gate docs first. For each row write the failure described, observe RED, implement the stated behavior, then require exit 0 and the stated evidence. Blood tests use sibling files, sentence titles, one assert per fact, no live network. Web commands run from root. Coordinator owns integration, wiring and progress updates, reruns each check and incorporates the change and plan evidence together. Never push a worker branch.

### 1 · cal-core

- [ ] Expand dates and export ICS. Demonstrate leap-day drift, DST gap/fold, adjacent spans and bad escaping first. Verify month grids, offsets, all four rules and UTF-8 folding.
- Own `core/calendar.blood`, `core/calendar_tests.blood`. Commit `feat(booker): implement calendar and recurrence`.
- Check `scripts/check core/calendar.blood 18`. Expect PASS core/calendar.blood N tests (N ≥ 18).
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=cal-core. Execute only that card."`

### 1 · sync-core

- [ ] Encode canonical bytes and merge pull pages. Reproduce stale delete, duplicate retry, dirty collision, malformed JSON, cursor overflow and ambiguous code input. Verify fixture parity and recoverable copies.
- Own `core/sync.blood`, `core/sync_tests.blood`. Commit `feat(booker): preserve encrypted sync conflicts`.
- Check `scripts/check core/sync.blood 16`. Expect PASS core/sync.blood N tests (N ≥ 16).
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=sync-core. Execute only that card."`

### 2 · db-api

- [ ] Migrate isolated Neon branch and exercise account-scoped queries. Reproduce out-of-order commits, cross-user access and rollback during purge. Verify locks, idempotency, TTL and cascades.
- Own `web/src/db/schema.sql`, `web/src/db/store.ts`, `web/tests/db.test.ts`. Commit `feat(booker): serialize account writes`.
- Check `pnpm --dir web exec vitest run tests/db.test.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=db-api. Execute only that card."`

### 2 · local-store

- [ ] Inject a crash before rename and race two clients. Verify recovery, permissions, lock ownership and refused unauthorized IPC.
- Own `app/store.blood`, `app/store_tests.blood`, `app/ipc.blood`, `app/ipc_tests.blood`. Commit `feat(booker): persist encrypted offline writes`.
- Check `scripts/check app/store.blood 8 && scripts/check app/ipc.blood 6`. Expect PASS app/store.blood N tests (N ≥ 8) and PASS app/ipc.blood N tests (N ≥ 6).
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=local-store. Execute only that card."`

### 2 · web-vault

- [ ] Reject wrong passphrase and altered envelopes. Verify golden bytes, lock, offline reload, account isolation and queue recovery.
- Own `web/src/lib/crypto.ts`, `web/src/lib/cache.ts`, `web/tests/vault.test.ts`. Commit `feat(booker): protect browser vault and queue`.
- Check `pnpm --dir web exec vitest run tests/vault.test.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=web-vault. Execute only that card."`

### 3 · pair-api

- [ ] Race simultaneous polls and expired approvals. Verify one token, generic lookup failures, throttle, denial, CSRF, hashed storage and no-store on all branches.
- Own `web/src/app/api/pair/[action]/route.ts`, `web/src/lib/pair.ts`, `web/tests/pair.test.ts`. Commit `feat(booker): consume pairing grants once`.
- Check `pnpm --dir web exec vitest run tests/pair.test.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=pair-api. Execute only that card."`

### 3 · account-api

- [ ] Implement OAuth, account vault upload/download, device management, purge and sync. Reject bad state, wrong origin, revoked token and stale push. Verify pagination and encrypted rows in isolated DB.
- Own `web/src/app/api/[...path]/route.ts`, `web/src/lib/auth.ts`, `web/src/lib/sync.ts`, `web/tests/api.test.ts`. Commit `feat(booker): scope account and sync routes`.
- Check `pnpm --dir web exec vitest run tests/api.test.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=account-api. Execute only that card."`

### 3 · daemon-cli

- [ ] Drive mocked pairing through slow_down, denial, timeout, successful unwrap and first pull. Verify command dispatch, offline edit replay, wake, 401, exports and absence of plaintext in transport.
- Own `app/daemon.blood`, `app/daemon_tests.blood`, `app/sync_client.blood`, `app/cli.blood`. Commit `feat(booker): connect daemon and calendar commands`.
- Check `scripts/check app/daemon.blood 14`. Expect PASS app/daemon.blood N tests (N ≥ 14).
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=daemon-cli. Execute only that card."`

### 3 · web-sync

- [ ] Replay Blood fixture failures in browser logic. Verify recurrence, export, transactional cursors, conflict copies, offline retry and revoked state.
- Own `web/src/lib/calendar.ts`, `web/src/lib/replica.ts`, `web/tests/replica.test.ts`. Commit `feat(booker): replicate encrypted browser edits`.
- Check `pnpm --dir web exec vitest run tests/replica.test.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=web-sync. Execute only that card."`

### 4 · tui

- [ ] Start with failed narrow resize and quick-add cases. Verify all keys, device and sync cues. Compare PTY mode before and after normal exit, signals and trap.
- Own `app/tui.blood`, `app/tui_tests.blood`, `scripts/test-terminal`. Commit `feat(booker): render terminal calendar`.
- Check `scripts/check app/tui.blood 10 && scripts/test-terminal`. Expect PASS app/tui.blood N tests (N ≥ 10).
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=tui. Execute only that card."`

### 4 · web-ui

- [ ] Start with empty calendar and keyboard/mobile creation failures. Verify CRUD, search, views, export, offline reload, sync, focus, contrast and no overflow. Capture both viewport sets.
- Own `web/src/app/[[...screen]]/page.tsx`, `web/src/app/calendar.tsx`, `web/src/app/calendar.css`, `web/tests/calendar.spec.ts`. Commit `feat(booker): build responsive calendar views`.
- Check `pnpm --dir web exec playwright test tests/calendar.spec.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=web-ui. Execute only that card."`

### 4 · web-devices

- [ ] Prove query codes cannot approve. Verify manual unlock, fingerprint, approve/deny, revoke, privacy and confirmed purge. Capture both viewport sets.
- Own `web/src/app/pair/page.tsx`, `web/src/app/devices/page.tsx`, `web/src/app/privacy/page.tsx`, `web/tests/devices.spec.ts`. Commit `feat(booker): verify pairing and device controls`.
- Check `pnpm --dir web exec playwright test tests/devices.spec.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=web-devices. Execute only that card."`

### 4 · web-shell

- [ ] Start with broken deep-link reload. Verify scoped installation, local font paths, cache exclusions, CSP and cold offline shell after one visit.
- Own `web/src/app/layout.tsx`, `web/public/manifest.webmanifest`, `web/public/sw.js`, `web/tests/shell.spec.ts`. Commit `feat(booker): scope offline calendar shell`.
- Check `pnpm --dir web exec playwright test tests/shell.spec.ts`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=web-shell. Execute only that card."`

### 5 · subpath-wire

- [ ] Reproduce missing host routes on preview. Document exact host patch, verify all routes and the release scenario below. Record only measured usage and limits.
- Own `docs/site-rewrite-patch.md`, `scripts/verify-e2e`, `README.md`, `docs/smoke-tests.md`. Commit `feat(booker): verify calendar through host rewrites`.
- Check `scripts/verify-e2e --preview`. Expect all named scenarios pass with no skips.
- Launch `opencode run -m 'opendesign/deepseek-v4.1-flash-eco' "Read prompts/booker.md with card=subpath-wire. Execute only that card."`

## Integration and release

- [ ] Before wave 3 coordinator freezes tested session helpers and DB exports. Before wave 4 wire CLI entry point, UI imports, auth/unlock shell, styles, icons and navigation. Keep shared setup outside parallel edits. Run all Blood checks, workspace lint, scripts/build, installed binary smoke, web typecheck, lint, Vitest, production build and Chrome Playwright. Follow the Playwright skill. Verify the tailnet preview itself answers and use HTTPS for mobile crypto.
- [ ] At 1440×900 and 390×844 capture Month, Agenda, New Event, pairing confirmation and device list with synthetic data. Inspect keyboard and touch paths, layout, contrast, assets returning 200 and third-party requests. No secret codes in published captures.
- [ ] In an isolated account, create a unique event on mobile, run booker connect, compare fingerprint and approve, inspect DB and logs for the plaintext canary, verify booker ui shows the event. Edit offline in CLI, restart daemon, reconnect and verify web convergence. Race another edit, revoke device, verify 401, export and purge. No destructive checks on real accounts.
- [ ] Coordinator applies host patch in a separate reviewed site change. Connect Vercel to main with web/ root. Verify preview first, then the same scenario at https://bloodstack.dev/booker and match deployed SHA. Monitor only aggregate failures. On regression revert host routes, restore previous zone deployment and retain DB and client queues. No destructive down migration.

Out of v1: federation, sharing, RSVPs, public bookings, push notifications, attachments, advanced RRULE exceptions and passkey unlock. Reminders are metadata only.

## Prior art

GitHub search snapshot for calendar tui, rfc8628 and encrypted calendar. Ideas only. No source imported.

| Repo | Stars | Language | Pushed | License | Borrow | Avoid |
|---|---:|---|---|---|---|---|
| [Chronos](https://github.com/samuelstranges/chronos/blob/HEAD/main.go#L14) | 40 | Go | 2026-09-25 | MIT | main.go:14–16 alternate screen lifecycle | Go runtime |
| [Aster](https://github.com/Aster-Privacy/Aster-Calendar/blob/HEAD/src-tauri/src/device/crypto.rs#L21) | 7 | Rust | 2026-12-28 | AGPL-3.0 | src-tauri/src/device/crypto.rs:21–32 separate device crypto | code reuse and cipher mismatch |
| [device-flow-proxy](https://github.com/wraix/device-flow-proxy/blob/HEAD/endpoint/device/token.go#L17) | 4 | Go | 2022-02-15 | Apache-2.0 | endpoint/device/token.go:17–26 typed poll errors | proxy and tracing |

Use Blood terminal lifecycle support and a small verified crypto adapter. Keep grant transitions in SQL so concurrent functions observe one result.

## Worker prompt

### Target
One fresh worker per approved slice. The missing proof is cross-runtime and crash consistency. Start from gate logs, compiler sources and fixed fixtures. Use fault injection, concurrent SQL transactions and PTY comparisons. Judge by independent reruns and persisted bytes.

### Success Criteria
Each row supplies its check and expected evidence. Exit zero without the named assertions is insufficient.

### External Context
Use only the named files, shared contract inputs and gate documents. The original draft is superseded by the measured corrections above.

### Optimized Prompt
[Run the shared template](../prompts/booker.md). Substitute the row ID for the single card variable. Each launch line supplies its value.

### Adapter Notes
Use the exact eco model in each command with a fresh context under 50k tokens. No fallback without coordinator review. Run from the assigned branch only. A missing model is a blocker.

### Eval Set
Prepared, not run. A normal calendar change must stay inside its row. Missing fixtures, wrong branch or unavailable model must block. A passing process below the minimum must fail. Duplicate polls must issue one token. Holdout: lose a push response after commit, then pull a concurrent deletion. Require no duplicate resurrection or lost local edit.

### Optimization Log
The original combined unrelated files, assumed an older compiler and a Next host, and passed test paths to a source-based runner. A minimal wording edit leaves shared writes. The selected split isolates ownership, adds negative tests and separates publication from worker authority. No extra product features or model comparison claims.

### Residual Risks
The local probes above verify common synthetic bytes and host capabilities. Credential wiring, deployment, physical mobile behavior and production recovery remain unverified. Shared-origin trust and local key storage require explicit review before using real data. If a gate fails, keep that wave closed and update this ledger.
