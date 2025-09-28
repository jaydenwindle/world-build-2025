// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Store} from "../../src/Store.sol";

contract InsecureStore is Store {
    constructor(
        address _multicaller,
        address _permit2
    ) Store(_multicaller, _permit2) {}

    function _checkOwner() internal view virtual override {
        // anyone can call owner-only functions!!!!
    }
}
