import { createClient } from "@ponder/client";
import * as schema from "@openmarket/indexer";

export const client = createClient(process.env.NEXT_PUBLIC_INDEXER_URL!, {
	schema,
});
