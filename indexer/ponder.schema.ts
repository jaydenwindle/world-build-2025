import { onchainTable, relations, primaryKey } from "ponder";

export const store = onchainTable("store", (t) => ({
	address: t.hex().primaryKey(),
	owner: t.hex(),
}));

export const listing = onchainTable(
	"listing",
	(t) => ({
		id: t.bigint(),
		storeAddress: t.hex(),
		name: t.text(),
		description: t.text(),
		image: t.text(),
		price: t.bigint(),
		status: t.text(),
		currency: t.text(),
		metadata: t.json(),
	}),
	(table) => ({
		pk: primaryKey({ columns: [table.storeAddress, table.id] }),
	}),
);

export const listingMedia = onchainTable(
	"listing_media", 
	(t) => ({
		listingId: t.bigint(),
		listingStoreAddress: t.hex(),
		type: t.text(),
		url: t.text(),
	}),
	(table) => ({
		pk: primaryKey({ columns: [table.listingStoreAddress, table.listingId, table.url] }),
	}),
);

export const listingRelations = relations(listing, ({ one, many }) => ({
	store: one(store, {
		fields: [listing.storeAddress],
		references: [store.address],
	}),
	media: many(listingMedia),
}));

export const listingMediaRelations = relations(listingMedia, ({ one }) => ({
	listing: one(listing, {
		fields: [listingMedia.listingStoreAddress, listingMedia.listingId],
		references: [listing.storeAddress, listing.id],
	}),
}));

export const storeRelations = relations(store, ({ many }) => ({
	listings: many(listing),
}));
