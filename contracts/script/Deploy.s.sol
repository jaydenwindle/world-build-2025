// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script, console} from "forge-std/Script.sol";
import {Store} from "../src/Store.sol";
import {StoreFactory} from "../src/StoreFactory.sol";
import {MulticallerWithSender} from "multicaller/MulticallerWithSender.sol";

contract DeployScript is Script {
    Store public storeImplementation;
    StoreFactory public storeFactory;
    MulticallerWithSender public multicaller;

    function setUp() public {}

    function run() public {
        vm.startBroadcast();

        address permit2 = 0x000000000022D473030F116dDEE9F6B43aC78BA3;

        multicaller = MulticallerWithSender(
            payable(0xEfBafCEae9cb3404f79dD470f7e0ef0a8994e990)
        );
        // multicaller = new MulticallerWithSender();
        console.log("Multicaller deployed at:", address(multicaller));

        // Deploy Store implementation contract
        storeImplementation = new Store(address(multicaller), permit2);
        console.log(
            "Store implementation deployed at:",
            address(storeImplementation)
        );

        // Deploy StoreFactory with Store implementation address
        storeFactory = new StoreFactory(address(storeImplementation));
        console.log("StoreFactory deployed at:", address(storeFactory));

        vm.stopBroadcast();
    }
}
