import { chains } from "@defillama/sdk";

const { stellar } = chains;

// assetID is "CODE:ISSUER" (or "CODE-ISSUER"); returns the circulating supply in whole units (7 decimals):
// authorized trustlines + accounts authorized to maintain liabilities + Soroban contracts + liquidity pools + claimable balances
export async function getTotalSupply(assetID: string): Promise<number> {
  const { supply, authorizedToMaintainLiabilities, decimals } = await stellar.getAssetSupply({ asset: assetID });
  return Number(BigInt(supply) + BigInt(authorizedToMaintainLiabilities)) / 10 ** decimals;
}

// resolve a Soroban contract: a Stellar Asset Contract maps back to its classic asset, any other token
// exposes total_supply() / decimals()
export async function getTotalSupplyByContract(contract: string): Promise<number> {
  const classic = await stellar.getSacClassicAsset({ contractId: contract });
  if (classic) return getTotalSupply(stellar.assetToString(classic));
  const supply = await stellar.getSorobanTokenTotalSupply({ contractId: contract });
  if (supply === undefined) throw new Error(`stellar: contract ${contract} exposes no total_supply()`);
  const decimals = await stellar.getSorobanTokenDecimals({ contractId: contract });
  return Number(supply) / 10 ** decimals;
}

// amount of `assetID` held by `account`, in whole units. `assetID` is "CODE:ISSUER" / "CODE-ISSUER",
// or a SAC contract id (resolved to the classic asset the same way getTotalSupplyByContract does).
// Horizon trustline balance; 0 when the account has no trustline. Throws on a failed read.
export async function getTokenBalance(assetID: string, account: string): Promise<number> {
  const isContract = assetID.startsWith("C") && !assetID.includes(":") && !assetID.includes("-");
  let asset = assetID;
  if (isContract) {
    const classic = await stellar.getSacClassicAsset({ contractId: assetID });
    if (!classic) throw new Error(`stellar: contract ${assetID} is not a Stellar Asset Contract`);
    asset = stellar.assetToString(classic);
  }
  const key = stellar.assetToString(asset);
  const balances = await stellar.getAccountBalances({ address: account });
  const line = balances.find((b) => b.asset === key);
  return line ? Number(line.raw) / 10 ** stellar.STELLAR_DECIMALS : 0;
}
