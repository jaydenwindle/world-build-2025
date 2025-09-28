// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Script, console} from "forge-std/Script.sol";
import {Store} from "../src/Store.sol";
import {InsecureStore} from "../test/mocks/InsecureStore.sol";
import {InsecureStoreFactory} from "../test/mocks/InsecureStoreFactory.sol";
import {StoreFactory} from "../src/StoreFactory.sol";
import {MulticallerWithSender} from "multicaller/MulticallerWithSender.sol";

contract DeployScript is Script {
    Store public storeImplementation;
    InsecureStore public insecureStoreImplementation;
    StoreFactory public storeFactory;
    StoreFactory public insecureStoreFactory;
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

        // Deploy insecure stores with dummy data
        _deployInsecureStoresWithData(address(multicaller), permit2);

        vm.stopBroadcast();
    }

    function _deployInsecureStoresWithData(
        address _multicaller,
        address _permit2
    ) internal {
        // Deploy InsecureStore implementation contract
        insecureStoreImplementation = new InsecureStore(_multicaller, _permit2);
        console.log(
            "InsecureStore implementation deployed at:",
            address(insecureStoreImplementation)
        );

        // Deploy StoreFactory with InsecureStore implementation address
        insecureStoreFactory = new InsecureStoreFactory(
            address(insecureStoreImplementation)
        );
        console.log(
            "InsecureStoreFactory deployed at:",
            address(insecureStoreFactory)
        );

        // Create 3 store instances using the insecure store factory
        address store1 = insecureStoreFactory.createStore(
            0xD2Ba1a7BFe77f2994c8036FDbAC2616Bf05e8453,
            0
        );
        address store2 = insecureStoreFactory.createStore(makeAddr("user1"), 0);
        address store3 = insecureStoreFactory.createStore(makeAddr("user2"), 0);

        console.log("Store 1 deployed at:", store1);
        console.log("Store 2 deployed at:", store2);
        console.log("Store 3 deployed at:", store3);

        // Create dummy listings on each store
        _createDummyListings(store1, store2, store3);
    }

    function _createDummyListings(
        address store1,
        address store2,
        address store3
    ) internal {
        // Create Donki Plush listing for store 1
        Store.Listing memory donkiListing;
        donkiListing.price = 14990000000000000000; // 14.99 ETH (18 decimals)
        donkiListing.currency = 0x0000000000000000000000000000000000000000; // ETH address
        donkiListing.status = Store.ListingStatus.OPEN;
        donkiListing.name = "Donki Plush";
        donkiListing
            .description = unicode"Celebrate capitalism with Donki! 🎶dondondon don quijote 🎼⭐️";
        donkiListing.images = new string[](1);
        donkiListing.images[
                0
            ] = "ipfs://bafybeiflyn7ypdwc73zotboajvqgltavacgk4qit2g472723lmb7wjcd2e";
        donkiListing.videos = new string[](0);

        InsecureStore(store1).create(donkiListing);
        console.log("Created Donki Plush listing on store 1");

        // Create dummy listings for store 2
        Store.Listing memory listing2;
        listing2.price = 500000; // 0.5 USDC
        listing2.currency = 0x66145f38cBAC35Ca6F1Dfb4914dF98F1614aeA88; // USDC address
        listing2.status = Store.ListingStatus.OPEN;
        listing2.name = "Rare Book Collection";
        listing2.description = "A collection of rare first edition books";
        listing2.images = new string[](2);
        listing2.images[0] = "https://picsum.photos/600/400?random=2";
        listing2.images[1] = "https://picsum.photos/600/400?random=3";
        listing2.videos = new string[](0);

        InsecureStore(store2).create(listing2);
        console.log("Created listing 1 on store 2");

        // Create dummy listings for store 3
        Store.Listing memory listing3;
        listing3.price = 2000000; // 2 USDC
        listing3.currency = 0x66145f38cBAC35Ca6F1Dfb4914dF98F1614aeA88; // USDC address
        listing3.status = Store.ListingStatus.OPEN;
        listing3.name = "Digital Art NFT";
        listing3
            .description = "Exclusive digital artwork with animated elements";
        listing3.images = new string[](1);
        listing3.images[0] = "https://picsum.photos/600/400?random=4";
        listing3.videos = new string[](1);
        listing3.videos[
                0
            ] = "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4";

        InsecureStore(store3).create(listing3);
        console.log("Created listing 1 on store 3");
    }
}
