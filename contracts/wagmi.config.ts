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
				Store: "0x0807Fe2FcB9eA84238Ba5b92B5d4BDEA54032493",
				StoreFactory: "0x9268CDa7D76601F5F2EF6D0239ea783A1074938A",
			},
		}),
		react(),
	],
};
