import { onchainTable, relations } from "ponder";

export const store = onchainTable("store", (t) => ({
	address: t.hex().primaryKey(),
	owner: t.hex(),
}));

export const listing = onchainTable("listing", (t) => ({
	id: t.bigint().primaryKey(),
	storeAddress: t.hex(),
	metadata: t.json(),
}));

export const listingRelations = relations(listing, ({ one }) => ({
	store: one(store, {
		fields: [listing.storeAddress],
		references: [store.address],
	}),
}));

export const storeRelations = relations(store, ({ many }) => ({
	listings: many(listing),
}));
