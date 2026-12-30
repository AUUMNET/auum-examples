// Gets free test AUUM, then sends 0.5 to a brand new address.
import { ethers } from "ethers";
import { checkNetwork, EXPLORER, fund, provider, testAccount } from "./auum.js";

await checkNetwork();
const me = testAccount();
await fund(me.address, "1");
console.log(`My address     ${me.address}`);
console.log(`My balance     ${ethers.formatEther(await provider.getBalance(me.address))} test AUUM`);

const friend = ethers.Wallet.createRandom().address;
const tx = await me.sendTransaction({ to: friend, value: ethers.parseEther("0.5") });
const receipt = await tx.wait();

console.log(`\nSent 0.5 to    ${friend}`);
console.log(`In block       ${receipt.blockNumber}`);
console.log(`Fee            ${ethers.formatEther(receipt.fee)} test AUUM`);
console.log(`They now hold  ${ethers.formatEther(await provider.getBalance(friend))} test AUUM`);
console.log(`\nLook it up at ${EXPLORER}`);
