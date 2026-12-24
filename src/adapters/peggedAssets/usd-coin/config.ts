import { ChainContracts } from "../peggedAsset.type";

export const chainContracts: ChainContracts = {
  ethereum: {
    issued: ["0xa0b86991c6218b36c1d19d4a2e9eb0ce3606eb48"],
    unreleased: ["0x55fe002aeff02f77364de339a1292923a15844b8"], // circle wallet
    bridgedFromSol: ["0x41f7B8b9b897276b7AAE926a9016935280b44E97"], // wormhole
    bridgedFromBSC: ["0x7cd167B101D2808Cfd2C45d17b2E7EA9F46b74B6"], // wormhole
    bridgedFromPolygon: ["0x566957eF80F9fd5526CD2BEF8BE67035C0b81130"], // wormhole
  },
  polygon: {
    issued: ["0x3c499c542cef5e3811e1192ce70d8cc03d5c3359"],
    bridgeOnETH: ["0x40ec5b33f54e0e8a33a975908c5ba1c14e5bbbdf"],
    bridgedFromETH: [
      "0x2791bca1f2de4661ed88a30c99a7a9449aa84174",
      "0x4318cb63a2b8edf2de971e2f17f77097e499459d", // wormhole
      "0x750e4c4984a9e0f12978ea6742bc1c5d248f40ed", // axelar
      "0x5bEF2617eCCA9a39924c09017c5F1E25Efbb3bA8", // orbit
    ],
    bridgedFromSol: ["0x576cf361711cd940cd9c397bb98c4c896cbd38de"], // wormhole
  },
  bsc: {
    bridgeOnETH: ["0x47ac0fb4f2d84898e4d9e7b4dab3c24507a6d503"],
    bridgedFromSol: ["0x91Ca579B0D47E5cfD5D0862c21D5659d39C8eCf0"], // wormhole
    bridgedFromETH: ["0xB04906e95AB5D797aDA81508115611fee694c2b3"], // wormhole
    bridgedFromETH18: ["0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d"],
    bridgedFromPolygon: ["0x672147dD47674757C457eB155BAA382cc10705Dd"], // wormhole
    bridgedFromAvax: ["0xc1F47175d96Fe7c4cD5370552e5954f384E3C791"], // wormhole
  },
  avax: {
    // should check these amounts
    bridgeOnETH: ["0xe78388b4ce79068e89bf8aa7f218ef6b9ab0e9d0"],
    bridgedFromETH: [
      "0xa7d7079b0fead91f3e65f86e8915cb59c1a4c664",
      "0xB24CA28D4e2742907115fECda335b40dbda07a4C", // wormhole
      "0xfab550568c688d5d8a52c7d794cb93edc26ec0ec", // axelar
    ],
    bridgedFromSol: ["0x0950Fc1AD509358dAeaD5eB8020a3c7d8b43b9DA"], // wormhole
    bridgedFromBSC: ["0x6145E8a910aE937913426BF32De2b26039728ACF"], // wormhole
    bridgedFromPolygon: ["0x543672E9CBEC728CBBa9C3Ccd99ed80aC3607FA8"], // wormhole
    issued: ["0xb97ef9ef8734c71904d8002f8b6bc66dd9c48a6e"],
  },
  solana: {
    issued: ["EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"],
    bridgedFromETH: [
      "FVsXUnbhifqJ4LiXQEbpUtXVdB8T5ADLKqSs5t1oc54F", // wormhole v1
      "A9mUU4qviSctJVPJdBJWkb28deg915LYJKrzQ19ji3FM", // wormhole
      "DdFPRnccQqLD4zCHrBqdY95D6hvw6PLWp9DEXj1fLCL9", // allbridge
    ],
    bridgedFromBSC: [
      "FCqfQSujuPxy6V42UvafBhsysWtEq1vhjfMN1PUbgaxA", // wormhole
      "8XSsNvaKU9FDhYWAv7Yc7qSNwuJSzVrXBNEk7AFiWF69", // allbridge
    ],
    bridgedFromPolygon: [
      "E2VmbootbVCBkMNNxKQgCLMS1X3NoGMaYAsufaAsf7M", // wormhole
      "eqKJTf1Do4MDPyKisMYqVaUFpkEFAs3riGF3ceDH2Ca", // allbridge
    ],
    bridgedFromAvax: [
      "AGqKX7F4mqJ8x2mUQVangJb5pWQJApaKoUfe5gXM53CV", // wormhole
      "8Yv9Jz4z7BUHP68dz8E8m3tMe6NKgpMUKn8KVqrPA6Fr", // allbridge
    ],
    bridgedFromCelo: ["DHpoYejUDqzByb6HAdaLWF7KZvwUv2vWYDY9cTENNZui"], // allbridge
    bridgedFromFantom: ["Grk6b4UMRWkgyq4Y6S1BnNRF4hRgtnMFp7Sorkv6Ez4u"], // allbridge
    // Circle's pre-mint token accounts (incl. 7VHUFJ...'s) are read from its registry in solanaUnreleased.
    // 41zCUJ... is intentionally NOT listed: it is a custodial deposit/sweep wallet (customer funds in transit),
    // and Circle's own Solana circulating figure counts it as circulating.
    unreleased: [
      "42qwJUTbKf3D8ULfWadUSjnHf6pkJ4H1VjCcfSKHvDTN",  // wormhole to FOGO
    ],
  },
  fogo: {
    bridgedFromSol: ['uSd2czE61Evaf76RNbq4KPpXnkiL3irdzgLFUMe3NoG']
  },
  arbitrum: {
    issued: ["0xaf88d065e77c8cc2239327c5edb3a432268e5831"],
    bridgeOnETH: ["0xcee284f754e854890e311e3280b767f80797180d"],
    bridgedFromETH: ["0xff970a61a04b1ca14834a43f5de4533ebddb5cc8"],
  },
  optimism: {
    issued: ["0x0b2c639c533813f4aa9d7837caf62653d097ff85"],
    bridgeOnETH: ["0x99c9fc46f92e8a1c0dec1b1747d010903e884be1"],
    bridgedFromETH: ["0x7f5c764cbc14f9669b88837ca1490cca17c31607"],
  },
  boba: {
    bridgeOnETH: ["0xdc1664458d2f0b6090bea60a8793a4e66c2f1c00"],
    bridgedFromETH: ["0x66a2a913e447d6b4bf33efbec43aaef87890fbbc"],
  },
  metis: {
    bridgeOnETH: ["0x3980c9ed79d2c191A89E02Fa3529C60eD6e9c04b"],
    bridgedFromETH: ["0xea32a96608495e54156ae48931a7c20f0dcc1a21"],
  },
  era: {
    issued: ["0x1d17CBcF0D6D143135aE902365D2E5e2A16538D4"],
    bridgeOnETH: ["0xD7f9f54194C633F36CCD5F3da84ad4a1c38cB2cB"],
    bridgedFromETH: ["0x3355df6D4c9C3035724Fd0e3914dE96A5a83aaf4"],
  },
  polygon_zkevm: {
    bridgeOnETH: ["0x2a3dd3eb832af982ec71669e178424b10dca2ede"],
    bridgedFromETH: ["0xa8ce8aee21bc2a48a5ef670afcc9274c7bbbc035"],
  },
  moonbeam: {
    bridgeOnETH: ["0xec4486a90371c9b66f499ff3936f29f0d5af8b7e"],
    bridgedFromETH: [
      "0x818ec0a7fe18ff94269904fced6ae3dae6d6dc0b", // multichain
      "0x6a2d262D56735DbA19Dd70682B39F6bE9a931D98", // celer
      //"0x8f552a71EFE5eeFc207Bf75485b356A0b3f01eC9", // nomad, hacked, trading at $0.15
      "0xca01a1d0993565291051daff390892518acfad3a", // axelar
    ],
  },
  kcc: {
    bridgeOnETH: ["0xD6216fC19DB775Df9774a6E33526131dA7D19a2c"], //there is another one with same amount? check for usdt too
    bridgedFromETH: ["0x980a5afef3d17ad98635f6c5aebcbaeded3c3430"],
  },
  moonriver: {
    bridgeOnETH: ["0x10c6b61dbf44a083aec3780acf769c77be747e23"],
    bridgedFromETH: ["0xe3f5a90f9cb311505cd691a46596599aa1a0ad7d"], // multichain
  },
  harmony: {
    bridgeOnETH: ["0x2dccdb493827e15a5dc8f8b72147e6c4a5620857"],
    bridgedFromETH: ["0x985458e523db3d53125813ed68c274899e9dfab4"],
  },
  syscoin: {
    bridgeOnETH: ["0x8cC49FE67A4bD7a15674c4ffD4E969D94304BBbf"],
    bridgedFromETH: ["0x2bf9b864cdc97b08b6d79ad4663e71b8ab65c45c"], // multichain
  },
  okexchain: {
    bridgeOnETH: ["0x2c8FBB630289363Ac80705A1a61273f76fD5a161"],
    bridgedFromETH: ["0xc946daf81b08146b1c7a8da2a851ddf2b3eaaf85"],
  },
  tomochain: {
    bridgedFromETH: ["0xcca4e6302510d555b654b3eab9c0fcb223bcfdf0"],
  },
  ronin: {
    bridgeOnETH: ["0xE77aD12b305cD90eEe6b769Ac6490a42c0039d67"], // CCIP SiloedUSDCTokenPool lockbox for Ronin (getLockBox)
    issued: ["0x0b7007c13325c48911f73a2dad5fa5dcbf808adc"],
  },
  aurora: {
    bridgeOnETH: ["0x23Ddd3e3692d1861Ed57EDE224608875809e127f"],
    bridgedFromNear: [
      "0xB12BFcA5A55806AaF64E99521918A4bf0fC40802", // USDC.e, rainbow bridge
      "0x368EBb46ACa6b8D0787C96B2b20bD3CC3F2c45F7", // USDC: Near-native USDC bridged to Aurora. LZ metadata lists it as pegged to Ethereum, hence aurora in lzConfig.excludeChains
    ],
    /*
    this is claimed by both rainbow bridge and celer. there does not appear to be enough in the
    rainbow bridge and celer bridge contracts on ethereum for both aurora and near to have
    USDC bridged independently, and near dev claims aurora's USDC may be a subset of near's
    */
  },
  // Somnia Tokyo (chainId 50321): Hyperlane synthetic of Somnia's USDC.e, which is locked in the collateral router on Somnia
  somnia_tokyo: {
    bridgedFromSomnia: ["0xb8cea44875c3d3b84804d6b025faefbd2e8fe3ae"],
  },
  fuse: {
    bridgedFromETH: [
      "0x620fd5fa44be6af63715ef4e65ddfa0387ad13f5",
      "0x28C3d1cD466Ba22f6cae51b1a4692a831696391A",
    ],
  },
  meter: {
    bridgedFromETH: ["0xd86e243fc0007e6226b07c9a50c9d70d78299eb5"],
  },
  telos: {
    bridgedFromETH: ["0x818ec0a7fe18ff94269904fced6ae3dae6d6dc0b"], // multichain
  },
  milkomeda: {
    bridgedFromETH: [
      "0xb44a9b6905af7c801311e8f4e76932ee959c663c", // multichain
      "0x6a2d262D56735DbA19Dd70682B39F6bE9a931D98", // celer
      //"0x5a955FDdF055F2dE3281d99718f5f1531744B102", // nomad, hacked
    ],
  },
  elastos: {
    bridgedFromETH: ["0xa06be0f5950781ce28d965e5efc6996e88a8c141"],
  },
  tron: {
    issued: ["TEkxiTehnzSmSe2XqrBj4w32RUN966rdz8"],
  },
  terra: {
    bridgedFromSol: ["terra1e6mq63y64zcxz8xyu5van4tgkhemj3r86yvgu4"], // wormhole
    bridgedFromETH: ["terra1pepwcav40nvj3kh60qqgrk8k07ydmc00xyat06"], // wormhole
    bridgedFromBSC: ["terra1yljlrxvkar0c6ujpvf8g57m5rpcwl7r032zyvu"], // wormhole
    bridgedFromPolygon: ["terra1kkyyh7vganlpkj0gkc2rfmhy858ma4rtwywe3x"], // wormhole
    bridgedFromAvax: ["terra1pvel56a2hs93yd429pzv9zp5aptcjg5ulhkz7w"], // wormhole
  },
  oasis: {
    bridgedFromSol: ["0x1d1149a53deB36F2836Ae7877c9176413aDfA4A8"], // wormhole
    bridgedFromETH: [
      "0xE8A638b3B7565Ee7c5eb9755E58552aFc87b94DD", // wormhole
      "0x81ECac0D6Be0550A00FF064a4f9dd2400585FE9c", // celer
    ],
    // 0x94fbfFe5698DB6f54d6Ca524DbE673a7729014Be is EvoDefi, rugged and trading at $0.20
    bridgedFromBSC: ["0x4cA2A3De42eabC8fd8b0AC46127E64DB08b9150e"], // wormhole
    bridgedFromPolygon: ["0x3E62a9c3aF8b810dE79645C4579acC8f0d06a241"], // wormhole
    bridgedFromAvax: ["0x05CbE6319Dcc937BdbDf0931466F4fFd0d392B47"], // wormhole
  },
  evmos: {
    bridgedFromETH: [
      "0xe46910336479F254723710D57e7b683F3315b22B", // celer
      //"0x51e44FfaD5C2B122C8b635671FCC8139dc636E82", // nomad, hacked, trading at $0.16
      "0x2C78f1b70Ccf63CDEe49F9233e9fAa99D43AA07e", // multichain
    ],
  },
  crab: {
    bridgedFromETH: ["0x81ECac0D6Be0550A00FF064a4f9dd2400585FE9c"], // celer
  },
  astar: {
    bridgedFromETH: [
      "0xfa9343c3897324496a05fc75abed6bac29f8a40f", // multichain
      "0x6a2d262D56735DbA19Dd70682B39F6bE9a931D98", // celer
    ],
  },
  xdai: {
    bridgedFromETH: ["0xDDAfbb505ad214D7b80b1f830fcCc89B60fb7A83"],
  },
  theta: {
    bridgedFromETH: ["0x3Ca3fEFA944753b43c751336A5dF531bDD6598B6"], // multichain
  },
  rsk: {
    bridgedFromETH18Decimals: ["0x1bda44fda023f2af8280a16fd1b01d1a493ba6c4"],
    bridgedFromETH6Decimals: ["0x74c9f2b00581f1b11aa7ff05aa9f608b7389de67"],
  },
  reinetwork: {
    bridgedFromETH: ["0x8d5E1225981359E2E09A3AB8F599A51486f53314"], // celer
  },
  loopring: {
    bridgeOnETH: ["0x674bdf20A0F284D710BC40872100128e2d66Bd3f"],
  },
  zksync: {
    bridgeOnETH: ["0xaBEA9132b05A70803a4E85094fD0e1800777fBEF"],
  },
  fantom: {
    /*
     * Note there are discrepancies in amounts in bridge contracts and how much
     * is minted on Fantom. Assuming most is bridged from ETH for now.
     */
    bridgedFromETH: [
      "0x04068DA6C83AFCFA0e13ba15A6696662335D5B75", // multichain
      "0x2Ec752329c3EB419136ca5e4432Aa2CDb1eA23e6", // wormhole
      "0x1b6382dbdea11d97f24495c9a90b7c88469134a4", // axelar
    ],
    bridgedFromSol: ["0xb8398DA4FB3BC4306B9D9d9d13d9573e7d0E299f"], // wormhole
  },
  dfk: {
    bridgedFromETH: ["0x3ad9dfe640e1a9cc1d9b0948620820d975c3803a"], // synapse
  },
  celo: {
    issued: ["0xcebA9300f2b948710d2653dD7B07f33A8B32118C"],
    bridgedFromETH6Decimals: [
      "0xef4229c8c3250C675F21BCefa42f58EfbfF6002a", // optics
      "0x37f750B7cC259A2f741AF45294f6a16572CF5cAd", // wormhole
    ],
    bridgedFromETH18Decimals: ["0x93DB49bE12B864019dA9Cb147ba75cDC0506190e"], // moss
    bridgedFromPolygon: ["0x1bfc26cE035c368503fAE319Cc2596716428ca44"], // optics
    bridgedFromAvax: ["0xb70e0a782b058BFdb0d109a3599BEc1f19328E36"], // allbridge
    bridgedFromSol: ["0xCD7D7Ff64746C1909E44Db8e95331F9316478817"], // allbridge
  },
  kava: {
    bridgedFromETH: [
      "0x23367BEA9B6931690960d8c59f6e708630f24E58", // celer
      "0xfA9343C3897324496A05fC75abeD6bAC29f8A40f", // multichain
      "0xEB466342C4d449BC9f53A865D5Cb90586f405215", // axelar
    ],
  },
  karura: {
    bridgedFromETH: ["0x1F3a10587A20114EA25Ba1b388EE2dD4A337ce27"], // wormhole
  },
  ontology: {
    bridgedFromETH: [
      "061a07cd393aac289b8ecfda2c3784b637a2fb33", // poly network
      "0x08f7e8a161652d9f2fbfe200b18709540de5ced1", // celer
    ],
    unreleased: ["AVaijxNJvAXYdNMVSYAfT8wVTh8tNHcTBM"], // poly network reserve
  },
  sx: {
    bridgedFromETH: ["0xe2aa35C2039Bd0Ff196A6Ef99523CC0D3972ae3e"], // celer
  },
  ethereumclassic: {
    bridgedFromETH: ["0xC1Be9a4D5D45BeeACAE296a7BD5fADBfc14602C4"], // multichain
  },
  wan: {
    bridgedFromETH: ["0x52A9CEA01c4CBDd669883e41758B8eB8e8E2B34b"], // wan
  },
  near: {
    bridgedFromETH: [
      "a0b86991c6218b36c1d19d4a2e9eb0ce3606eb48.factory.bridge.near",
    ], // rainbow bridge
    issued: [
      "17208628f84f5d6ad33f0da3bbbeb27ffcb398eac501a31bd6ad2011e36133a1",
    ],
  },
  nibiru: {
    bridgedFromETH: [
      "0x0829F361A05D993d5CEb035cA6DF3446b060970b" // stargate
    ]
  },
  defichain: {
    bridgeOnETH: ["0x94fa70d079d76279e1815ce403e9b985bccc82ac"], // seems there is no direct bridge from ETH. but users can withdraw to defichain using cake defi?
  },
  klaytn: {
    bridgedFromETH: ["0x754288077d0ff82af7a5317c7cb8c444d421d103"], // orbit (bridge has some in farms, check DL adapter)
  },
  canto: {
    bridgedFromETH: ["0x80b5a32E4F032B2a058b4F29EC95EEfEEB87aDcd"], // canto/gravity
  },
  everscale: {
    bridgeOnETH: ["0xF8A0D53DDC6C92c3c59824f380C0f3d2a3cf521C"], // octus(?)
  },
  dogechain: {
    bridgedFromETH: ["0x765277EebeCA2e31912C9946eAe1021199B39C61"], // multichain
  },
  kadena: {
    bridgeOnETH: ["0x3765f3e827f4AB5393c1cb2D85bAcd37664cE8cA", "0x81c2813aa88f66bca1e55838045aaceb72febfc1"], // lago (inactive), kinesis (hyperlane collateral router)
  },
  kardia: {
    bridgedFromETH: ["0x765277EebeCA2e31912C9946eAe1021199B39C61"], // multichain
  },
  arbitrum_nova: {
    bridgedFromETH: ["0x750ba8b76187092B0D1E87E28daaf484d1b5273b"],
  },
  aptos: {
    bridgedFromETH: [
      "0xf22bede237a07e121b56d91a491eb7bcdfd1f5907926a9e58338f964a01b17fa", // stargate
      "0x5e156f1207d0ebfa19a9eeff00d62a282278fb8719f4fab3a586a0a2c0fffbea", // wormhole
    ],
    issued: [
      "0xbae207659db88bea0cbead6da0ed00aac12edcdda169e591cd41c94180b46f3b"
    ]
  },
  mixin: {
    ethAssetIds: ["9b180ab6-6abe-3dc0-a13f-04169eb34bfa"],
    polygonAssetIds: ["80b65786-7c75-3523-bc03-fb25378eae41"],
    BSCAssetIds: ["3d3d69f1-6742-34cf-95fe-3f8964e6d307"],
  },
  thundercore: {
    bridgedFromETH: [
      "0xdc42728b0ea910349ed3c6e1c9dc06b5fb591f98", // multichain
      "0x22e89898A04eaf43379BeB70bf4E38b1faf8A31e",
    ],
  },
  base: {
    issued: ["0x833589FCD6EDB6E08F4C7C32D4F71B54BDA02913"],
    bridgedFromETH: ["0xd9aAEc86B65D86f6A7B5B1b0c42FFA531710b6CA"], //
  },
  // kujira: {
  //   bridgedFromETH: [
  //     "ibc/295548A78785A1007F232DE286149A6FF512F180AF5657780FC89C009E2C348F",
  //   ],
  //   bridgedFromNoble: [
  //     "ibc/FE98AAD68F02F03565E9FA39A5E627946699B2B07115889ED812D8BA639576A9",
  //   ],
  // },
  osmosis: {
    bridgedFromETH: [
      "ibc/D189335C6E4A68B513C10AB227BF1C1D38C746766278BA3EEB4FB14124F1D858", // axelar
      "ibc/9F9B07EF9AD291167CF5700628145DE1DEB777C2CFC7907553B24446515F6D0E", // gravity
    ],
    bridgedFromNoble: [
      "ibc/498A0751C798A0D9A389AA3691123DADA57DAA4FE165D5C75894505B876BA6E4",
    ],
  },
  waves: {
    bridgeOnETH: ["0x0de7b091A21BD439bdB2DfbB63146D9cEa21Ea83"], // PepeTeam Bridge
  },
  starknet: {
    issued: ["0x033068F6539f8e6e6b131e6B2B814e6c34A5224bC66947c47DaB9dFeE93b35fb"], //native usdc minted on starknet
    bridgeOnETH: ["0xF6080D9fbEEbcd44D89aFfBFd42F098cbFf92816"], // starknet bridge
  },
  mode: {
    bridgedFromETH: ["0xd988097fb8612cc24eec14542bc03424c656005f"], // mode bridge
  },
  manta: {
    bridgedFromETH: ["0xb73603c5d87fa094b7314c74ace2e64d165016fb"],
  },
  pulse: {
    bridgedFromETH: ["0x15D38573d2feeb82e7ad5187aB8c1D52810B1f07"], // PulseRamp
  },
  iotex: {
    bridgeOnETH: ["0xc2e0f31d739cb3153ba5760a203b3bd7c27f0d7a"],
    bridgedFromETH: ["0xcdf79194c6c285077a58da47641d4dbe51f63542", "0x3B2bf2b523f54C4E454F08Aa286D03115aFF326c"],
  },
  imx: {
    //issued: ["0x3c499c542cef5e3811e1192ce70d8cc03d5c3359"],
    bridgeOnETH: ["0xBa5E35E26Ae59c7aea6F029B68c6460De2d13eB6"],
    bridgedFromETH: [
      "0x6de8aCC0D406837030CE4dd28e7c08C5a96a30d2", //maybe native bridge?
      "0xEB466342C4d449BC9f53A865D5Cb90586f405215" //axelar
    ],
  },
  scroll: {
    bridgedFromETH: [
      "0x06efdbff2a14a7c8e15944d1f4a48f9f95f663a4", // usdc
    ],
  },
  taiko: {
    bridgedFromETH: [
      "0x07d83526730c7438048D55A4fc0b850e2aaB6f0b", // USDC
    ],
  },
  mantle: {
    bridgedFromETH: [
      "0x09Bc4E0D864854c6aFB6eB9A9cdF58aC190D0dF9", // USDC Bridged
      "0xEB466342C4d449BC9f53A865D5Cb90586f405215", // Axelar Wrapped USDC
    ],
  },
  linea: {
    issued: ["0x176211869cA2b568f2A7D4EE941E073a821EE1ff"],
  },
  flow: {
    bridgedFromETH: [
      "0x7f27352D5F83Db87a5A3E00f4B07Cc2138D8ee52", // Bridged USDC (Celer)
      "0xF1815bd50389c46847f0Bda824eC8da914045D14", // Bridged USDC (Stargate)
    ]
  },
  sui: {
    issued: ["0xdba34672e30cb065b1f93e3ab55318768fd6fef66c15942c9f7cb846e2f900e7::usdc::USDC"],
  },
  morph: {
    issued: ["0xCfb1186F4e93D60E60a8bDd997427D1F33bc372B"],
    bridgeOnETH: ["0xc9045350712A1DCC3A74Eca18Bc985424Bbe7535"],
  },
  occ: {
    bridgedFromETH: ["0x836d275563bAb5E93Fd6Ca62a95dB7065Da94342"],
  },
  hyperliquid: {
    issued: ["0xb88339CB7199b77E23DB6E890353E22632Ba630f"],
    bridgeOnARB: ["0x2Df1c51E09aECF9cacB7bc98cB1742757f163dF7"],
  },
  elysium: {
    bridgedFromHyperliquid: ["0xb47c4C8F73F009CC0C0d3f92B388d13E293F0B65"],
  },
  sonic: {
    issued: ["0x29219dd400f2bf60e5a23d13be72b486d4038894"],
  },
  soneium: {
    bridgedFromETH: ["0xbA9986D2381edf1DA03B0B9c1f8b00dc4AacC369"],
  },
  unichain: {
    issued: ["0x078d782b760474a361dda0af3839290b0ef57ad6"],
  },
  vitruveo: {
    bridgedFromPolygon: ["0xbCfB3FCa16b12C7756CD6C24f1cC0AC0E38569CF"],
  },
  lisk: {
    bridgedFromETH: ["0xF242275d3a6527d877f2c927a82D9b057609cc71"],
  },
  xai: {
    bridgedFromETH: ["0x8712796136Ac8e0EEeC123251ef93702f265aa80"],
  },
  zircuit: {
    bridgedFromETH: ["0x3b952c8C9C44e8Fe201e2b26F6B2200203214cfF"],
  },
  wc: {
    issued: ["0x79A02482A880bCe3F13E09da970dC34dB4cD24D1"],
  },
  shape: {
    bridgedFromETH: ["0xdb7DD8B00EdC5778Fe00B2408bf35C7c054f8BBe"],
  },
  btr: {
    bridgedFromETH: ["0xf8c374ce88a3be3d374e8888349c7768b607c755"],
  },
  zkfair: {
    bridgedFromETH: ["0xD33Db7EC50A98164cC865dfaa64666906d79319C"],
  },
  wemix: {
    bridgedFromETH: [
      "0xcdf764933b9a9ebb2c5da904b9715f3cf981572a", // una.USDC
      "0x44bB111010DfFfb3695F9a1B66aa879976199e7b", // USDC.e, CCIP lock/release from Ethereum
    ],
  },
  kroma: {
    bridgedFromETH: ["0x0257e4d92c00c9efcca1d641b224d7d09cfa4522"],
  },
  core: {
    bridgedFromETH: ["0xa4151b2b3e269645181dccf2d426ce75fcbdeca9"],
  },
  cronos: {
    issued: ["0x3D7F2C478aAfdB65542BCB44bCeeC05849999d2D"], // Circle-issued native USDC
    bridgedFromETH: ["0xc21223249ca28397b4b6541dffaecc539bff0c59"], // USDC.e, not Circle-issued
  },
  bsquared: {
    bridgedFromETH: ["0xE544e8a38aDD9B1ABF21922090445Ba93f74B9E5"],
  },
  bob: {
    bridgedFromETH: ["0xe75D0fB2C24A55cA1e3F96781a2bCC7bdba058F0"],
  },
  ink: {
    issued: ["0x2D270e6886d130D724215A266106e6832161EAEd"],
    bridgedFromETH: ["0xF1815bd50389c46847f0Bda824eC8da914045D14"], // Bridged USDC (Stargate)
  },
  sei: {
    bridgedFromNoble: ["0x3894085Ef7Ff0f0aeDf52E2A2704928d1Ec074F1"]
  },
  xdc: {
    issued: ["0xfa2958cb79b0491cc627c1557f441ef849ca8eb1"],
    bridgeOnETH: ["0x7c62Bb89ABb22a6bA8668bEE8ddEC416bD402492"],
    bridgeOnARB: ["0x7c62Bb89ABb22a6bA8668bEE8ddEC416bD402492"]
  },
  corn: {
    bridgedFromETH: ["0xDF0B24095e15044538866576754F3C964e902Ee6"],
  },
  xlayer: {
    issued: ["0xB6CEceAB302E2E4948951eE7843FC24E92933061"], // Circle-issued native USDC
    bridgedFromETH: ["0x74b7f16337b8972027f6196a17a631ac6de26d22"], // USDC.e, not Circle-issued
  },
  move: {
    bridgedFromETH: ["0x83121c9f9b0527d1f056e21a950d6bf3b9e9e2e8353d0e95ccea726713cbea39"], // oft native bridge
  },
  plume_mainnet: {
    issued: ["0x222365EF19F7947e5484218551B56bb3965Aa7aF"],
    bridgedFromETH: [
      "0x78add880a697070c1e765ac44d65323a0dcce913", // stargate
      //"0x54FD4da2Fa19Cf0f63d8f93A6EA5BEd3F9C042C6", // deprecated - arbitrum native bridge
    ]
  },
  nero: {
    bridgedFromARB: ["0x8712796136ac8e0eeec123251ef93702f265aa80"],
  },
  perennial: {
    bridgedFromETH: ["0x39CD9EF9E511ec008247aD5DA01245D84a9521be"],
  },
  ripple: {
    issued: ["5553444300000000000000000000000000000000.rGm7WCVp9gb4jZHWTEtGUr4dd74z2XuWhE"],
  },
  cardano: {
    bridgedFromETH: [
      "25c5de5f5b286073c593edfd77b48abc7a48e5a4f3d4cd9d428ff93555534443", // [0] wan
      "1f3aec8bfe7ea4fe14c5f121e2a92e301afe414147860d557cac7e345553444378", // [1] usdcx via Circle xReserve (policy+hex name)
    ],
  },
  aleo: {
    bridgedFromETH: ["usdcx_stablecoin.aleo"], // USDCx via Circle xReserve
  },
  katana: {
    bridgeOnETH: ["0x53E82ABbb12638F09d9e624578ccB666217a765e"], // vb usdc (origin) on ethmainnet
    bridgedFromETH: ["0x203A662b0BD271A6ed5a60EdFbd04bFce608FD36"], // vb usdc on katana
  },
  monad: {
    issued: ["0x754704Bc059F8C67012fEd69BC8A327a5aafb603"],
  },
  etlk: {
    bridgedFromETH: ["0x796Ea11Fa2dD751eD01b53C372fFDB4AAa8f00F9"], // Wrapped Asset Bridge
  },
  rbn: {
    bridgedFromETH: [
      "0x8201c02d4AB2214471E8C3AD6475C8b0CD9F2D06", // Lucid Labs
      "0xE08DED898D7782B085cD240d7B234063696765aD", // LayerZero USDC.e
    ],
  },
  mantra: {
    bridgedFromETH: ["0x5E76be0F4e09057D75140216F70fd4cE3365bb29"],
  },
  stacks: {
    bridgedFromETH: ["SP120SBRBQJ00MCWS7TM5R8WJNTTKD5K0HFRC2CNE.usdcx"], // USDCx via Circle xReserve
  },
  codex: {
    issued: ["0xd996633a415985DBd7D6D12f4A4343E31f5037cf"]
  },
  edgex: {
    issued: ["0x98d2919b9A214E6Fa5384AC81E6864bA686Ad74c"]
  },
  pharos: {
    issued: ["0xC879C018dB60520F4355C26eD1a6D572cdAC1815"]
  },
  injective: {
    issued: ["0xa00C59fF5a080D2b954d0c75e46E22a0c371235a"], // native USDC on Injective EVM
    // bridged USDC arrives as Cosmos bank denoms (Noble CCTP, Peggy legacy bridge, Wormhole, Axelar)
    bridgedFromNoble: [
      "ibc/2CBC2EA121AE42563B08028466F37B600F2D7D4282342DE938283CC3FB2BC00E", // Noble USDC (CCTP)
      "ibc/7BE71BB68C781453F6BB10114F8E2DF8DC37BA791C502F5389EA10E7BEA68323", // Noble USDC (Gateway)
    ],
    bridgedFromETH: [
      "peggy0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48", // Peggy (legacy Injective bridge) USDC
      "factory/inj14ejqjyq8um4p3xfqj74yld5waqljf88f9eneuk/inj1q6zlut7gtkzknkk773jecujwsdkgq882akqksk", // Wormhole USDCet
      "ibc/7E1AF94AD246BE522892751046F0C959B768642E5671CC3742264068D49553C0", // Axelar USDC
    ],
    bridgedFromSol: [
      "factory/inj14ejqjyq8um4p3xfqj74yld5waqljf88f9eneuk/inj12pwnhtv7yat2s30xuf4gdk9qm85v4j3e60dgvu", // Wormhole USDCso
    ],
    bridgedFromPolygon: [
      "factory/inj14ejqjyq8um4p3xfqj74yld5waqljf88f9eneuk/inj19s2r64ghfqq3py7f5dr0ynk8yj0nmngca3yvy3", // Wormhole USDCpoly
    ],
    bridgedFromBSC: [
      "factory/inj14ejqjyq8um4p3xfqj74yld5waqljf88f9eneuk/inj1dngqzz6wphf07fkdam7dn55t8t3r6qenewy9zu", // Wormhole USDCbsc
    ],
    bridgedFromArbitrum: [
      "factory/inj14ejqjyq8um4p3xfqj74yld5waqljf88f9eneuk/inj1lmcfftadjkt4gt3lcvmz6qn4dhx59dv2m7yv8r", // Wormhole USDCarb
    ],
  },
  rise: {
    // Circle Bridged USDC Standard (FiatTokenProxy), symbol USDC.e, name "Bridged USDC"
    bridgedFromETH: ["0xe436820ba0C69702c1d3E601d421c0eF38262739"],
  },
  arc: {
    issued: ["0x3600000000000000000000000000000000000000"], // Circle-issued native USDC
  },
  adi: {
    bridgedFromETH: ["0x9cb8142aebbcdc60af7c97af897a67a8f3ca71c2"], // USDC.e, CCIP lock/release from Ethereum
  },
  plasma: {
    issued: ["0x2d661C89D812261039AF9764eceaAee884f5F67F"], // Circle-issued native USDC
  },
  "0g": {
    bridgedFromETH: [
      "0x1f3AA82227281cA364bFb3d253B0f1af1Da6473E", // USDC.e, CCIP lock/release from Ethereum
      "0x8a2b28364102bea189d99a475c494330ef2bdd0b", // HydraOFT USDC.e (Stargate), wired by hand since 0g is in lzConfig.excludeChains
    ],
  },
  anubi: {
    bridgedFromETH: [
      "0x283b21431130544d8de08756313ef06a38a2a81e", // LayerZero NativeOFT USDC
    ],
  },
};
