// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.13;

import "solady/utils/LibClone.sol";
import "./IStore.sol";

import "./Versioned.sol";

contract StoreFactory is Versioned {
    error StoreAlreadyExists();

    address public immutable implementation;

    event StoreCreated(
        address indexed store,
        address indexed owner,
        bytes32 indexed salt
    );

    constructor(address _storeImplementation) {
        implementation = _storeImplementation;
    }

    function createStore(
        address owner,
        bytes32 salt
    ) external returns (address store) {
        bytes32 deploySalt = _encodeSalt(owner, salt);

        store = LibClone.predictDeterministicAddress(
            implementation,
            deploySalt,
            address(this)
        );

        if (store.code.length > 0) return store;

        store = LibClone.cloneDeterministic(implementation, deploySalt);
        IStore(store).initialize(owner);

        emit StoreCreated(store, owner, salt);
    }

    function getStoreAddress(
        address owner,
        bytes32 salt
    ) external view returns (address) {
        bytes32 deploySalt = _encodeSalt(owner, salt);

        return
            LibClone.predictDeterministicAddress(
                implementation,
                deploySalt,
                address(this)
            );
    }

    function _encodeSalt(
        address owner,
        bytes32 salt
    ) internal pure returns (bytes32) {
        return keccak256(abi.encodePacked(owner, salt));
    }
}
