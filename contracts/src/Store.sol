// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import "solady/tokens/ERC721.sol";
import "solady/auth/Ownable.sol";
import "solady/utils/LibString.sol";
import "solady/utils/Base64.sol";
import "solady/utils/Initializable.sol";
import "solady/utils/SafeTransferLib.sol";
import "solady/utils/ReentrancyGuard.sol";

import {ISignatureTransfer} from "permit2/src/interfaces/ISignatureTransfer.sol";

import "multicaller/LibMulticaller.sol";

import "./Versioned.sol";

contract Store is Versioned, Initializable, Ownable, ERC721, ReentrancyGuard {
    enum ListingStatus {
        OPEN,
        PENDING,
        SOLD
    }

    struct Listing {
        uint256 price;
        address currency;
        ListingStatus status;
        string name;
        string description;
        string location;
        string[] images;
        string[] videos;
    }

    event MetadataUpdate(uint256 _tokenId);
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

    error InvalidAmount();
    error InvalidRecipient();
    error InvalidCurrency();
    error InsufficientStake();

    address immutable multicaller;
    address immutable permit2;

    mapping(uint256 => Listing) public listings;

    /// @dev Maps user address => token ID => staked amount
    mapping(address => mapping(uint256 => uint256)) public stakes;

    /// @dev Maps currency address => total owner balance available for withdrawal
    mapping(address => uint256) public ownerBalance;

    string private _name;
    string public contractURI;

    uint256 public totalSupply = 0;

    constructor(address _multicaller, address _permit2) {
        _disableInitializers();

        multicaller = _multicaller;
        permit2 = _permit2;
    }

    function initialize(address initialOwner) public initializer {
        _initializeOwner(initialOwner);
        _name = "OpenMarket Store";
        contractURI = "";
    }

    function name() public view virtual override returns (string memory) {
        return _name;
    }

    function symbol() public view virtual override returns (string memory) {
        return "LISTING";
    }

    function create(Listing memory listing) public onlyOwner returns (uint256) {
        uint256 id = ++totalSupply;
        listings[id] = listing;
        _mint(owner(), id);
        return id;
    }

    function update(uint256 id, Listing memory listing) public onlyOwner {
        if (!_exists(id)) revert TokenDoesNotExist();
        listings[id] = listing;
        emit MetadataUpdate(id);
    }

    function setStoreName(string memory newName) public onlyOwner {
        _name = newName;
    }

    function setContractURI(string memory newContractURI) public onlyOwner {
        contractURI = newContractURI;
    }

    function stake(
        uint256 id,
        ISignatureTransfer.PermitTransferFrom calldata permit,
        ISignatureTransfer.SignatureTransferDetails calldata transferDetails,
        bytes calldata signature
    ) external nonReentrant {
        if (!_exists(id)) revert TokenDoesNotExist();

        if (transferDetails.requestedAmount == 0) revert InvalidAmount();
        if (transferDetails.to != address(this)) revert InvalidRecipient();

        address currency = listings[id].currency;

        if (permit.permitted.token != currency) revert InvalidCurrency();

        address sender = LibMulticaller.resolve(multicaller);

        stakes[sender][id] += transferDetails.requestedAmount;

        ISignatureTransfer(permit2).permitTransferFrom(
            permit,
            transferDetails,
            sender,
            signature
        );

        emit Staked(
            sender,
            id,
            permit.permitted.token,
            transferDetails.requestedAmount
        );
    }

    function withdrawStake(uint256 id, uint256 amount) external nonReentrant {
        if (!_exists(id)) revert TokenDoesNotExist();
        if (amount == 0) revert InvalidAmount();

        address sender = LibMulticaller.resolve(multicaller);

        uint256 currentStake = stakes[sender][id];

        if (currentStake < amount) revert InsufficientStake();

        stakes[sender][id] = currentStake - amount;

        address currency = listings[id].currency;

        SafeTransferLib.safeTransfer(currency, sender, amount);

        emit Unstaked(sender, id, currency, amount);
    }

    function forfeitStake(uint256 id) external nonReentrant {
        if (!_exists(id)) revert TokenDoesNotExist();

        address sender = LibMulticaller.resolve(multicaller);
        uint256 currentStake = stakes[sender][id];
        address currency = listings[id].currency;

        if (currentStake == 0) revert InsufficientStake();

        stakes[sender][id] = 0;
        ownerBalance[currency] += currentStake;

        emit StakeForfeited(sender, id, listings[id].currency, currentStake);
    }

    function withdrawBalance(
        address currency,
        uint256 amount
    ) external onlyOwner nonReentrant {
        if (amount == 0) revert InvalidAmount();

        uint256 currentBalance = ownerBalance[currency];
        if (currentBalance < amount) revert InsufficientStake();

        ownerBalance[currency] = currentBalance - amount;

        SafeTransferLib.safeTransfer(currency, owner(), amount);

        emit OwnerWithdrawal(currency, amount);
    }

    function getStake(
        address staker,
        uint256 id
    ) external view returns (uint256) {
        return stakes[staker][id];
    }

    function tokenURI(
        uint256 id
    ) public view virtual override returns (string memory) {
        if (!_exists(id)) revert TokenDoesNotExist();

        Listing memory listing = listings[id];

        // Build base attributes
        string memory attributes = string(
            abi.encodePacked(
                '[{"trait_type":"Price","value":',
                LibString.toString(listing.price),
                '},{"trait_type":"Currency","value":"',
                LibString.toHexString(listing.currency),
                '"},{"trait_type":"Status","value":"',
                _getStatusString(listing.status),
                '"},{"trait_type":"Location","value":"',
                listing.location,
                '"}'
            )
        );

        // Add photo traits
        for (uint256 i = 0; i < listing.images.length; i++) {
            attributes = string(
                abi.encodePacked(
                    attributes,
                    ',{"trait_type":"Photo #',
                    LibString.toString(i + 1),
                    '","value":"',
                    listing.images[i],
                    '"}'
                )
            );
        }

        // Add video traits
        for (uint256 i = 0; i < listing.videos.length; i++) {
            attributes = string(
                abi.encodePacked(
                    attributes,
                    ',{"trait_type":"Video #',
                    LibString.toString(i + 1),
                    '","value":"',
                    listing.videos[i],
                    '"}'
                )
            );
        }

        attributes = string(abi.encodePacked(attributes, "]"));

        string memory imageUrl = listing.images.length > 0
            ? listing.images[0]
            : "";

        // Build JSON with conditional external_url and animation_url
        string memory json = string(
            abi.encodePacked(
                '{"name":"',
                listing.name,
                '","description":"',
                listing.description,
                '","image":"',
                imageUrl,
                '"'
            )
        );

        // Add external_url only if videos exist
        if (listing.videos.length > 0) {
            json = string(
                abi.encodePacked(
                    json,
                    ',"external_url":"","animation_url":"',
                    listing.videos[0],
                    '"'
                )
            );
        } else {
            json = string(abi.encodePacked(json, ',"animation_url":""'));
        }

        // Add attributes last
        json = string(
            abi.encodePacked(json, ',"attributes":', attributes, "}")
        );

        return
            string(
                abi.encodePacked(
                    "data:application/json;base64,",
                    Base64.encode(bytes(json))
                )
            );
    }

    function _checkOwner() internal view virtual override {
        address sender = LibMulticaller.resolve(multicaller);
        if (sender != owner()) revert Unauthorized();
    }

    function _getStatusString(
        ListingStatus status
    ) internal pure returns (string memory) {
        if (status == ListingStatus.OPEN) return "Open";
        if (status == ListingStatus.PENDING) return "Pending";
        if (status == ListingStatus.SOLD) return "Sold";
        return "";
    }
}
