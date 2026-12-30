// Swaps 0.1 test AUUM for a test token on the exchange built into the chain. Test coins only.
import { ethers } from "ethers";
import { AUUM, checkNetwork, dex, fund, provider, testAccount } from "./auum.js";

await checkNetwork();
const me = testAccount();
await fund(me.address, "0.2");

// Find a token that has a pool with AUUM.
const amountIn = ethers.parseEther("0.1");
const count = Number(await dex().tokenCount());
let token = 0, quote = 0n;
for (let id = 1; id <= count && !quote; id++) {
  quote = await dex().quote(AUUM, id, amountIn).catch(() => 0n);
  token = id;
}
if (!quote) throw new Error("no pool with AUUM was found");
const { symbol, decimals } = await dex().tokenInfo(token);
const name = ethers.decodeBytes32String(symbol);
console.log(`Offered        ${ethers.formatUnits(quote, decimals)} ${name} for 0.1 AUUM`);

// Accept at most 1% less than the quote, and only for the next five minutes.
const least = (quote * 99n) / 100n;
const deadline = Math.floor(Date.now() / 1000) + 300;
const before = await dex().tokenBalance(token, me.address);
const tx = await dex(me).swapExactIn(AUUM, token, amountIn, least, deadline, { value: amountIn });
const receipt = await tx.wait();

const got = (await dex().tokenBalance(token, me.address)) - before;
console.log(`Received       ${ethers.formatUnits(got, decimals)} ${name}`);
console.log(`In block       ${receipt.blockNumber}`);
