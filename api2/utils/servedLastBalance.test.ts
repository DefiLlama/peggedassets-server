import { test } from "node:test";
import assert from "node:assert/strict";
import { servedLastBalance } from "./servedLastBalance";

const day = (SK: number, amount: number) => ({ SK, totalCirculating: { circulating: { peggedUSD: amount } } });
// USPD as stored: daily series ends 2025-12-04 at 480k, last hourly record holds 98.9m
const daily = [day(1764633600, 480243), day(1764806400, 480300), day(1764720000, 480271)];
const hourly = day(1764850000, 98934783);

test("dead asset: serves the latest daily record, not the stale hourly one", () => {
  const served = servedLastBalance({ deadFrom: "2025-12-04" }, hourly, daily);
  assert.equal(served.SK, 1764806400);
  assert.equal(served.totalCirculating.circulating.peggedUSD, 480300);
});

test("live asset: keeps the last hourly record", () => {
  assert.equal(servedLastBalance({}, hourly, daily), hourly);
});

test("dead asset without daily records: keeps the last hourly record", () => {
  assert.equal(servedLastBalance({ deadFrom: "2025-12-04" }, hourly, []), hourly);
});
