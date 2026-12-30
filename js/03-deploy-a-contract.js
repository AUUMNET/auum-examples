// Puts a Solidity contract on the testnet, signs its guest book and reads the event back.
import { ethers } from "ethers";
import { checkNetwork, fund, testAccount } from "./auum.js";
import { compile } from "./compile.js";

await checkNetwork();
const me = testAccount();
await fund(me.address, "0.1");

const { abi, bytecode } = compile("GuestBook");
const book = await new ethers.ContractFactory(abi, bytecode, me).deploy();
await book.waitForDeployment();
console.log(`Contract       ${await book.getAddress()}`);

const receipt = await (await book.sign("Hello from my first AUUM contract")).wait();
const [event] = receipt.logs.map((log) => book.interface.parseLog(log));
console.log(`Signed by      ${event.args.guest}`);
console.log(`Guest number   ${event.args.number}`);
console.log(`Message        ${event.args.message}`);
console.log(`Read back      ${await book.lastMessage()}`);
