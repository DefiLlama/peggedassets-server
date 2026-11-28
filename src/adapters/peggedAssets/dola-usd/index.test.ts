import { test } from "node:test";
import assert from "node:assert/strict";
import adapter from "./index";

const E18 = BigInt(10) ** BigInt(18);
const dola = (n: number) => (BigInt(n) * E18).toString();

const AN_DOLA = "0x7fcb7dac61ee35b3d4a51117a7c58d53f0a8a670";
const MKT_1 = "0xb427fc22561f3963b04202f9bb5bcebd76c14a99";
const MKT_2 = "0x1111111111111111111111111111111111111111";

test("ethereum unreleased: pinned FiRM markets plus markets added after the pin, plus anDOLA", async () => {
  const bals: Record<string, string> = {
    [AN_DOLA]: dola(2),
    [MKT_1]: dola(35),
    [MKT_2]: dola(40),
  };
  let fromBlock = 0;
  const api: any = {
    getBlock: async () => 26500000,
    getLogs: async (opts: any) => {
      fromBlock = opts.fromBlock;
      return [{ market: MKT_2 }, { market: MKT_1.toUpperCase() }];
    },
    multiCall: async ({ calls }: { calls: string[] }) => {
      assert.equal(new Set(calls).size, calls.length);
      return calls.map((c) => bals[c.toLowerCase()] ?? "0");
    },
  };
  const res = await (adapter.ethereum.unreleased as any)(api);
  assert.equal(fromBlock, 26476186);
  assert.equal(res.peggedUSD, 77);
});

test("ethereum unreleased: at a historical block uses only markets added by then, without querying logs", async () => {
  let logsQueried = false;
  let owners: string[] = [];
  const api: any = {
    getBlock: async () => 21311217,
    getLogs: async () => {
      logsQueried = true;
      return [];
    },
    multiCall: async ({ calls }: { calls: string[] }) => {
      owners = calls;
      return calls.map((c) => (c.toLowerCase() === MKT_1 ? dola(35) : "0"));
    },
  };
  const res = await (adapter.ethereum.unreleased as any)(api);
  assert.equal(logsQueried, false);
  assert.ok(owners.includes(MKT_1)); // added at 21311217
  assert.ok(!owners.includes("0xd68d3a44d46dd50bfeba8cca544717b76e7c4b29")); // added at 21343314
  assert.equal(res.peggedUSD, 35);
});

test("ethereum unreleased: before FiRM deployment only checks anDOLA without querying logs", async () => {
  let logsQueried = false;
  const api: any = {
    getBlock: async () => 15000000,
    getLogs: async () => {
      logsQueried = true;
      return [];
    },
    multiCall: async ({ calls }: { calls: string[] }) => {
      assert.deepEqual(calls, [AN_DOLA]);
      return [dola(5)];
    },
  };
  const res = await (adapter.ethereum.unreleased as any)(api);
  assert.equal(logsQueried, false);
  assert.equal(res.peggedUSD, 5);
});

test("L2 unreleased: sums Fed farmer balances and drops retired farmers after their end block", async () => {
  const VELO_V2 = "0x8bbd036d018657e454f679e7c4726f7a8ece2773";
  const VELO_V1 = "0xfed67cc40e9c5934f157221169d772b328cb138e";
  const OPTI_CCTP = "0x9060a61994f700632d16d6d2938ca3c7a1d344cb";
  const bals: Record<string, string> = { [VELO_V2]: dola(3), [VELO_V1]: dola(10), [OPTI_CCTP]: dola(1) };
  const apiAt = (block: number): any => ({
    getBlock: async () => block,
    multiCall: async ({ target, calls }: { target: string; calls: string[] }) => {
      assert.equal(target.toLowerCase(), "0x8ae125e8653821e851f12a49f7765db9a9ce7384");
      return calls.map((c) => bals[c.toLowerCase()] ?? "0");
    },
  });
  assert.equal((await (adapter.optimism.unreleased as any)(apiAt(100000000))).peggedUSD, 14);
  assert.equal((await (adapter.optimism.unreleased as any)(apiAt(120000000))).peggedUSD, 4);
});
