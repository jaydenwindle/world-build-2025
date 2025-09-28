import { createConfig, factory } from "ponder";

import {
	storeAbi,
	storeFactoryAddress,
	storeFactoryAbi,
	insecureStoreFactoryAddress,
} from "@openmarket/contracts";
import { getAbiItem } from "viem";

const startBlock = 19844191;

export default createConfig({
	chains: {
		worldchain: {
			id: 480,
			rpc: process.env.PONDER_RPC_URL_480!,
		},
	},
	contracts: {
		StoreFactory: {
			chain: "worldchain",
			address: storeFactoryAddress,
			abi: storeFactoryAbi,
			startBlock,
		},
		Store: {
			abi: storeAbi,
			chain: "worldchain",
			address: factory({
				address: storeFactoryAddress,
				// Event from the factory contract ABI which contains the child address.
				event: getAbiItem({
					abi: storeFactoryAbi,
					name: "StoreCreated",
				}),
				parameter: "store",
			}),
			startBlock,
		},
		// mock contracts for loading test data
		InsecureStoreFactory: {
			chain: "worldchain",
			address: insecureStoreFactoryAddress,
			abi: storeFactoryAbi,
			startBlock,
		},
		InsecureStore: {
			abi: storeAbi,
			chain: "worldchain",
			address: factory({
				address: insecureStoreFactoryAddress,
				// Event from the factory contract ABI which contains the child address.
				event: getAbiItem({
					abi: storeFactoryAbi,
					name: "StoreCreated",
				}),
				parameter: "store",
			}),
			startBlock,
		},
	},
});
