// Prints each new block. The chain makes a block when there is something to put in it, so a quiet
// minute is normal. Press Ctrl+C to stop.
import { checkNetwork, provider } from "./auum.js";

await checkNetwork();
let next = (await provider.getBlockNumber()) + 1;
console.log(`Waiting for block ${next}...`);
for (;;) {
  const newest = await provider.getBlockNumber().catch(() => next - 1);
  for (; next <= newest; next++) {
    const b = await provider.getBlock(next);
    console.log(`${new Date(b.timestamp * 1000).toISOString()}  block ${b.number}  ${b.transactions.length} transaction(s)`);
  }
  await new Promise((done) => setTimeout(done, 2000));
}
