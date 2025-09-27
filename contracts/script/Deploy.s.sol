// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script, console} from "forge-std/Script.sol";
import {Store} from "../src/Store.sol";
import {StoreFactory} from "../src/StoreFactory.sol";

contract DeployScript is Script {
    Store public storeImplementation;
    StoreFactory public storeFactory;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        // Deploy Store implementation contract
        storeImplementation = new Store();
        console.log("Store implementation deployed at:", address(storeImplementation));

        // Deploy StoreFactory with Store implementation address
        storeFactory = new StoreFactory(address(storeImplementation));
        console.log("StoreFactory deployed at:", address(storeFactory));

        vm.stopBroadcast();
    }
}