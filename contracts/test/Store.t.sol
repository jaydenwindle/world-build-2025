// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test, console} from "forge-std/Test.sol";
import {Store} from "../src/Store.sol";
import {StoreFactory} from "../src/StoreFactory.sol";
import {Base64} from "solady/utils/Base64.sol";

contract StoreTest is Test {
    Store public store;
    StoreFactory public factory;
    Store.Listing listing;
    address mockMulticaller = address(0x123);
    address owner = address(this);

    function setUp() public {
        Store implementation = new Store(mockMulticaller);
        factory = new StoreFactory(address(implementation));
        
        bytes32 salt = keccak256("test");
        address storeAddress = factory.createStore(owner, salt);
        store = Store(storeAddress);
    }

    function testTokenURIWithNoVideos() public {
        string[] memory images = new string[](1);
        images[0] = "ipfs://image1";
        string[] memory videos = new string[](0);

        listing = Store.Listing({
            price: 1000,
            currency: address(0x456),
            status: Store.ListingStatus.OPEN,
            name: "Test Item",
            description: "Test Description",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"Test Item","description":"Test Description","image":"ipfs://image1","animation_url":"","attributes":[{"trait_type":"Price","value":1000},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000456"},{"trait_type":"Status","value":"Open"},{"trait_type":"Photo #1","value":"ipfs://image1"}]}';

        assertEq(
            actualJSON,
            expectedJSON,
            "JSON should match expected output for no videos"
        );
    }

    function testTokenURIWithVideos() public {
        string[] memory images = new string[](1);
        images[0] = "ipfs://image1";
        string[] memory videos = new string[](1);
        videos[0] = "ipfs://video1";

        listing = Store.Listing({
            price: 2000,
            currency: address(0x789),
            status: Store.ListingStatus.PENDING,
            name: "Video Item",
            description: "Item with videos",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"Video Item","description":"Item with videos","image":"ipfs://image1","external_url":"","animation_url":"ipfs://video1","attributes":[{"trait_type":"Price","value":2000},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000789"},{"trait_type":"Status","value":"Pending"},{"trait_type":"Photo #1","value":"ipfs://image1"},{"trait_type":"Video #1","value":"ipfs://video1"}]}';

        assertEq(
            actualJSON,
            expectedJSON,
            "JSON should match expected output for videos"
        );
    }

    function testTokenURIWithMultipleMedia() public {
        string[] memory images = new string[](2);
        images[0] = "ipfs://photo1";
        images[1] = "ipfs://photo2";

        string[] memory videos = new string[](2);
        videos[0] = "ipfs://video1";
        videos[1] = "ipfs://video2";

        listing = Store.Listing({
            price: 5000,
            currency: address(0xABC),
            status: Store.ListingStatus.SOLD,
            name: "Multi Media",
            description: "Multiple items",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"Multi Media","description":"Multiple items","image":"ipfs://photo1","external_url":"","animation_url":"ipfs://video1","attributes":[{"trait_type":"Price","value":5000},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000abc"},{"trait_type":"Status","value":"Sold"},{"trait_type":"Photo #1","value":"ipfs://photo1"},{"trait_type":"Photo #2","value":"ipfs://photo2"},{"trait_type":"Video #1","value":"ipfs://video1"},{"trait_type":"Video #2","value":"ipfs://video2"}]}';

        assertEq(
            actualJSON,
            expectedJSON,
            "JSON should match expected output for multiple media"
        );
    }

    function testTokenURIWithNoMedia() public {
        string[] memory images = new string[](0);
        string[] memory videos = new string[](0);

        listing = Store.Listing({
            price: 100,
            currency: address(0xDEF),
            status: Store.ListingStatus.OPEN,
            name: "No Media",
            description: "No media items",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"No Media","description":"No media items","image":"","animation_url":"","attributes":[{"trait_type":"Price","value":100},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000def"},{"trait_type":"Status","value":"Open"}]}';

        assertEq(
            actualJSON,
            expectedJSON,
            "JSON should match expected output for no media"
        );
    }

    function _extractJsonFromDataURI(
        string memory dataURI
    ) internal pure returns (string memory) {
        bytes memory dataURIBytes = bytes(dataURI);
        require(dataURIBytes.length > 29, "Invalid data URI");

        bytes memory base64Data = new bytes(dataURIBytes.length - 29);
        for (uint i = 29; i < dataURIBytes.length; i++) {
            base64Data[i - 29] = dataURIBytes[i];
        }

        return string(Base64.decode(string(base64Data)));
    }
}
