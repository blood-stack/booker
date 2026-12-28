# Booker v1 replication contract

Use this contract to prepare shared tests before writing sync code. It describes the planned wire behavior. No account, database or sync endpoint is active.

## One account, two independent counters

The authenticated account scopes every read and write. A version belongs to one event. A cursor tracks committed changes to the account. Never set the pull cursor from a push response.

- `POST /booker/api/sync/push` takes at most 200 rows with event_id, expected_version, version, deleted, nonce and ciphertext. A new event has expected_version 0 and version 1. Each later write advances exactly once. Compare without overflowing.
- Lock the account row before assigning a sequence. Store one latest row per account and ID. A byte-identical encrypted retry returns the original acceptance. Respond per event with an accepted sequence or the current encrypted conflict. An allocation alone cannot prove commit order.
- `GET /booker/api/sync/pull?cursor=0&limit=200` starts a full pull. Order rows by increasing seq. Each includes event_id, seq, version, deleted, nonce and ciphertext. Return next_cursor and has_more. Preserve the incoming cursor for an empty page. Encode 64-bit cursor values as decimal strings.
- Authenticate [event context and tombstones](crypto-and-pairing.md) before committing a page, queue and cursor together. Fail on malformed data or authentication errors. Reject a known version moving backwards. A whole-store rollback may evade detection.

## Interrupted writes and conflicts

Keep dirty edits until accepted. On collision, keep the remote row under the original ID and save the local edit as a visible conflict copy under a fresh ID. Persist the mapping before retry. A tombstone wins the original ID and remains indefinitely. Retain displaced edits as recoverable copies. A lost push response followed by concurrent deletion must neither resurrect the original nor duplicate a copy.

The [plan](../plans/booker.md#calendar-and-replication) also requires canonical integer-only JSON with duplicate rejection, strict UTF-8, a 64 KiB plaintext limit, no overwrites on unknown schemas and matching Blood and web fixtures. The [sync fixture](../fixtures/sync.json) checks a repeated interrupted revision, an older tombstone and the same event ID on another account. The [calendar](../fixtures/calendar.json) and [pairing](../fixtures/pairing.json) fixtures check adjacent spans and a short-lived grant bound to the synthetic device key. Blood and TypeScript load these as contract examples. Do not infer merge, encoding or durability support from these checks.
