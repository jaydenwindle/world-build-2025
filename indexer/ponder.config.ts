import { createConfig, factory } from "ponder";

import {
	storeAbi,
	storeFactoryAddress,
	storeFactoryAbi,
} from "@openmarket/contracts";
import { getAbiItem } from "viem";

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
			startBlock: 19829840,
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
			startBlock: 19829840,
		},
	},
});
