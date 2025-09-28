// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {StoreFactory} from "../../src/StoreFactory.sol";

// Deploys InsecureStore instances
contract InsecureStoreFactory is StoreFactory {
    constructor(
        address _storeImplementation
    ) StoreFactory(_storeImplementation) {}
}
