import { ChainApi } from "@defillama/sdk";
import { addChainExports } from "../helper/getSupply";
import { PeggedIssuanceAdapter } from "../peggedAsset.type";

const L1_BEAN = "0xBEA0000029AD1c77D3d5D23Ba2D8893dB9d1Efab";
const L2_BEAN = "0xBEA0005B8599265D41256905A9B3073D397812E4";
const L1_DIAMOND = "0xC1E088fC1323b20BCBee9bd1B9fC9546db5624C5"; // L1 diamond holds Beans reminted on Arbitrum at BIP-50 plus the EBIP-18 excess retired there
const L1_BCM = "0xa9bA2C40b263843C04d344727b954A545c81D043"; // held L1 Well Beans reminted on Arbitrum until burned 2024-10-10
const L1_IMMUNEFI_VAULT = "0x66Efac6e6d58D4058CF017E66a0039315a3eb29C"; // bounty reserve on L1 until reminted on Arbitrum 2024-10-15
const L1_BICM = "0x879c8B99430F28C4d297BD479Cd43396b4aCF697"; // bounty reserve on L1 until reminted on Arbitrum 2024-10-15
const BSCM = "0x368C6876E71D6a19B14d5D76E297659477793645"; // bounty payout reserve
const PREV_BSCM = "0x390b023d316c2e92dd96A9bcC7fAe8dB12A2fBC1"; // previous bounty reserve, moved to BSCM on 2026-12-09
const BIP50_SNAPSHOT = 1728401063; // L1 block 20921737, 2024-10-08 15:24:23 UTC
const L2_BEAN_FROM = 1728418251; // Arbitrum block 261772156, 2024-10-08 20:10:51 UTC

const chainContracts = {
  ethereum: {
    issued: [L1_BEAN],
    unreleased: [L1_DIAMOND, L1_BCM, L1_IMMUNEFI_VAULT, L1_BICM],
  },
  arbitrum: {
    issued: [L2_BEAN],
    unreleased: [BSCM, PREV_BSCM],
  },
};

const adapter: PeggedIssuanceAdapter = addChainExports(chainContracts, undefined, { pegType: "peggedUSD" });

const ethUnreleased = adapter.ethereum.unreleased;
adapter.ethereum.unreleased = async (api: ChainApi) => {
  if (api.timestamp && api.timestamp < BIP50_SNAPSHOT) return {};
  return ethUnreleased(api);
};

const arbMinted = adapter.arbitrum.minted;
const arbUnreleased = adapter.arbitrum.unreleased;
adapter.arbitrum.minted = async (api: ChainApi) => {
  if (api.timestamp && api.timestamp < L2_BEAN_FROM) return {};
  return arbMinted(api);
};
adapter.arbitrum.unreleased = async (api: ChainApi) => {
  if (api.timestamp && api.timestamp < L2_BEAN_FROM) return {};
  return arbUnreleased(api);
};

export default adapter;
