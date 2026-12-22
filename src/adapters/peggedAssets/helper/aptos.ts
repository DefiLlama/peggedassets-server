import { chains } from "@defillama/sdk";

const { aptos } = chains;

const COIN_INFO_PREFIX = "0x1::coin::CoinInfo<";
const FA_METADATA_TYPE = "0x1::fungible_asset::Metadata";
const HISTORICAL_THRESHOLD_SECONDS = 12 * 60 * 60;

// `APTOS_RPC` / `MOVE_RPC` env override the endpoints. All resources of `account`, or the single
// `{ type, data }` resource of `type` (undefined when the account does not hold it).
export async function getResources(account: string, type?: string, ledgerVersion?: number): Promise<any> {
  if (!type) return aptos.getResources({ account, ledgerVersion });
  const data = await aptos.getResource({ account, type, ledgerVersion });
  return data ? { type, data } : undefined;
}

// supply of a `0x1::coin::CoinInfo<T>` resource held by `account`, in whole units
export async function getTotalSupply(account: string, type?: string, ledgerVersion?: number) {
  const resource = await getResources(account, type, ledgerVersion);
  const decimals = resource?.data?.decimals;
  const supply = resource?.data?.supply?.vec?.[0]?.integer?.vec?.[0]?.value;
  return supply / 10 ** decimals;
}

const ledgerVersionByTimestamp = new Map<number, Promise<number>>();

// Resolve the historical ledger version for a backfill timestamp once per timestamp.
// Omitted or recent timestamps read the latest ledger.
function resolveLedgerVersion(timestamp?: number): Promise<number> | undefined {
  if (!timestamp || timestamp >= Math.round(Date.now() / 1000) - HISTORICAL_THRESHOLD_SECONDS) return undefined;
  let pending = ledgerVersionByTimestamp.get(timestamp);
  if (!pending) {
    pending = aptos.getVersionAtTimestamp({ chain: "aptos", timestamp });
    ledgerVersionByTimestamp.set(timestamp, pending);
    pending.catch(() => ledgerVersionByTimestamp.delete(timestamp));
  }
  return pending;
}

// `token` is either a coin type (`addr::module::Name`), a coin module account holding the
// `CoinInfo<T>` resource, or a fungible asset metadata object address. Returns whole units.
// Pass `timestamp` (unix seconds) for a historical backfill so the supply is read at the
// ledger state at that time instead of today's.
export async function getTokenSupply(token: string, timestamp?: number): Promise<number> {
  const ledgerVersion = await resolveLedgerVersion(timestamp);
  if (aptos.isFungibleAssetAddress(token)) {
    const resources: any[] = await aptos.getResources({ account: token, ledgerVersion });
    const coinInfo = resources.find((r) => typeof r.type === "string" && r.type.startsWith(COIN_INFO_PREFIX));
    if (coinInfo)
      return Number(coinInfo.data.supply.vec[0].integer.vec[0].value) / 10 ** Number(coinInfo.data.decimals);
    const metadata = resources.find((r) => r.type === FA_METADATA_TYPE);
    if (!metadata) throw new Error(`aptos: no CoinInfo or fungible asset Metadata resource at ${token}`);
    // fungible asset: supply view, falling back to the ConcurrentSupply / Supply resources
    const supply = await aptos.getCoinSupply({ coinType: token, ledgerVersion });
    return Number(supply) / 10 ** Number(metadata.data.decimals);
  }
  const [supply, info] = await Promise.all([
    aptos.getCoinSupply({ coinType: token, ledgerVersion }),
    aptos.getCoinInfo({ coinType: token, ledgerVersion }),
  ]);
  return Number(supply) / 10 ** info.decimals;
}

// `#[view]` function call; defaults to the Movement network (`chain: 'move'`), pass `chain: 'aptos'` for Aptos.
// A single return value is unwrapped, otherwise the result array is returned.
export async function function_view({
  functionStr,
  type_arguments = [],
  args = [],
  ledgerVersion,
  chain = "move",
}: {
  functionStr: string;
  type_arguments?: string[];
  args?: any[];
  ledgerVersion?: number;
  chain?: string;
}) {
  const response = await aptos.view({ chain, function: functionStr, typeArguments: type_arguments, args, ledgerVersion });
  return response.length === 1 ? response[0] : response;
}
