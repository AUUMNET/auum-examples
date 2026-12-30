// Shared by every example: the network, a throwaway test account, and the exchange's functions.
import { ethers } from "ethers";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

export const RPC = (process.env.RPC_URL ?? "https://wallet.auum.net").replace(/\/+$/, "");
export const EXPLORER = "https://wallet.auum.net/explorer";
const CHAIN_ID = BigInt(process.env.CHAIN_ID ?? 787878); // AUUM Testnet

export const provider = new ethers.JsonRpcProvider(RPC, undefined, { cacheTimeout: -1 });

/** Stops the program if it is not talking to the testnet. */
export async function checkNetwork() {
  const { chainId } = await provider.getNetwork();
  if (chainId !== CHAIN_ID) throw new Error(`expected chain ${CHAIN_ID}, but this node runs chain ${chainId}`);
}

/** A test account, made on first use and kept in .test-key (which git ignores). TEST COINS ONLY. */
export function testAccount() {
  if (!existsSync(".test-key")) writeFileSync(".test-key", ethers.Wallet.createRandom().privateKey, { mode: 0o600 });
  return new ethers.Wallet(readFileSync(".test-key", "utf8").trim(), provider);
}

/** Asks the faucet for 10 free test AUUM. It gives once an hour for each address. */
export async function askFaucet(address) {
  const r = await fetch(`${RPC}/evm/faucet`, { method: "POST", body: JSON.stringify({ to: address }) });
  const answer = await r.json();
  if (!answer.success) throw new Error(`faucet: ${answer.error}`);
}

/** Makes sure the account holds at least `needed` test AUUM. */
export async function fund(address, needed) {
  if ((await provider.getBalance(address)) >= ethers.parseEther(needed)) return;
  console.log("Asking the faucet for free test AUUM...");
  await askFaucet(address);
}

// The DEX is part of the chain. It answers at this address like a contract, but there is no contract there.
export const DEX = "0x0000000000000000000000000000000000000a33";
export const AUUM = 0; // on the DEX, AUUM is token number 0
export const dex = (runner = provider) => new ethers.Contract(DEX, [
  "function tokenCount() view returns (uint256)",
  "function tokenInfo(uint32 id) view returns (bytes32 symbol, uint8 decimals, uint256 supply)",
  "function getReserves(uint32 a, uint32 b) view returns (uint256 reserveA, uint256 reserveB, uint256 shares)",
  "function quote(uint32 tokenIn, uint32 tokenOut, uint256 amountIn) view returns (uint256)",
  "function tokenBalance(uint32 token, address owner) view returns (uint256)",
  "function swapExactIn(uint32 tokenIn, uint32 tokenOut, uint256 amountIn, uint256 minAmountOut, uint256 deadline) payable returns (uint256)",
], runner);
