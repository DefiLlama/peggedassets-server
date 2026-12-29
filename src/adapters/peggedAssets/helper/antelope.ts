import { ChainApi, chains } from "@defillama/sdk";
import { sumSingleBalance } from "./generalUtil";
import { call as nearCall } from "./near";
import { getTokenBalance as solanaGetTokenBalance } from "./solana";
import { getDynamicFieldObject } from "./sui";
import { getTokenBalance as tronGetTokenBalance } from "./tron";
import { Balances } from "../peggedAsset.type";
const axios = require("axios");
const retry = require("async-retry");

type AlcorSymbol = "USDC" | "USDT";
type AntelopeChain = "telos" | "wax" | "proton";

const RPC: Record<AntelopeChain, string> = {
  telos: "https://telos.greymass.com",
  wax: "https://wax.greymass.com",
  proton: "https://proton.greymass.com",
};

async function rpc(chain: AntelopeChain, method: string, body: object): Promise<any> {
  return retry(async () => (await axios.post(`${RPC[chain]}/v1/chain/${method}`, body)).data, { retries: 3 });
}

const amount = (asset: string) => Number(asset.split(" ")[0]);

const evmVault = (chain: string, vault: string, token: string, decimals: number) => async () =>
  (await new ChainApi({ chain }).call({ target: token, abi: "erc20:balanceOf", params: [vault] })) / 10 ** decimals;

const nearVault = (token: string) => async () =>
  (await nearCall(token, "ft_balance_of", { account_id: "alcor-bridge.near" })) / 1e6;

// ["vault"] PDA of the bridge program
const solanaVault = (mint: string) => () => solanaGetTokenBalance(mint, "EepNLBW7GmHd1yua6A6N96sBZp9MUZnRqyLj8oyckydu");

const tonVault = (jetton: string) => async () =>
  Number(
    await chains.ton.getJettonWalletBalance({
      owner: "0:35f5af9bc4e525499c8930a24cdb7c5f2eea36c5bdc0a48846dd03d8509075c7",
      jetton,
    })
  ) / 1e6;

// The Sui vault keeps one Balance<T> per coin in a Bag, keyed by the coin's TypeName (its BCS: length byte + ascii).
const suiVault = (coinType: string) => async () => {
  const name = Buffer.concat([Buffer.from([coinType.length]), Buffer.from(coinType)]).toString("base64");
  const balance = await getDynamicFieldObject(
    "0x136fc6f77760321aee74f2def99ee87b29660b5e39664abc2d682017935ab5a0",
    "0x1::type_name::TypeName",
    name
  );
  return Number(balance.fields) / 1e6;
};

const ETHEREUM_VAULT = "0x3e447d533321ad6a8412f97034ac295a9ff8d858";
const BSC_VAULT = "0x53F18eaa8Bf8099b5bA21Bb7E11ed311b677690e";

// What backs the minted tokens: the bridge's vault on each source chain.
const VAULTS: Record<AlcorSymbol, Record<string, () => Promise<number>>> = {
  USDC: {
    ethereum: evmVault("ethereum", ETHEREUM_VAULT, "0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", 6),
    bsc: evmVault("bsc", BSC_VAULT, "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d", 18),
    polygon: evmVault("polygon", "0x15bbd21148f98c4daeb30450eb05666f7859993d", "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", 6),
    base: evmVault("base", "0x94Dc60Fe5074dCCecDB01cE14BcD79a27B25B995", "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", 6),
    near: nearVault("17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1"),
    solana: solanaVault("EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"),
    sui: suiVault("dba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7::usdc::USDC"),
  },
  USDT: {
    ethereum: evmVault("ethereum", ETHEREUM_VAULT, "0xdAC17F958D2ee523a2206206994597C13D831ec7", 6),
    bsc: evmVault("bsc", BSC_VAULT, "0x55d398326f99059fF775485246999027B3197955", 18),
    near: nearVault("usdt.tether-token.near"),
    solana: solanaVault("Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"),
    ton: tonVault("EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs"),
  },
};

// Names of the source chains in the bridge data, as peggedData/bridgeData.ts writes them.
const SOURCE_NAMES: Record<string, string> = {
  ethereum: "Ethereum",
  bsc: "BSC",
  polygon: "Polygon",
  base: "Base",
  near: "Near",
  solana: "Solana",
  sui: "Sui",
  ton: "TON",
  tron: "Tron",
};

// All entries of one run share one read of the vaults and one of each supply, so their parts add up to a single
// snapshot. It expires, as the process may outlive the run.
const SNAPSHOT_MS = 10 * 60 * 1000;
const snapshots: Record<string, { at: number; value: Promise<any> }> = {};

function snapshot<T>(key: string, read: () => Promise<T>): Promise<T> {
  const last = snapshots[key];
  if (last && Date.now() - last.at < SNAPSHOT_MS) return last.value;
  const next = { at: Date.now(), value: read() };
  snapshots[key] = next;
  // a failed read must not stay cached for the caller's next try
  next.value.catch(() => {
    if (snapshots[key] === next) delete snapshots[key];
  });
  return next.value;
}

// Every source chain's share of all that is locked.
async function vaultShares(symbol: AlcorSymbol): Promise<Record<string, number>> {
  const locked = await Promise.all(
    Object.entries(VAULTS[symbol]).map(
      async ([source, read]) => [source, Number(await retry(read, { retries: 3 }))] as [string, number]
    )
  );
  const bad = locked.find(([, value]) => !Number.isFinite(value));
  if (bad) throw new Error(`Alcor Bridge: no ${symbol} balance of the ${bad[0]} vault`);
  const total = locked.reduce((sum, [, value]) => sum + value, 0);
  // nothing locked: no shares to split by
  return Object.fromEntries(locked.map(([source, value]) => [source, total > 0 ? value / total : 0]));
}

async function mintedSupply(chain: AntelopeChain, symbol: AlcorSymbol): Promise<number> {
  // The part sent on to WAX or XPR is minted there and stays locked in bridge.alcor on Telos. It is read before the
  // supply, so that a deposit between the two reads can't make it the larger one.
  let locked = 0;
  if (chain === "telos") {
    const [balance] = await rpc(chain, "get_currency_balance", { code: "wrap.alcor", account: "bridge.alcor", symbol });
    if (balance) locked = amount(balance);
  }
  const stats = await rpc(chain, "get_currency_stats", { code: "wrap.alcor", symbol });
  return amount(stats[symbol].supply) - locked;
}

// Alcor Bridge (https://defillama.com/protocol/alcor-bridge) mints wrap.alcor tokens on Telos against assets locked in
// its vaults. A minted token is fungible and has no source chain of its own, so the supply is split between the source
// chains in proportion to what their vaults hold.
export function alcorBridgeSupply(chain: AntelopeChain, symbol: AlcorSymbol, source: string) {
  return async function () {
    const balances = {} as Balances;
    const supplyKey = `${chain} ${symbol} supply`;
    const sharesKey = `${symbol} shares`;
    const [supply, share] = await Promise.all([
      snapshot(supplyKey, () => mintedSupply(chain, symbol)),
      snapshot(sharesKey, () => vaultShares(symbol)),
    ]);
    if (supply > 0 && Object.values(share).every((part) => part === 0)) {
      // one of the reads is wrong: the next try reads both again
      delete snapshots[supplyKey];
      delete snapshots[sharesKey];
      throw new Error(`Alcor Bridge: ${supply} ${symbol} on ${chain}, but its vaults are empty`);
    }
    sumSingleBalance(balances, "peggedUSD", supply * share[source], "alcorbridge", false, SOURCE_NAMES[source]);
    return balances;
  };
}

// The issuance entries of one chain, one per source chain.
export function alcorBridgeIssuance(chain: AntelopeChain, symbol: AlcorSymbol) {
  return Object.fromEntries(
    Object.keys(VAULTS[symbol]).map((source) => [source, alcorBridgeSupply(chain, symbol, source)])
  );
}
