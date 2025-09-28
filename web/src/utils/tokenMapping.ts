import { zeroAddress, formatUnits } from "viem";
import { Tokens } from "@worldcoin/minikit-js";

// Token addresses (lowercase for consistent lookup)
const USDC_ADDRESS = "0x66145f38cbac35ca6f1dfb4914df98f1614aea88";

// Token address to symbol mapping
export const TOKEN_ADDRESS_MAP: Record<string, string> = {
	[zeroAddress]: "WLD", // Default to WLD for zero address
	[USDC_ADDRESS]: "USDC",
};

// Token address to Tokens enum mapping
export const TOKEN_ENUM_MAP: Record<string, Tokens> = {
	[zeroAddress]: Tokens.WLD,
	[USDC_ADDRESS]: Tokens.USDC,
};

/**
 * Convert a token address to its symbol
 * @param tokenAddress - The token contract address
 * @returns The token symbol (e.g., "USDC", "WLD", "ETH")
 */
export function getTokenSymbolFromAddress(tokenAddress: string): string {
	return TOKEN_ADDRESS_MAP[tokenAddress.toLowerCase()] || "WLD";
}

// Token address to decimals mapping
const TOKEN_DECIMALS_MAP: Record<string, number> = {
	[zeroAddress]: 18, // WLD uses 18 decimals
	[USDC_ADDRESS]: 6, // USDC uses 6 decimals
};

/**
 * Format a token amount with the correct decimals
 * @param amount - The amount as a bigint or string
 * @param tokenAddress - The token contract address
 * @returns Formatted string with correct decimal places
 */
export function formatTokenAmount(amount: bigint | string, tokenAddress: string): string {
	const decimals = TOKEN_DECIMALS_MAP[tokenAddress.toLowerCase()] || 18;
	const amountBigInt = typeof amount === 'string' ? BigInt(amount) : amount;
	return formatUnits(amountBigInt, decimals);
}