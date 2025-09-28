// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import {Test, console} from "forge-std/Test.sol";
import {Store} from "../src/Store.sol";
import {StoreFactory} from "../src/StoreFactory.sol";
import {Base64} from "solady/utils/Base64.sol";
import {DeployPermit2} from "permit2/test/utils/DeployPermit2.sol";
import {MockERC20} from "./mocks/MockERC20.sol";
import {ISignatureTransfer} from "permit2/src/interfaces/ISignatureTransfer.sol";

interface Permit2 {
    function DOMAIN_SEPARATOR() external returns (bytes32);
}

contract StoreTest is Test, DeployPermit2 {
    Store public store;
    StoreFactory public factory;
    Store.Listing listing;

    event Staked(
        address indexed user,
        uint256 indexed id,
        address indexed currency,
        uint256 amount
    );
    event Unstaked(
        address indexed user,
        uint256 indexed id,
        address indexed currency,
        uint256 amount
    );
    event StakeForfeited(
        address indexed user,
        uint256 indexed tokenId,
        address indexed currency,
        uint256 amount
    );
    event OwnerWithdrawal(address indexed currency, uint256 amount);
    address permit2;
    address mockMulticaller = address(0x123);
    address owner = address(this);

    MockERC20 public token;
    address public user1;
    uint256 public user1Key;
    address public user2;
    uint256 public user2Key;
    uint256 public constant STAKE_AMOUNT = 1000e18;

    bytes32 DOMAIN_SEPARATOR;

    function setUp() public {
        permit2 = deployPermit2();
        DOMAIN_SEPARATOR = Permit2(permit2).DOMAIN_SEPARATOR();

        Store implementation = new Store(mockMulticaller, permit2);
        factory = new StoreFactory(address(implementation));

        bytes32 salt = keccak256("test");
        address storeAddress = factory.createStore(owner, salt);
        store = Store(storeAddress);

        (user1, user1Key) = makeAddrAndKey("user1");
        (user2, user2Key) = makeAddrAndKey("user2");

        token = new MockERC20("Test Token", "TEST");
        token.mint(user1, 10000e18);
        token.mint(user2, 10000e18);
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
            location: "dr5regw3c",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"Test Item","description":"Test Description","image":"ipfs://image1","animation_url":"","attributes":[{"trait_type":"Price","value":1000},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000456"},{"trait_type":"Status","value":"Open"},{"trait_type":"Location","value":"dr5regw3c"},{"trait_type":"Photo #1","value":"ipfs://image1"}]}';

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
            location: "9q5csz5vt",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"Video Item","description":"Item with videos","image":"ipfs://image1","external_url":"","animation_url":"ipfs://video1","attributes":[{"trait_type":"Price","value":2000},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000789"},{"trait_type":"Status","value":"Pending"},{"trait_type":"Location","value":"9q5csz5vt"},{"trait_type":"Photo #1","value":"ipfs://image1"},{"trait_type":"Video #1","value":"ipfs://video1"}]}';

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
            location: "dp3wm7zb2",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"Multi Media","description":"Multiple items","image":"ipfs://photo1","external_url":"","animation_url":"ipfs://video1","attributes":[{"trait_type":"Price","value":5000},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000abc"},{"trait_type":"Status","value":"Sold"},{"trait_type":"Location","value":"dp3wm7zb2"},{"trait_type":"Photo #1","value":"ipfs://photo1"},{"trait_type":"Photo #2","value":"ipfs://photo2"},{"trait_type":"Video #1","value":"ipfs://video1"},{"trait_type":"Video #2","value":"ipfs://video2"}]}';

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
            location: "dhvd3ybnp",
            images: images,
            videos: videos
        });

        uint256 tokenId = store.create(listing);
        string memory actualJSON = _extractJsonFromDataURI(
            store.tokenURI(tokenId)
        );

        string
            memory expectedJSON = '{"name":"No Media","description":"No media items","image":"","animation_url":"","attributes":[{"trait_type":"Price","value":100},{"trait_type":"Currency","value":"0x0000000000000000000000000000000000000def"},{"trait_type":"Status","value":"Open"},{"trait_type":"Location","value":"dhvd3ybnp"}]}';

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

    function _createListingWithToken() internal returns (uint256) {
        string[] memory images = new string[](1);
        images[0] = "ipfs://image1";
        string[] memory videos = new string[](0);

        listing = Store.Listing({
            price: 1000,
            currency: address(token),
            status: Store.ListingStatus.OPEN,
            name: "Test Item",
            description: "Test Description",
            location: "9q8yy8yuq",
            images: images,
            videos: videos
        });

        return store.create(listing);
    }

    function testStakeSuccess() public {
        uint256 tokenId = _createListingWithToken();
        uint256 nonce = 0;
        uint256 deadline = block.timestamp + 1 hours;

        vm.startPrank(user1);

        ISignatureTransfer.PermitTransferFrom memory permit = ISignatureTransfer
            .PermitTransferFrom({
                permitted: ISignatureTransfer.TokenPermissions({
                    token: address(token),
                    amount: STAKE_AMOUNT
                }),
                nonce: nonce,
                deadline: deadline
            });

        ISignatureTransfer.SignatureTransferDetails
            memory transferDetails = ISignatureTransfer
                .SignatureTransferDetails({
                    to: address(store),
                    requestedAmount: STAKE_AMOUNT
                });

        bytes memory signature = getPermitTransferSignatureForSpender(
            permit,
            user1Key,
            DOMAIN_SEPARATOR,
            address(store)
        );

        uint256 initialBalance = token.balanceOf(user1);
        uint256 initialStoreBalance = token.balanceOf(address(store));

        vm.expectEmit(true, true, true, true);
        emit Staked(user1, tokenId, address(token), STAKE_AMOUNT);

        store.stake(tokenId, permit, transferDetails, signature);

        assertEq(store.getStake(user1, tokenId), STAKE_AMOUNT);
        assertEq(token.balanceOf(user1), initialBalance - STAKE_AMOUNT);
        assertEq(
            token.balanceOf(address(store)),
            initialStoreBalance + STAKE_AMOUNT
        );
        vm.stopPrank();
    }

    function testStakeInvalidToken() public {
        uint256 tokenId = _createListingWithToken();
        uint256 nonce = 0;
        uint256 deadline = block.timestamp + 1 hours;

        MockERC20 wrongToken = new MockERC20("Wrong Token", "WRONG");
        wrongToken.mint(user1, 10000e18);

        vm.startPrank(user1);

        ISignatureTransfer.PermitTransferFrom memory permit = ISignatureTransfer
            .PermitTransferFrom({
                permitted: ISignatureTransfer.TokenPermissions({
                    token: address(wrongToken),
                    amount: STAKE_AMOUNT
                }),
                nonce: nonce,
                deadline: deadline
            });

        ISignatureTransfer.SignatureTransferDetails
            memory transferDetails = ISignatureTransfer
                .SignatureTransferDetails({
                    to: address(store),
                    requestedAmount: STAKE_AMOUNT
                });

        bytes memory signature = getPermitTransferSignatureForSpender(
            permit,
            user1Key,
            DOMAIN_SEPARATOR,
            address(store)
        );

        vm.expectRevert(Store.InvalidCurrency.selector);
        store.stake(tokenId, permit, transferDetails, signature);
        vm.stopPrank();
    }

    function testStakeZeroAmount() public {
        uint256 tokenId = _createListingWithToken();
        uint256 nonce = 0;
        uint256 deadline = block.timestamp + 1 hours;

        vm.startPrank(user1);

        ISignatureTransfer.PermitTransferFrom memory permit = ISignatureTransfer
            .PermitTransferFrom({
                permitted: ISignatureTransfer.TokenPermissions({
                    token: address(token),
                    amount: 0
                }),
                nonce: nonce,
                deadline: deadline
            });

        ISignatureTransfer.SignatureTransferDetails
            memory transferDetails = ISignatureTransfer
                .SignatureTransferDetails({
                    to: address(store),
                    requestedAmount: 0
                });

        bytes memory signature = getPermitTransferSignatureForSpender(
            permit,
            user1Key,
            DOMAIN_SEPARATOR,
            address(store)
        );

        vm.expectRevert(Store.InvalidAmount.selector);
        store.stake(tokenId, permit, transferDetails, signature);
        vm.stopPrank();
    }

    function testStakeInvalidRecipient() public {
        uint256 tokenId = _createListingWithToken();
        uint256 nonce = 0;
        uint256 deadline = block.timestamp + 1 hours;

        vm.startPrank(user1);

        ISignatureTransfer.PermitTransferFrom memory permit = ISignatureTransfer
            .PermitTransferFrom({
                permitted: ISignatureTransfer.TokenPermissions({
                    token: address(token),
                    amount: STAKE_AMOUNT
                }),
                nonce: nonce,
                deadline: deadline
            });

        ISignatureTransfer.SignatureTransferDetails
            memory transferDetails = ISignatureTransfer
                .SignatureTransferDetails({
                    to: user2,
                    requestedAmount: STAKE_AMOUNT
                });

        bytes memory signature = getPermitTransferSignatureForSpender(
            permit,
            user1Key,
            DOMAIN_SEPARATOR,
            address(store)
        );

        vm.expectRevert(Store.InvalidRecipient.selector);
        store.stake(tokenId, permit, transferDetails, signature);
        vm.stopPrank();
    }

    function testStakeNonExistentToken() public {
        uint256 nonce = 0;
        uint256 deadline = block.timestamp + 1 hours;

        vm.startPrank(user1);

        ISignatureTransfer.PermitTransferFrom memory permit = ISignatureTransfer
            .PermitTransferFrom({
                permitted: ISignatureTransfer.TokenPermissions({
                    token: address(token),
                    amount: STAKE_AMOUNT
                }),
                nonce: nonce,
                deadline: deadline
            });

        ISignatureTransfer.SignatureTransferDetails
            memory transferDetails = ISignatureTransfer
                .SignatureTransferDetails({
                    to: address(store),
                    requestedAmount: STAKE_AMOUNT
                });

        bytes memory signature = getPermitTransferSignatureForSpender(
            permit,
            user1Key,
            DOMAIN_SEPARATOR,
            address(store)
        );

        vm.expectRevert();
        store.stake(999, permit, transferDetails, signature);
        vm.stopPrank();
    }

    function testWithdrawStakeSuccess() public {
        uint256 tokenId = _createListingWithToken();

        vm.startPrank(user1);
        _stakeTokens(user1Key, tokenId, STAKE_AMOUNT);

        uint256 initialBalance = token.balanceOf(user1);
        uint256 initialStoreBalance = token.balanceOf(address(store));
        uint256 withdrawAmount = STAKE_AMOUNT / 2;

        vm.expectEmit(true, true, true, true);
        emit Unstaked(user1, tokenId, address(token), withdrawAmount);

        store.withdrawStake(tokenId, withdrawAmount);

        assertEq(store.getStake(user1, tokenId), STAKE_AMOUNT - withdrawAmount);
        assertEq(token.balanceOf(user1), initialBalance + withdrawAmount);
        assertEq(
            token.balanceOf(address(store)),
            initialStoreBalance - withdrawAmount
        );
        vm.stopPrank();
    }

    function testWithdrawStakeInsufficientStake() public {
        uint256 tokenId = _createListingWithToken();

        vm.startPrank(user1);
        _stakeTokens(user1Key, tokenId, STAKE_AMOUNT);

        vm.expectRevert(Store.InsufficientStake.selector);
        store.withdrawStake(tokenId, STAKE_AMOUNT + 1);
        vm.stopPrank();
    }

    function testWithdrawStakeZeroAmount() public {
        uint256 tokenId = _createListingWithToken();

        vm.startPrank(user1);
        _stakeTokens(user1Key, tokenId, STAKE_AMOUNT);

        vm.expectRevert(Store.InvalidAmount.selector);
        store.withdrawStake(tokenId, 0);
        vm.stopPrank();
    }

    function testForfeitStakeSuccess() public {
        uint256 tokenId = _createListingWithToken();

        vm.startPrank(user1);
        _stakeTokens(user1Key, tokenId, STAKE_AMOUNT);

        uint256 initialOwnerBalance = store.ownerBalance(address(token));

        vm.expectEmit(true, true, true, true);
        emit StakeForfeited(user1, tokenId, address(token), STAKE_AMOUNT);

        store.forfeitStake(tokenId);

        assertEq(store.getStake(user1, tokenId), 0);
        assertEq(
            store.ownerBalance(address(token)),
            initialOwnerBalance + STAKE_AMOUNT
        );
        vm.stopPrank();
    }

    function testForfeitStakeInsufficientStake() public {
        uint256 tokenId = _createListingWithToken();

        vm.startPrank(user1);
        vm.expectRevert(Store.InsufficientStake.selector);
        store.forfeitStake(tokenId);
        vm.stopPrank();
    }

    function testOwnerWithdrawBalance() public {
        uint256 tokenId = _createListingWithToken();

        vm.startPrank(user1);
        _stakeTokens(user1Key, tokenId, STAKE_AMOUNT);
        store.forfeitStake(tokenId);
        vm.stopPrank();

        uint256 ownerInitialBalance = token.balanceOf(owner);
        uint256 withdrawAmount = STAKE_AMOUNT / 2;

        vm.expectEmit(true, true, false, true);
        emit OwnerWithdrawal(address(token), withdrawAmount);

        store.withdrawBalance(address(token), withdrawAmount);

        assertEq(
            store.ownerBalance(address(token)),
            STAKE_AMOUNT - withdrawAmount
        );
        assertEq(token.balanceOf(owner), ownerInitialBalance + withdrawAmount);
    }

    function testOwnerWithdrawBalanceInsufficientBalance() public {
        vm.expectRevert(Store.InsufficientStake.selector);
        store.withdrawBalance(address(token), 1);
    }

    function testOwnerWithdrawBalanceZeroAmount() public {
        vm.expectRevert(Store.InvalidAmount.selector);
        store.withdrawBalance(address(token), 0);
    }

    function testMultipleUsersStaking() public {
        uint256 tokenId = _createListingWithToken();

        vm.startPrank(user1);
        _stakeTokens(user1Key, tokenId, STAKE_AMOUNT);
        vm.stopPrank();

        vm.startPrank(user2);
        _stakeTokens(user2Key, tokenId, STAKE_AMOUNT * 2);
        vm.stopPrank();

        assertEq(store.getStake(user1, tokenId), STAKE_AMOUNT);
        assertEq(store.getStake(user2, tokenId), STAKE_AMOUNT * 2);
    }

    function getPermitTransferSignatureForSpender(
        ISignatureTransfer.PermitTransferFrom memory permit,
        uint256 privateKey,
        bytes32 domainSeparator,
        address spender
    ) internal pure returns (bytes memory sig) {
        bytes32 tokenPermissions = keccak256(abi.encode(keccak256("TokenPermissions(address token,uint256 amount)"), permit.permitted));
        bytes32 msgHash = keccak256(
            abi.encodePacked(
                "\x19\x01",
                domainSeparator,
                keccak256(
                    abi.encode(
                        keccak256("PermitTransferFrom(TokenPermissions permitted,address spender,uint256 nonce,uint256 deadline)TokenPermissions(address token,uint256 amount)"),
                        tokenPermissions,
                        spender,
                        permit.nonce,
                        permit.deadline
                    )
                )
            )
        );

        (uint8 v, bytes32 r, bytes32 s) = vm.sign(privateKey, msgHash);
        return bytes.concat(r, s, bytes1(v));
    }

    function _stakeTokens(
        uint256 userKey,
        uint256 tokenId,
        uint256 amount
    ) internal {
        uint256 nonce = 0;
        uint256 deadline = block.timestamp + 1 hours;

        ISignatureTransfer.PermitTransferFrom memory permit = ISignatureTransfer
            .PermitTransferFrom({
                permitted: ISignatureTransfer.TokenPermissions({
                    token: address(token),
                    amount: amount
                }),
                nonce: nonce,
                deadline: deadline
            });

        ISignatureTransfer.SignatureTransferDetails
            memory transferDetails = ISignatureTransfer
                .SignatureTransferDetails({
                    to: address(store),
                    requestedAmount: amount
                });

        bytes memory signature = getPermitTransferSignatureForSpender(
            permit,
            userKey,
            DOMAIN_SEPARATOR,
            address(store)
        );
        store.stake(tokenId, permit, transferDetails, signature);
    }
}
