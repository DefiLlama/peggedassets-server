// Keep normal ±1 unit rounding drift untouched. The corrupt USDP values differ by hundreds of thousands.
const TOTAL_CIRCULATING_TOLERANCE = 1;

export type RecomputeTotalCirculatingResult = {
  changed: boolean;
  chainCount: number;
  before: number;
  after: number;
  totalCirculating: Record<string, any>;
};

function toFiniteNumber(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

export function recomputeTotalCirculating(
  item: Record<string, any>,
  pegType: string
): RecomputeTotalCirculatingResult {
  let chainCount = 0;
  let total = 0;

  for (const [chain, entry] of Object.entries(item)) {
    if (chain === "totalCirculating") continue;
    if (!entry || typeof entry !== "object") continue;

    const circulating = (entry as Record<string, any>).circulating;
    if (!circulating || typeof circulating !== "object") continue;

    chainCount++;
    total += toFiniteNumber((circulating as Record<string, unknown>)[pegType]);
  }

  const existingTotal =
    item.totalCirculating && typeof item.totalCirculating === "object"
      ? item.totalCirculating
      : {};
  const existingCirculating =
    existingTotal.circulating && typeof existingTotal.circulating === "object"
      ? existingTotal.circulating
      : {};
  const before = toFiniteNumber(existingCirculating[pegType]);
  const changed =
    chainCount > 0 && Math.abs(total - before) > TOTAL_CIRCULATING_TOLERANCE;

  return {
    changed,
    chainCount,
    before,
    after: total,
    totalCirculating: {
      ...existingTotal,
      circulating: {
        ...existingCirculating,
        [pegType]: total,
      },
    },
  };
}
