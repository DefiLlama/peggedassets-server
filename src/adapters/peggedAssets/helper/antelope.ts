import { sumSingleBalance } from "./generalUtil";
import { Balances } from "../peggedAsset.type";
const axios = require("axios");
const retry = require("async-retry");

const RPC: Record<string, string> = {
  telos: "https://telos.greymass.com",
  wax: "https://wax.greymass.com",
  proton: "https://proton.greymass.com",
};

async function rpc(chain: string, method: string, body: object): Promise<any> {
  return retry(async () => (await axios.post(`${RPC[chain]}/v1/chain/${method}`, body)).data, { retries: 3 });
}

const amount = (asset: string) => Number(asset.split(" ")[0]);

// Alcor Bridge (https://defillama.com/protocol/alcor-bridge) mints wrap.alcor tokens on Telos against assets locked
// in its vaults. The part sent on to WAX or XPR is minted there and stays locked in bridge.alcor on Telos, so it is
// taken off the Telos supply.
export function alcorBridgeSupply(chain: "telos" | "wax" | "proton", symbol: string) {
  return async function () {
    const balances = {} as Balances;
    const stats = await rpc(chain, "get_currency_stats", { code: "wrap.alcor", symbol });
    let supply = amount(stats[symbol].supply);
    if (chain === "telos") {
      const [locked] = await rpc(chain, "get_currency_balance", { code: "wrap.alcor", account: "bridge.alcor", symbol });
      if (locked) supply -= amount(locked);
    }
    sumSingleBalance(balances, "peggedUSD", supply, "alcorbridge", false, "Ethereum");
    return balances;
  };
}
