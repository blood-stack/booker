import { expect, it } from "vitest";
import calendar from "../../fixtures/calendar.json";
import pairing from "../../fixtures/pairing.json";
import sync from "../../fixtures/sync.json";
import crypto from "../../fixtures/crypto.json";

it("uses adjacent half-open spans including the encrypted event", () => {
  expect(crypto.event).toMatchObject(calendar.first);
  expect(calendar.first.end_utc).toBe(calendar.next.start_utc);
  expect(calendar.next.start_utc).toBeLessThan(calendar.next.end_utc);
});

it("binds the pairing example to the same account and public key", () => {
  expect(pairing.account).toBe(crypto.account);
  expect(pairing.device_pubkey).toBe(crypto.device.x);
  expect(pairing.interval).toBe(5);
  expect(pairing.expires_in).toBe(300);
  expect(pairing.user_code).toMatch(/^[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}-[ABCDEFGHJKMNPQRSTUVWXYZ23456789]{4}$/);
});

it("distinguishes retries, stale tombstones and the second account", () => {
  expect(sync.retry).toEqual(sync.interrupted);
  expect(sync.retry.account).toBe(crypto.account);
  expect(sync.retry.event_id).toBe(crypto.id);
  expect(sync.tombstone.deleted).toBe(true);
  expect(sync.tombstone.event_id).toBe(sync.retry.event_id);
  expect(sync.tombstone.version).toBeLessThan(sync.retry.version);
  expect(sync.other.account).not.toBe(sync.retry.account);
  expect(sync.other.event_id).toBe(sync.retry.event_id);
});
