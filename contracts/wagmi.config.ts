import { foundry } from "@wagmi/cli/plugins";
import { react } from "@wagmi/cli/plugins";

export default {
	out: "generated.ts",
	contracts: [],
	plugins: [
		foundry({
			project: ".",
			deployments: {
				Store: "0x1F70B33FBb2b0da17A741a94ddaA20d267ad9F05",
				StoreFactory: "0xE8864fA859Ba92A79097ABeAC1fBB6D6DE1A2c22",
			},
		}),
		react(),
	],
};
