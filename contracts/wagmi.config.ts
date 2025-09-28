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
				Store: "0x7ad45C5670160Cb13c6C8cBD22d09A30D08b1c2a",
				StoreFactory: "0x28A28343f9b42f2d7691cc8eE9baD676457F4a90",
				InsecureStoreFactory: "0x3523D6D19FfC7C9548c3547b00BEFC7e24eB61C6",
			},
		}),
		react(),
	],
};
