import { foundry } from "@wagmi/cli/plugins";
import { react } from "@wagmi/cli/plugins";

export default {
	out: "generated.ts",
	contracts: [],
	plugins: [
		foundry({
			project: ".",
			deployments: {
				MulticallerWithSender: "0xEfBafCEae9cb3404f79dD470f7e0ef0a8994e990",
				Store: "0x9D09458a6D883Db96bc4acac5d8dC06B1AB0149F",
				StoreFactory: "0xCaeDD94915f9D55932014fa0383BB5A2C3aA086D",
			},
		}),
		react(),
	],
};
