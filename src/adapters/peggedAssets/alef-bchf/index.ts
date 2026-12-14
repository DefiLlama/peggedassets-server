import { solanaMintedOrBridged } from "../helper/getSupply";
import { PeggedIssuanceAdapter } from "../peggedAsset.type";

const chainContracts = {
  solana: {
    issued: ["HTcbL8x8AZQ7NxWYsxh6hWySN8WtpZXnfysfFCFqU5cY"],
  },
};

const adapter: PeggedIssuanceAdapter = {
  solana: {
    minted: solanaMintedOrBridged(chainContracts.solana.issued, "peggedCHF"),
  },
};

export default adapter;
