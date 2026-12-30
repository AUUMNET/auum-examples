# auum-examples

[![examples](https://github.com/AUUMNET/auum-examples/actions/workflows/test.yml/badge.svg)](https://github.com/AUUMNET/auum-examples/actions/workflows/test.yml)

**Small programs that work with the [AUUM](https://auum.net) testnet. Each one does one thing, start to finish.**

```bash
git clone https://github.com/AUUMNET/auum-examples
cd auum-examples
npm install
npm run read
```

You need [Node.js](https://nodejs.org) 20 or newer. Test coins are free, and the programs ask for them by themselves.

| Run | What it does | Code |
|---|---|---|
| `npm run read` | Reads the newest block and the DEX pools. No account needed | [01](js/01-read-the-chain.js) |
| `npm run send` | Gets free test coins and sends some | [02](js/02-get-coins-and-send.js) |
| `npm run deploy` | Puts a Solidity contract on the chain and calls it | [03](js/03-deploy-a-contract.js) |
| `npm run swap` | Swaps on the exchange built into the chain | [04](js/04-swap-on-the-dex.js) |
| `npm run watch` | Prints each new block | [05](js/05-watch-blocks.js) |
| `python python/read_the_chain.py` | Reads the chain with plain Python, nothing to install | [py](python/read_the_chain.py) |

## The interesting part

The exchange has no contract. It is part of the chain, but you call it like any contract:

```js
const quote = await dex().quote(AUUM, token, amountIn);
await dex(me).swapExactIn(AUUM, token, amountIn, least, deadline, { value: amountIn });
```

## Your own contract

Change [contracts/GuestBook.sol](contracts/GuestBook.sol) and run `npm run deploy` again. Remix, Foundry and Hardhat can be pointed at the same network:

| | |
|---|---|
| RPC URL | `https://wallet.auum.net/` |
| Chain ID | `787878` |

AUUM uses classic transactions, not EIP-1559. With Foundry, add `--legacy`.

## Your test account

The first run makes a throwaway account and saves its key in `.test-key`. Git ignores that file. **Use it for test coins only**, and never put a real key in it.

The faucet gives 10 test AUUM once an hour for each address. If it says you have already claimed, wait, or delete `.test-key` to start with a new account.

Tokens on the testnet can have any name, so one called `USDC` there is not the real USDC.

## License

[MIT](LICENSE)
