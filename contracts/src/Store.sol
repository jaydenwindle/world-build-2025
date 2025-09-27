// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import "solady/tokens/ERC721.sol";
import "solady/auth/Ownable.sol";
import "solady/utils/LibString.sol";
import "solady/utils/Base64.sol";
import "solady/utils/Initializable.sol";

import "multicaller/LibMulticaller.sol";

import "./Versioned.sol";

contract Store is Versioned, Initializable, Ownable, ERC721 {
    enum ListingStatus {
        OPEN,
        PENDING,
        SOLD
    }

    struct Listing {
        uint256 price;
        address currency;
        ListingStatus status;
        uint256 createdAt;
        string name;
        string description;
        string[] images;
        string[] videos;
    }

    event MetadataUpdate(uint256 _tokenId);

    address immutable multicaller;

    mapping(uint256 => Listing) public listings;

    string private _name;
    string public contractURI;

    uint256 public totalSupply = 0;

    constructor(address _multicaller) {
        _disableInitializers();

        multicaller = _multicaller;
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

    function tokenURI(
        uint256 id
    ) public view virtual override returns (string memory) {
        if (!_exists(id)) revert TokenDoesNotExist();

        Listing memory listing = listings[id];

        string memory attributes = string(
            abi.encodePacked(
                '[{"trait_type":"Price","value":',
                LibString.toString(listing.price),
                '},{"trait_type":"Currency","value":"',
                LibString.toHexString(listing.currency),
                '"},{"trait_type":"Status","value":"',
                _getStatusString(listing.status),
                '"},{"trait_type":"Created At","value":',
                LibString.toString(listing.createdAt),
                "}]"
            )
        );

        string memory imageUrl = listing.images.length > 0
            ? listing.images[0]
            : "";

        string memory json = string(
            abi.encodePacked(
                '{"name":"',
                listing.name,
                '","description":"',
                listing.description,
                '","image":"',
                imageUrl,
                '","attributes":',
                attributes,
                ',"external_url":"","animation_url":"',
                listing.videos.length > 0 ? listing.videos[0] : "",
                '"}'
            )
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
