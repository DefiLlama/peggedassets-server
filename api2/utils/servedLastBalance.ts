// A dead asset is no longer run or stored (storePegged.ts, storeNewPeggedBalances.ts), so its last hourly record
// stays whatever was written last and can disagree with the end of its daily series. USPD (deadFrom 2025-12-04):
// the last hourly record, written during the exploit, holds 98.9m on ethereum while the daily series ends at
// 480k, so /stablecoins, chain totals and dominance served 98.9m against a chart that never shows it.
// For dead assets, serve the last daily record instead, so every route agrees with the asset's chart.
export function servedLastBalance(pegged: { deadFrom?: string }, lastBalance: any, dailyBalances: any[]) {
  if (!pegged.deadFrom || !dailyBalances?.length) return lastBalance;
  return dailyBalances.reduce((latest, item) => (item.SK > latest.SK ? item : latest));
}
