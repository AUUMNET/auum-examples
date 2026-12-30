// Reads the chain. No account and no coins needed.
import { ethers } from "ethers";
import { AUUM, checkNetwork, dex, provider } from "./auum.js";

await checkNetwork();
const block = await provider.getBlock("latest");
console.log(`Newest block   ${block.number}`);
console.log(`Made at        ${new Date(block.timestamp * 1000).toISOString()}`);
console.log(`Transactions   ${block.transactions.length}`);

const count = Number(await dex().tokenCount());
console.log(`\nThe DEX has ${count} test token(s). The first few:`);
for (let id = 1; id <= Math.min(count, 5); id++) {
  const { symbol, decimals } = await dex().tokenInfo(id);
  const name = ethers.decodeBytes32String(symbol);
  const pool = await dex().getReserves(AUUM, id).catch(() => null); // not every token has a pool
  console.log(pool && pool.reserveA > 0n
    ? `  ${name.padEnd(8)} pool holds ${ethers.formatEther(pool.reserveA)} AUUM and ${ethers.formatUnits(pool.reserveB, decimals)} ${name}`
    : `  ${name.padEnd(8)} no AUUM pool yet`);
}
