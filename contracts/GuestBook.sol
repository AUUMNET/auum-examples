// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// Anyone can sign the guest book. The chain remembers who signed last and how many have signed.
contract GuestBook {
    uint256 public count;
    address public lastGuest;
    string public lastMessage;

    event Signed(address indexed guest, uint256 number, string message);

    error MessageTooLong();

    function sign(string calldata message) external {
        if (bytes(message).length > 140) revert MessageTooLong();
        count += 1;
        lastGuest = msg.sender;
        lastMessage = message;
        emit Signed(msg.sender, count, message);
    }
}
