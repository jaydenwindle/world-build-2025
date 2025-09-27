import { storeAbi } from "@openmarket/contracts";
import { ponder } from "ponder:registry";

import { store, listing, listingMedia } from "ponder:schema";
import { zeroAddress } from "viem";

interface MetadataAttribute {
	trait_type: string;
	value: string;
}

interface ListingMetadata {
	name: string;
	description: string;
	image: string;
	attributes: MetadataAttribute[];
}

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

	const metadata = (await fetch(tokenUri).then((r) =>
		r.json(),
	)) as ListingMetadata;
	console.log(metadata);

	const { name, description, image, attributes } = metadata;

	const price = attributes.find((trait) => trait.trait_type === "Price")?.value;
	const status = attributes.find(
		(trait) => trait.trait_type === "Status",
	)?.value;
	const currency = attributes.find(
		(trait) => trait.trait_type === "Currency",
	)?.value;

	const images = attributes
		.filter((trait) => trait.trait_type.includes("Photo"))
		.map((trait) => ({
			trait_type: trait.trait_type,
			value: trait.value,
		}))
		.sort((a, b) => {
			const aNum = parseInt(a.trait_type.match(/\d+/)?.[0] || "0", 10);
			const bNum = parseInt(b.trait_type.match(/\d+/)?.[0] || "0", 10);
			return aNum - bNum;
		})
		.map((trait) => trait.value);

	const videos = attributes
		.filter((trait) => trait.trait_type.includes("Video"))
		.map((trait) => ({
			trait_type: trait.trait_type,
			value: trait.value,
		}))
		.sort((a, b) => {
			const aNum = parseInt(a.trait_type.match(/\d+/)?.[0] || "0", 10);
			const bNum = parseInt(b.trait_type.match(/\d+/)?.[0] || "0", 10);
			return aNum - bNum;
		})
		.map((trait: MetadataAttribute) => trait.value);

	console.log(images, videos);

	if (from === zeroAddress) {
		await context.db
			.insert(listing)
			.values({
				id,
				storeAddress,
				name,
				description,
				image,
				price: BigInt(price || 0),
				status,
				currency,
				metadata,
			})
			.onConflictDoNothing();

		// Store images as listingMedia
		const imageMediaEntries = images.map((imageUrl: string) => ({
			listingId: id,
			listingStoreAddress: storeAddress,
			type: "image" as const,
			url: imageUrl,
		}));

		// Store videos as listingMedia
		const videoMediaEntries = videos.map((videoUrl: string) => ({
			listingId: id,
			listingStoreAddress: storeAddress,
			type: "video" as const,
			url: videoUrl,
		}));

		const allMediaEntries = [...imageMediaEntries, ...videoMediaEntries];

		if (allMediaEntries.length > 0) {
			await context.db
				.insert(listingMedia)
				.values(allMediaEntries)
				.onConflictDoNothing();
		}
	}
});
