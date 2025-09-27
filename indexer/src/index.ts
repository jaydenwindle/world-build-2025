import { storeAbi } from "@openmarket/contracts";
import { ponder } from "ponder:registry";

import { store, listing } from "ponder:schema";
import { zeroAddress } from "viem";

ponder.on("StoreFactory:StoreCreated", async ({ event, context }) => {
	await context.db
		.insert(store)
		.values({
			address: event.args.store,
			owner: event.args.owner,
		})
		.onConflictDoNothing();
});

ponder.on("Store:Transfer", async ({ event, context }) => {
	const { from, id } = event.args;
	const storeAddress = event.log.address;

	// Fetch the URI for the newly minted token.
	const tokenUri = await context.client.readContract({
		abi: storeAbi,
		address: storeAddress,
		functionName: "tokenURI",
		args: [id],
	});

	const metadata = await fetch(tokenUri).then((r) => r.json());

	if (from === zeroAddress) {
		await context.db
			.insert(listing)
			.values({
				id,
				storeAddress,
				metadata,
			})
			.onConflictDoNothing();
	}
});
