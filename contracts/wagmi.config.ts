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
				StoreFactory: "0x46c444FA4065d18Bb36F36a83C47f2e2Ad5Da58a",
			},
		}),
		react(),
	],
};
