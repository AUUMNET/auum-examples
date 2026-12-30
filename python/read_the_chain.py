"""Reads the AUUM testnet with nothing but Python itself. Usage: python read_the_chain.py [0x address]"""
import json
import sys
import urllib.request
from datetime import datetime, timezone

RPC = "https://wallet.auum.net/"


def call(method, *params):
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params}).encode()
    request = urllib.request.Request(RPC, body, {"Content-Type": "application/json", "User-Agent": "auum-examples"})
    with urllib.request.urlopen(request, timeout=20) as reply:
        answer = json.load(reply)
    if "error" in answer:
        raise SystemExit(f"{method}: {answer['error']['message']}")
    return answer["result"]


block = call("eth_getBlockByNumber", "latest", False)
print("Chain         ", int(call("eth_chainId"), 16))
print("Newest block  ", int(block["number"], 16))
print("Made at       ", datetime.fromtimestamp(int(block["timestamp"], 16), timezone.utc).isoformat())
print("Transactions  ", len(block["transactions"]))
if len(sys.argv) > 1:
    print("Balance       ", int(call("eth_getBalance", sys.argv[1], "latest"), 16) / 10**18, "test AUUM")
