import peggedAssets from "../peggedData/peggedData";
import dynamodb, { getHistoricalValues } from "../utils/shared/dynamodb";
import { dailyPeggedBalances } from "../peggedAssets/utils/getLastRecord";
import { recomputeTotalCirculating } from "../peggedAssets/storePeggedAssets/recomputeTotalCirculating";

const USAGE =
  "Usage: npx ts-node --transpile-only src/cli/repairTotalCirculating.ts <asset-id|module|gecko-id> [--execute]";

function findAsset(identifier: string) {
  const normalized = identifier.toLowerCase();
  const exactMatches = peggedAssets.filter(
    (asset) =>
      asset.id === identifier ||
      asset.gecko_id?.toLowerCase() === normalized ||
      asset.module?.toLowerCase() === normalized ||
      asset.name.toLowerCase() === normalized
  );
  if (exactMatches.length === 1) return exactMatches[0];
  if (exactMatches.length > 1) return undefined;

  const partialMatches = peggedAssets.filter(
    (asset) =>
      asset.gecko_id?.toLowerCase().includes(normalized) ||
      asset.module?.toLowerCase().includes(normalized) ||
      asset.name.toLowerCase().includes(normalized)
  );
  return partialMatches.length === 1 ? partialMatches[0] : undefined;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    console.log(USAGE);
    return;
  }

  const identifier = args.find((arg) => !arg.startsWith("--"));
  if (!identifier) {
    console.error(USAGE);
    process.exit(1);
  }

  const execute = args.includes("--execute") && !args.includes("--dry-run");
  const asset = findAsset(identifier);
  if (!asset) {
    console.error(`Pegged asset "${identifier}" was not found or is ambiguous.`);
    process.exit(1);
  }

  console.log(`Asset: ${asset.name} (id=${asset.id}, pegType=${asset.pegType})`);
  console.log(`Mode: ${execute ? "execute" : "dry-run"}`);

  const items = await getHistoricalValues(dailyPeggedBalances(asset.id));
  const changes: Array<{
    item: Record<string, any>;
    before: number;
    after: number;
    totalCirculating: Record<string, any>;
  }> = [];

  for (const item of items) {
    const result = recomputeTotalCirculating(item, asset.pegType);
    if (!result.changed) continue;
    changes.push({
      item,
      before: result.before,
      after: result.after,
      totalCirculating: result.totalCirculating,
    });
  }

  console.log(
    `Scanned ${items.length} daily records, found ${changes.length} mismatched totalCirculating records.`
  );

  if (changes.length === 0) return;

  const first = changes[0];
  const last = changes[changes.length - 1];
  console.log(
    `First mismatch: SK=${first.item.SK} ${new Date(first.item.SK * 1000).toISOString().slice(0, 10)} ${first.before} -> ${first.after}`
  );
  console.log(
    `Last mismatch: SK=${last.item.SK} ${new Date(last.item.SK * 1000).toISOString().slice(0, 10)} ${last.before} -> ${last.after}`
  );

  if (!execute) {
    console.log("Dry run only. Re-run with --execute to write these records.");
    return;
  }

  let updated = 0;
  for (const change of changes) {
    await dynamodb.update({
      Key: { PK: change.item.PK, SK: change.item.SK },
      UpdateExpression: "SET totalCirculating = :total",
      ExpressionAttributeValues: { ":total": change.totalCirculating },
    });
    updated++;
    if (updated % 25 === 0 || updated === changes.length) {
      console.log(`Updated ${updated}/${changes.length} records...`);
    }
  }

  console.log(`Updated ${updated} daily records for ${asset.name}.`);
  console.log(
    `Next: reset the stablecoin cache for asset ${asset.id} and rerun api2-cron-task so /stablecoin/${asset.id} and charts pick up the repaired totals.`
  );
}

main().catch((error) => {
  console.error("Failed to repair totalCirculating:", error);
  process.exit(1);
});
