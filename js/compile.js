// Compiles contracts/GuestBook.sol. Any Solidity tool works too: Remix, Foundry or Hardhat.
import solc from "solc";
import { readFileSync } from "node:fs";

export function compile(name = "GuestBook") {
  const file = `${name}.sol`;
  const output = JSON.parse(solc.compile(JSON.stringify({
    language: "Solidity",
    sources: { [file]: { content: readFileSync(new URL(`../contracts/${file}`, import.meta.url), "utf8") } },
    settings: { optimizer: { enabled: true, runs: 200 }, outputSelection: { "*": { "*": ["abi", "evm.bytecode.object"] } } },
  })));
  const errors = (output.errors ?? []).filter((e) => e.severity === "error");
  if (errors.length) throw new Error(errors.map((e) => e.formattedMessage).join("\n"));
  const { abi, evm } = output.contracts[file][name];
  return { abi, bytecode: `0x${evm.bytecode.object}` };
}

if (process.argv[1]?.endsWith("compile.js")) console.log(`Compiled: ${compile().bytecode.length / 2 - 1} bytes`);
