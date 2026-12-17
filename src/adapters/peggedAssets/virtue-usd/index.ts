import axios from "axios";
import { sumSingleBalance } from "../helper/generalUtil";
import type { Balances, PeggedIssuanceAdapter } from "../peggedAsset.type";

// VUSD's Treasury keeps a LimitedSupply per minting module (module_supply_map), so the
// circulating supply is read per module instead of from the coin's total supply.
const TREASURY = "0x81f525f4fa5b2d3cf58677d3e39aabc4b0a1ca25cbba605033cfe417e47b0a16";
const DECIMALS = 6; // iotax_getCoinMetadata for ...::vusd::VUSD

// Counted: VUSD borrowed against collateral in the CDP, and VUSD minted 1:1 against
// stablecoins in the PSM. Not counted: the VirtueRecovery module, which minted the VUSD used
// to repay the debt of the August 2026 exploit, so the ~4.94M VUSD the attacker minted
// against 1 IOTA has no collateral behind it.
const BACKED_MODULES = ["::witness::VirtueCDP", "::witness::VirtuePSM"];

const rpc = () => process.env.IOTA_RPC ?? "https://api.mainnet.iota.cafe";

async function minted(): Promise<Balances> {
  const { data } = await axios.post(
    rpc(),
    { jsonrpc: "2.0", id: 1, method: "iota_getObject", params: [TREASURY, { showContent: true }] },
    { timeout: 30000 }
  );
  const entries = data?.result?.data?.content?.fields?.module_supply_map?.fields?.contents;
  if (!Array.isArray(entries)) throw new Error("virtue-usd: could not read the VUSD treasury's module_supply_map");

  const cdp = entries.find((e: any) => e.fields.key.fields.name.endsWith(BACKED_MODULES[0]));
  if (!cdp) throw new Error("virtue-usd: no VirtueCDP entry in the treasury's module_supply_map");

  let supply = 0;
  for (const e of entries) {
    if (BACKED_MODULES.some((m) => e.fields.key.fields.name.endsWith(m)))
      supply += Number(e.fields.value.fields.supply) / 10 ** DECIMALS;
  }

  const balances = {} as Balances;
  sumSingleBalance(balances, "peggedUSD", supply, "issued", false);
  return balances;
}

const adapter: PeggedIssuanceAdapter = {
  iota: {
    minted,
    unreleased: async () => ({}),
  },
};

export default adapter;
