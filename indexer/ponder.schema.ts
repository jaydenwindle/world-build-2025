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

export const listingRelations = relations(listing, ({ one }) => ({
	store: one(store, {
		fields: [listing.storeAddress],
		references: [store.address],
	}),
}));

export const storeRelations = relations(store, ({ many }) => ({
	listings: many(listing),
}));
