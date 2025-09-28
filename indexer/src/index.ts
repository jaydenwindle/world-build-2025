import { storeAbi } from "@openmarket/contracts";
import { ponder } from "ponder:registry";

import { store, listing, listingMedia } from "ponder:schema";
import { zeroAddress } from "viem";
import type { Address, Log } from "viem";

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

interface StoreCreatedArgs {
	store: Address;
	owner: Address;
}

interface TransferArgs {
	from: Address;
	id: bigint;
}

interface EventContext {
	db: any;
	client: any;
}

interface MediaEntry {
	listingId: bigint;
	listingStoreAddress: Address;
	type: "image" | "video";
	url: string;
}

const createStore = async (
	args: StoreCreatedArgs,
	context: EventContext
): Promise<void> => {
	await context.db
		.insert(store)
		.values({
			address: args.store,
			owner: args.owner,
		})
		.onConflictDoNothing();
};

const extractAttributeValue = (
	attributes: MetadataAttribute[],
	traitType: string
): string | undefined => {
	return attributes.find((trait) => trait.trait_type === traitType)?.value;
};

const extractMediaUrls = (
	attributes: MetadataAttribute[],
	mediaType: string
): string[] => {
	return attributes
		.filter((trait) => trait.trait_type.includes(mediaType))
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
};

const createMediaEntries = (
	id: bigint,
	storeAddress: Address,
	images: string[],
	videos: string[]
): MediaEntry[] => {
	const imageMediaEntries = images.map((imageUrl: string) => ({
		listingId: id,
		listingStoreAddress: storeAddress,
		type: "image" as const,
		url: imageUrl,
	}));

	const videoMediaEntries = videos.map((videoUrl: string) => ({
		listingId: id,
		listingStoreAddress: storeAddress,
		type: "video" as const,
		url: videoUrl,
	}));

	return [...imageMediaEntries, ...videoMediaEntries];
};

const handleTransfer = async (
	args: TransferArgs,
	storeAddress: Address,
	context: EventContext
): Promise<void> => {
	const { from, id } = args;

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

	const price = extractAttributeValue(attributes, "Price");
	const status = extractAttributeValue(attributes, "Status");
	const currency = extractAttributeValue(attributes, "Currency");

	const images = extractMediaUrls(attributes, "Photo");
	const videos = extractMediaUrls(attributes, "Video");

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

		const allMediaEntries = createMediaEntries(id, storeAddress, images, videos);

		if (allMediaEntries.length > 0) {
			await context.db
				.insert(listingMedia)
				.values(allMediaEntries)
				.onConflictDoNothing();
		}
	}
};

ponder.on("StoreFactory:StoreCreated", async ({ event, context }) => {
	await createStore(event.args, context);
});

ponder.on("Store:Transfer", async ({ event, context }) => {
	await handleTransfer(event.args, event.log.address, context);
});

ponder.on("InsecureStoreFactory:StoreCreated", async ({ event, context }) => {
	await createStore(event.args, context);
});

ponder.on("InsecureStore:Transfer", async ({ event, context }) => {
	await handleTransfer(event.args, event.log.address, context);
});
