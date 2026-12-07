import { test } from "node:test";
import assert from "node:assert/strict";
import { withLatestHourly } from "./withLatestHourly";

const rec = (SK: number, amount: number) => ({ SK, totalCirculating: { circulating: { peggedUSD: amount } } });
const DAY = 1795795200; // 2026-11-28 00:00 UTC

test("charts the latest hourly record in place of the last daily one, keeping the daily SK", () => {
  const balances = [rec(DAY - 86400, 100), rec(DAY, 110)];
  const hourly = rec(DAY + 16 * 3600, 125);
  const items = withLatestHourly(balances, hourly);
  assert.equal(items.length, 2);
  assert.equal(items[1].SK, DAY);
  assert.equal(items[1].totalCirculating.circulating.peggedUSD, 125);
});

test("does not mutate the cached balances or lastBalance", () => {
  const balances = [rec(DAY - 86400, 100), rec(DAY, 110)];
  const hourly = rec(DAY + 16 * 3600, 125);
  withLatestHourly(balances, hourly);
  assert.equal(balances[1].totalCirculating.circulating.peggedUSD, 110);
  assert.equal(hourly.SK, DAY + 16 * 3600);
});

test("keeps the daily series when the hourly record is older or more than 25h newer", () => {
  const balances = [rec(DAY - 86400, 100), rec(DAY, 110)];
  assert.equal(withLatestHourly(balances, rec(DAY - 3600, 1))[1].totalCirculating.circulating.peggedUSD, 110);
  assert.equal(withLatestHourly(balances, rec(DAY + 26 * 3600, 1))[1].totalCirculating.circulating.peggedUSD, 110);
  assert.equal(withLatestHourly(balances, undefined)[1].totalCirculating.circulating.peggedUSD, 110);
  assert.deepEqual(withLatestHourly([], rec(DAY, 1)), []);
});
