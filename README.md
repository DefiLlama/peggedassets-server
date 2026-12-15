# peggedassets-server

## How to list a new pegged asset

1. Fork this repository and run `npm i` in the root folder.
2. Add an entry for the asset at the end of `src/peggedData/peggedData.ts` (see [The peggedData entry](#the-peggeddata-entry)). Use the next free `id`; if another open PR already uses it, a maintainer will reassign it at merge.
3. Tell us where the supply is:
   - **Most assets:** add an inline `chainConfig` to the entry. It lists the token contracts per chain, and no adapter file is needed.
   - **Supply that can't be read from contract addresses alone:** write an adapter in `src/adapters/peggedAssets/<folder>/index.ts` (see [Pegged asset adapters](#pegged-asset-adapters)) and set `module: "<folder>"` on the entry. Don't add both: when an entry has a `chainConfig`, the adapter file is never loaded.
4. If the asset lives on a chain that isn't in `src/adapters/peggedAssets/helper/chains.json` yet, add the chain's DefiLlama key there.
5. Test it from `src/adapters/peggedAssets` with `npx ts-node --transpile-only test.ts <id> <pegType>`, for example `npx ts-node --transpile-only test.ts 502 peggedUSD`. You can pass the adapter folder instead of the id.
6. Open the PR, turn on **Allow edits by maintainers**, and fill in the listing form in the PR template. It covers the name, website, logo, description, peg details and links.

### The peggedData entry

| Field | What to put |
| --- | --- |
| `id` | Next free number, as a string. |
| `name`, `symbol` | As shown on DefiLlama. |
| `address` | The token address, prefixed with its DefiLlama chain key (`base:0x…`, `solana:<mint>`). Unprefixed `0x` addresses are treated as Ethereum. |
| `url`, `twitter`, `wiki` | Links. |
| `description` | What the asset is and what backs it. Keep it factual: no marketing claims. If the reserves are held off-chain and there is no public attestation or reserve report, say so. |
| `mintRedeemDescription` | Who can mint and redeem, and how. It should match what happens on-chain. |
| `onCoinGecko`, `gecko_id`, `cmcId` | See [Pricing](#pricing). |
| `pegType` | `peggedUSD`, `peggedEUR`, … (full list in `src/peggedData/types.ts`). |
| `pegMechanism` | `fiat-backed`, `crypto-backed` or `algorithmic`. |
| `priceSource` | Where the market price comes from. See [Pricing](#pricing). |
| `auditLinks` | Audit reports, if any. |
| `chainConfig` | Token contracts per chain, for example `{ chains: { base: { issued: ["0x…"], unreleased: ["0x…"] } } }`. Supported keys are documented on the `ChainConfig` type in `src/peggedData/types.ts`. |

### What counts as circulating supply

DefiLlama tracks the supply held by users. Before opening the PR, check where the supply sits:

- **Tokens held by the issuer, or minted to its own wallets** (treasury, team, market-making or reserve wallets) are not circulating. Put those addresses under `unreleased`. If they sit inside a shared contract such as a staking vault, an `unreleased` address can't separate them, and you need a small custom adapter that subtracts them.
- **Tokens in DEX liquidity pools count as circulating**, even when the issuer provided the liquidity, because anyone can buy them.
- **Large holders and minters:** if a few wallets hold most of the supply, or any wallet other than the issuer's minting contract has minted, say in the PR who controls them. If a holder is an independent third party, include evidence, such as a signed message from the wallet naming the holder.

A stablecoin can be listed while the issuer still holds most of its supply, as long as some of it circulates: only the circulating part is counted.

### Pricing

Stablecoin prices are stored by `gecko_id`, so **every entry needs a `gecko_id`, even when the asset isn't on CoinGecko**.

- **On CoinGecko:** set `gecko_id` to its CoinGecko id, `onCoinGecko: "true"` and `priceSource: "coingecko"`.
- **Not on CoinGecko:** set `gecko_id` to a unique placeholder slug, `onCoinGecko: "false"` and `priceSource: "defillama"`. The price is then read from the coins API for `address`. Check `https://coins.llama.fi/prices/current/<chain>:<address>`. If it returns nothing, request pricing with the [token pricing form](https://docs.llama.fi/list-your-project/how-to-request-token-pricing) before the PR can be merged. Without a price, the asset is valued at its peg and depegs won't show.

## Pegged asset adapters

An adapter is a Typescript file that exports an object in the following format:

    const  adapter: PeggedIssuanceAdapter = {
      [chain1]: {
        minted: async fn,
        unreleased: async fn,
        [bridgedFromChain1]: async fn,
        [bridgedFromChain2]: async fn,
        .
        .
      },
      [chain2]: {
        minted: async fn,
        unreleased: async fn,
      },
    .
    .
    }

The `minted` and `unreleased` properties are required to be present on every chain object. `minted` means pegged assets that have been issued on that chain (not bridged from anywhere). `unreleased` means pegged assets that are in a reserve wallet and have never been circulating. If either of these are 0, you can use `async () => ({})`.

The `bridgedFromChain` properties are optional. The property name should simply be the name of the chain the pegged assets are bridged from.

The async functions should take timestamp, ethBlock, and chainBlocks as parameters, just like Defillama TVL Adapters. They must return an object `{ peggedXYZ: x }`, where `peggedXYZ` is a supported pegged asset type, and `x` is a Number. Currently we support `peggedUSD`, `peggedEUR`,`peggedVAR` (variable peg) and more you can see the full list here https://github.com/DefiLlama/peggedassets-server/blob/master/src/adapters/peggedAssets/peggedAsset.type.ts#L7
If we are not supporting a particular peggedTYPE, please inform us on discord.

you can use this shorthand:

```typescript
const chainContracts = {
  ethereum: {
    issued: ["0xe2f2a5c287993345a840db3b0845fbc70f5935a5"],
    unreleased: [
      "0xAEf566ca7E84d1E736f999765a804687f39D9094",
      "0x0B663CeaCEF01f2f88EB7451C70Aa069f19dB997",
    ],
  },
  xdai: {
    bridgedFromETH: ["0x7300AaFC0Ef0d47Daeb850f8b6a1931b40aCab33"],
    bridge: "gnosis", // optional: bridge id from src/peggedData/bridgeData.ts bridgeInfo; without it the token address is looked up in the bridge address mapping
  },
  polygon: {
    issued: ["0xE840B73E5287865EEc17d250bFb1536704B43B21"],
  },
};

import { addChainExports } from "../helper/getSupply";
const adapter = addChainExports(chainContracts);  // assumes pegType to be peggedUSD and 18 decimals 
export default adapter;



// with different pegType or decimals
export default addChainExports(chainContracts, undefined, { pegType: 'peggedEUR', decimals: 9})
```




Here is an example adapter with vannila code :
	
```typescript
    const sdk = require("@defillama/sdk");
    import {
      ChainBlocks,
      PeggedIssuanceAdapter,
    } from "../peggedAsset.type";

    const chainContracts = {
	    ethereum: {
	        issued: "0x853d955acef822db058eb8505911ed77f175b99e",
	    },
	    bsc: {
	        bridgedFromETH: "0x90c97f71e18723b0cf0dfa30ee176ab653e89f40",
	    },
    };

    async function ethereumMinted() {
    return async function (
        _timestamp: number,
        _ethBlock: number,
        _chainBlocks: ChainBlocks
    ) {
        const totalSupply = (
          await sdk.api.abi.call({
            abi: "erc20:totalSupply",
            target: chainContracts.ethereum.issued,
            block: _ethBlock,
            chain: "ethereum",
          })
        ).output;
        return { peggedUSD: totalSupply / 10 ** 18 };
      };
    }

    async function bridgedFromEthereum(chain: string, decimals: number, address: string) {
    return async function (
        _timestamp: number,
        _ethBlock: number,
        chainBlocks: ChainBlocks
    ) {
        const totalSupply = (
          await sdk.api.abi.call({
            abi: "erc20:totalSupply",
            target: address,
            block: chainBlocks[chain],
            chain: chain,
          })
        ).output;
        return { peggedUSD: totalSupply / 10 ** decimals };
      };
    }

    const adapter: PeggedIssuanceAdapter = {
      ethereum: {
        minted: ethereumMinted(),
      },
      bsc: {
        ethereum: bridgedFromEthereum("bsc", 18, chainContracts.bsc.bridgedFromETH),
      },
    };

    export default adapter;


```