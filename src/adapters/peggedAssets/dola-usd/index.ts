import { ChainApi } from "@defillama/sdk";
import { addChainExports } from "../helper/getSupply";
import { sumSingleBalance } from "../helper/generalUtil";
import { Balances, PeggedIssuanceAdapter } from "../peggedAsset.type";

const DOLA = "0x865377367054516e17014CcdED1e7d814EDC9ce4";
const DBR = "0xAD038Eb671c44b853887A7E32528FaB35dC5D710";
const AN_DOLA = "0x7Fcb7DAC61eE35b3D4a51117A7c58D53f0a8a670";
// FiRM markets from DBR's AddMarket logs (first add block, market), pinned through FIRM_MARKETS_BLOCK so a run only
// scans DBR logs after it. Reading every AddMarket since FiRM's deployment (block 16159015) on each run scans ~10M
// blocks (35s from a timestamped ChainApi here), and in production the call does not land: since #1034 merged,
// every stored ethereum record has unreleased 0 (circulating 131m on 2026-11-28 against 54.9m from this function),
// while DAI's unreleased from #1029, merged after it, is stored. A failed issuance falls back to the last snapshot,
// which predates #1034 and has no unreleased.
const FIRM_MARKETS: [number, string][] = [
  [16196836, "0x63df5e23db45a2066508318f172ba45b9cd37035"],
  [16484386, "0x743a502cf0e213f6fee56cd9c6b03de7fa951dcf"],
  [16700429, "0x7cd3ab8354289bef52c84c2bf0a54e3608e66b37"],
  [16833304, "0x63fad99705a255fe2d500e498dbb3a9ae5aa1ee8"],
  [17224837, "0x3474ad0e3a9775c9f68b415a7a9880b0cab9397a"],
  [17313862, "0xb516247596ca36bf32876199fbdcad6b3322330b"],
  [17721106, "0x93685185666c8d34ad4c574b3dbf41231bbfb31b"],
  [17777986, "0x27b6c301fd441f3345d61b7a4245e1f823c3f9c4"],
  [18075830, "0x0971b1690d101169bfca4715897ad3a9b3c39b26"],
  [18212770, "0xdc2265cbd15bed67b5f2c0b82e23fce4a07ddf6b"],
  [18862063, "0x3fd3dabb9f9480621c8a111603d3ba70f17550bc"],
  [19372769, "0x48ba574edf0bc4e2e40b529863aaa6a67c264e7c"],
  [19867772, "0x0c0bb843fabda441edefb93331cfff8ec92bd168"],
  [19925843, "0xfea3a862ee4b3f9b6015581d6d2d25af816c54f1"],
  [20348975, "0x29fe42f4f71ba5b9a7aae794468e7ca4128a93b8"],
  [20519770, "0x79ef6d28c41e47a588e2f2ffb4140eb6d952aec4"],
  [20752005, "0x6a522f3bd3fda15e74180953f203cf55aa6c631e"],
  [20806687, "0xe85943e280776254ee6c9801553b93f10ef4c99c"],
  [20833353, "0x2a256306d8ba899e33b01e495982656884ac77ff"],
  [20927751, "0x4797a68c8feb383c3372c0e098533acf8ed95b26"],
  [20927754, "0xf013d998d4cf7f45547958094f1eee75ca43c4f5"],
  [21059142, "0x87df9a00f0e4908e61756d2fcb348adf95ce72ea"],
  [21059143, "0x8205be13cc245740f9ea23dc88a9b56206bec0e3"],
  [21119924, "0x0dfe3d04536a74dd532dd0cef5005ba14c5f4112"],
  [21310659, "0x4e264618dc015219cd83dbc53b31251d73c2db1a"],
  [21311217, "0xb427fc22561f3963b04202f9bb5bcebd76c14a99"],
  [21343314, "0xd68d3a44d46dd50bfeba8cca544717b76e7c4b29"],
  [21343314, "0x4a33bafa8a31e4ec9649f65646022cad1957808b"],
  [21387386, "0x2fed508aac87c0e6f0b647fe83164a7aa6eb2fc9"],
  [21387399, "0x5bb8f6aacff2971b42f9fe6945d24726a2541cf2"],
  [21479875, "0x63d27fc9d463ed727676367d3f818999962737e8"],
  [21479875, "0xb8bc1e9c0a2d445bc39d2a745f47619e954dd565"],
  [21905540, "0x4f5ea72d932f554f08e97cb78dd25f8aae43c08e"],
  [21905565, "0xb907dcc926b5991a149d04cb7c0a4a25dc2d8f9a"],
  [22075558, "0xc0086ff652c67f43f00f0f9c69ef6c33640c8ccf"],
  [22075581, "0x3ac5cebc7a417db619b85660e4f284f5643dfd5e"],
  [22126619, "0x2d4788893de7a4fb42106d9db36b65463428fbd9"],
  [22630900, "0xf85ed61dfd00bcd89ae0a6085b062a261e222db2"],
  [22872577, "0x607370d051b70f66dd2efb7a6c03ad0c3871dcc5"],
  [23188960, "0xb686f195ecfb7cbdfc16d7d17cf12f500709c867"],
  [23360057, "0xf706289d0324a5e86c33ce54689a6f34cfd4b11f"],
  [23360082, "0x223f21a27f290972cba4e25c8e351ef2937fbe68"],
  [23523450, "0x28684485369f7478f42aaa62660123ab5d573537"],
  [23523473, "0xe4d47ef77ac2c3fa4019cd169ac1dd9e27cb12e4"],
  [25511428, "0xc45e9c231ab5d9bd3f1131e7901b100d8d236c4d"],
  [25784907, "0xf9287c29cb888f4834b7d2757a833d509e7f9d9a"],
  [25784932, "0x1fd4985cdd57bdb1ed646b10b7952fcd58946916"],
  [26157004, "0x3542b39dcedc01f82c6e7af0eec424726d019eaa"],
  [26179133, "0xa95605313eb4544f784e699de93e9232dbfcf02d"],
  [26342755, "0x529203f9f07c66d2d96812e3d942387312fab0ee"],
  [26476185, "0xccfd76343a09f9b12347efbceab8df8b4191524e"],
];
const FIRM_MARKETS_BLOCK = 26476185;
const DECIMALS = 18;

// Inverse Fed "farmer" contracts on L2s hold DOLA bridged over by their mainnet Fed before it is
// deployed as liquidity. Inverse excludes these balances from DOLA's circulating supply
// (incomeSrcAd / oldIncomeSrcAds in inverse-web config/feds-params.ts).
const L2_FARMERS: Record<string, { address: string; endBlock?: number }[]> = {
  optimism: [
    { address: "0x8Bbd036d018657E454F679E7C4726F7a8ECE2773" }, // Velo Fed farmer (Velodrome v2)
    { address: "0xFED67cC40E9C5934F157221169d772B328cb138E", endBlock: 106217226 }, // Velo Fed farmer (Velodrome v1, retired)
    { address: "0x9060A61994F700632D16D6d2938CA3C7a1D344Cb" }, // OptiCCTP Fed farmer
  ],
  arbitrum: [
    { address: "0x1992AF61FBf8ee38741bcc57d636CAA22A1a7702" }, // ArbiFed farmer
  ],
  base: [
    { address: "0x2457937668a345305FE08736F407Fba3F39cbF2f" }, // Aero Fed farmer
    { address: "0xe96e99a5A3512468A4aaFC317D77C6Fa0289F5f3" }, // BaseCCTP Fed farmer
  ],
};

const chainContracts = {
  ethereum: {
    issued: [DOLA],
  },
  fantom: {
    bridgedFromETH: ["0x3129662808bEC728a27Ab6a6b9AFd3cBacA8A43c"],
  },
  optimism: {
    bridgedFromETH: ["0x8aE125E8653821E851F12A49F7765db9a9ce7384"],
  },
  bsc: {
    bridgedFromETH: ["0x2f29bc0ffaf9bff337b31cbe6cb5fb3bf12e5840"],
  },
  arbitrum: {
    bridgedFromETH: ["0x6a7661795c374c0bfc635934efaddff3a7ee23b6"],
  },
  polygon: {
    bridgedFromETH: ["0xbc2b48bc930ddc4e5cfb2e87a45c379aab3aac5c"],
    bridge: "polygon",
  },
  avax: {
    bridgedFromETH: ["0x221743dc9e954be4f86844649bf19b43d6f8366d"],
    bridge: "multichain",
  },
  base: {
    bridgedFromETH: ["0x4621b7A9c75199271F773Ebd9A499dbd165c3191"],
    bridge: "base",
  },
};

async function ethereumUnreleased(api: ChainApi) {
  const currentBlock = await api.getBlock();
  const markets = FIRM_MARKETS.filter(([block]) => block <= currentBlock).map(([, market]) => market);
  if (currentBlock > FIRM_MARKETS_BLOCK) {
    const logs = await api.getLogs({
      target: DBR,
      eventAbi: "event AddMarket(address indexed market)",
      fromBlock: FIRM_MARKETS_BLOCK + 1,
      toBlock: currentBlock,
      onlyArgs: true,
    });
    markets.push(...logs.map((l: any) => String(l.market).toLowerCase()));
  }

  const owners = [...new Set([AN_DOLA.toLowerCase(), ...markets])];
  const rawBalances = await api.multiCall({
    target: DOLA,
    abi: "erc20:balanceOf",
    calls: owners,
  });

  let total = BigInt(0);
  for (const b of rawBalances) total += BigInt(b);

  const balances = {} as Balances;
  sumSingleBalance(balances, "peggedUSD", Number(total) / 10 ** DECIMALS);
  return balances;
}

const adapter: PeggedIssuanceAdapter = addChainExports(chainContracts, undefined, {
  pegType: "peggedUSD",
});
adapter.ethereum.unreleased = ethereumUnreleased;

function l2FarmerUnreleased(chain: keyof typeof chainContracts) {
  const token = (chainContracts[chain] as any).bridgedFromETH[0];
  return async (api: ChainApi) => {
    const block = await api.getBlock();
    const farmers = L2_FARMERS[chain].filter((f) => !f.endBlock || block < f.endBlock).map((f) => f.address);
    const balances = {} as Balances;
    if (!farmers.length) return balances;
    const rawBalances = await api.multiCall({ target: token, abi: "erc20:balanceOf", calls: farmers });
    let total = BigInt(0);
    for (const b of rawBalances) total += BigInt(b);
    sumSingleBalance(balances, "peggedUSD", Number(total) / 10 ** DECIMALS);
    return balances;
  };
}

for (const chain of Object.keys(L2_FARMERS) as (keyof typeof chainContracts)[])
  adapter[chain].unreleased = l2FarmerUnreleased(chain);

export default adapter;
