import { addChainExports, supplyLockedInBridge } from "../helper/getSupply";
import { PeggedIssuanceAdapter } from "../peggedAsset.type";

const BTCUSD = "0x6906Ccda405926FC3f04240187dd4fAd5DF6d555";
const BIFROST_BRIDGE_VAULT = "0xD85EB87caB9041ad00764b95796702b1104F42D7"; // on Bifrost Network

const adapter: PeggedIssuanceAdapter = addChainExports({ bfc: { issued: [BTCUSD] } }, undefined, { pegType: "peggedUSD" });

// Base BtcUSD (0xe4b20925d9e9a62f1e492e15a81dc0de62804dd4) is counted by the BtcUSD locked behind it, not by its own
// supply: on 2026-12-14 the vault paid out ~2.89M BtcUSD without a matching burn on Base, so most of it lost its backing.
adapter.base = { bfc: supplyLockedInBridge("bfc", BTCUSD, [BIFROST_BRIDGE_VAULT], 18, "bifrost") };

export default adapter;
