import { secondsInHour } from "../../src/utils/date";

// Daily records are written once a day (plus reconcile promotions), so the last daily point of a chart can lag the
// latest hourly record that /stablecoins serves as `circulating`. When the latest hourly record is newer than the last
// daily one and within 25h of it, chart it in place of that daily point. Returns a new array and a new record: the
// inputs are the cached `balances` and `lastBalance` that other routes read, so they must not be mutated.
export function withLatestHourly(balances: any[], lastBalance: any) {
  const items = [...balances];
  const lastDailyItem = items[items.length - 1];
  if (lastDailyItem && lastBalance && lastBalance.SK > lastDailyItem.SK && lastDailyItem.SK + secondsInHour * 25 > lastBalance.SK)
    items[items.length - 1] = { ...lastBalance, SK: lastDailyItem.SK };
  return items;
}
