"use client";

import { useState, useEffect } from "react";
import {
	NavArrowLeft,
	UserBadgeCheck,
	StarSolid,
	ShareIos,
	Bookmark,
	ChatBubble,
	ChatPlusIn,
	DollarCircle,
} from "iconoir-react";
import {
	Button,
	Chip,
	Drawer,
	DrawerContent,
	DrawerHeader,
	DrawerTitle,
	DrawerTrigger,
	Input,
	Token,
	TopBar,
	Typography,
} from "@worldcoin/mini-apps-ui-kit-react";
import { Page } from "@/components/PageLayout";
import { GeohashMap } from "@/components/GeohashMap";
import { MediaSlider } from "@/components/MediaSlider";
import { usePonderQuery } from "@ponder/react";
import * as schema from "@openmarket/indexer";
import { convertIPFSUriToDisplayUrl, MediaItem } from "@/utils/mediaUtils";
import {
	getTokenSymbolFromAddress,
	formatTokenAmount,
} from "@/utils/tokenMapping";
import { eq, and } from "@ponder/client";
import { MiniKit, Tokens, tokenToDecimals } from "@worldcoin/minikit-js";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { walletAuth } from "@/auth/wallet";

interface ListingDetailsProps {
	params: {
		address: string;
		id: string;
	};
}

export default function ListingDetails({ params }: ListingDetailsProps) {
	const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
	const [stakeAmount, setStakeAmount] = useState("");
	const [editStakeAmount, setEditStakeAmount] = useState("");
	const { address, id } = params;

	// Get localStorage keys for this specific listing
	const getStorageKey = (suffix: string) => `stake_${address}_${id}_${suffix}`;

	// Initialize state from localStorage
	const [hasStaked, setHasStaked] = useState(() => {
		if (typeof window !== "undefined") {
			return localStorage.getItem(getStorageKey("hasStaked")) === "true";
		}
		return false;
	});

	const [currentStakeAmount, setCurrentStakeAmount] = useState(() => {
		if (typeof window !== "undefined") {
			return localStorage.getItem(getStorageKey("amount")) || "2.5";
		}
		return "2.5";
	});

	const { data: session } = useSession();
	const router = useRouter();

	// Helper functions to update state and localStorage
	const updateStakeState = (hasStaked: boolean, amount?: string) => {
		setHasStaked(hasStaked);
		localStorage.setItem(getStorageKey("hasStaked"), hasStaked.toString());

		if (amount !== undefined) {
			setCurrentStakeAmount(amount);
			localStorage.setItem(getStorageKey("amount"), amount);
		}
	};

	const clearStakeState = () => {
		setHasStaked(false);
		setCurrentStakeAmount("0");
		localStorage.removeItem(getStorageKey("hasStaked"));
		localStorage.removeItem(getStorageKey("amount"));
	};

	const listingQuery = usePonderQuery({
		queryFn: (db) =>
			db
				.select()
				.from(schema.listing)
				.where(
					and(
						eq(schema.listing.storeAddress, address as `0x${string}`),
						eq(schema.listing.id, BigInt(id)),
					),
				)
				.limit(1),
	});

	const listingMediaQuery = usePonderQuery({
		queryFn: (db) =>
			db
				.select()
				.from(schema.listingMedia)
				.where(
					and(
						eq(
							schema.listingMedia.listingStoreAddress,
							address as `0x${string}`,
						),
						eq(schema.listingMedia.listingId, BigInt(id)),
					),
				),
	});

	const storeQuery = usePonderQuery({
		queryFn: (db) =>
			db
				.select()
				.from(schema.store)
				.where(eq(schema.store.address, address as `0x${string}`))
				.limit(1),
	});

	const listing = listingQuery.data?.[0];
	const media = listingMediaQuery.data || [];
	const store = storeQuery.data?.[0];
	const isOwner =
		store?.owner?.toLowerCase() === session?.user?.id?.toLowerCase();

	const handleChatClick = () => {
		// Handle chat functionality
		// console.log('Chat clicked for listing:', params.id);
	};

	const truncateDescription = (text: string, limit: number = 150) => {
		if (text?.length <= limit) return text;
		return text.slice(0, limit) + "...";
	};

	if (
		listingQuery.isLoading ||
		listingMediaQuery.isLoading ||
		storeQuery.isLoading
	) {
		return (
			<Page>
				<Page.Header>
					<TopBar
						className="fixed top-0 left-0 right-0"
						startAdornment={
							<Button
								onClick={() => window.history.back()}
								size="icon"
								variant="tertiary"
							>
								<NavArrowLeft className="font-medium" />
							</Button>
						}
					/>
				</Page.Header>
				<Page.Main className="p-0">
					<div className="flex flex-col items-center justify-center h-64">
						<Typography variant="body" className="text-gray-500">
							Loading listing details...
						</Typography>
					</div>
				</Page.Main>
			</Page>
		);
	}

	if (!listing) {
		return (
			<Page>
				<Page.Header>
					<TopBar
						className="fixed top-0 left-0 right-0"
						startAdornment={
							<Button
								onClick={() => window.history.back()}
								size="icon"
								variant="tertiary"
							>
								<NavArrowLeft className="font-medium" />
							</Button>
						}
					/>
				</Page.Header>
				<Page.Main className="p-0">
					<div className="flex flex-col items-center justify-center h-64">
						<Typography variant="body" className="text-gray-500">
							Listing not found
						</Typography>
					</div>
				</Page.Main>
			</Page>
		);
	}

	// Create media array from listingMedia, fallback to listing.image or placeholder
	let mediaItems: MediaItem[];
	if (media?.length > 0) {
		mediaItems = media.map((item, index) => ({
			id: `${item.listingStoreAddress}-${item.listingId}-${index}`,
			type: item.type === "image" ? "photo" : "video",
			url: convertIPFSUriToDisplayUrl(item.url),
		}));
	} else if (listing?.image) {
		mediaItems = [
			{
				id: `${listing.storeAddress}-${listing.id}-fallback`,
				type: "photo",
				url: convertIPFSUriToDisplayUrl(listing.image),
			},
		];
	} else {
		mediaItems = [
			{
				id: "placeholder",
				type: "photo",
				url: "https://picsum.photos/600/400?random=10",
			},
		];
	}

	const renderFooterContent = () => {
		// Show edit button if user owns the listing
		if (isOwner) {
			return (
				<Button
					fullWidth
					onClick={() => {
						router.push(`/listings/${address}/${id}/edit`);
					}}
				>
					Edit Listing
				</Button>
			);
		}

		if (!session?.user?.id) {
			return (
				<Button
					fullWidth
					onClick={async () => {
						try {
							await walletAuth(`/listings/${address}/${id}`);
						} catch (error) {
							console.error("Authentication failed:", error);
						}
					}}
				>
					<ChatPlusIn /> Sign In to Chat
				</Button>
			);
		}

		if (hasStaked) {
			return (
				<div className="flex gap-2">
					<Drawer height="fit">
						<DrawerTrigger asChild>
							<Button fullWidth variant="secondary">
								<Token
									value={getTokenSymbolFromAddress(listing.currency)}
									size={20}
								/>
								Edit Stake
							</Button>
						</DrawerTrigger>
						<DrawerContent className="p-6">
							<DrawerHeader>
								<DrawerTitle>Edit Your Stake</DrawerTitle>
							</DrawerHeader>
							<div className="mt-4 space-y-4">
								<Typography variant="body" className="text-gray-600">
									Manage your current stake for this listing. You can update the
									amount, withdraw, or transfer to the seller.
								</Typography>
								<Input
									label="New stake amount"
									value={editStakeAmount || currentStakeAmount}
									onChange={(e) => setEditStakeAmount(e.target.value)}
									type="number"
									className="text-lg"
									placeholder={currentStakeAmount}
									endAdornment={
										<Token
											value={getTokenSymbolFromAddress(listing.currency)}
											size={24}
										/>
									}
								/>
								<div className="space-y-2">
									<Button
										fullWidth
										onClick={() => {
											// TODO: Implement update stake
											console.log("Update stake to:", editStakeAmount);
										}}
									>
										Update Stake
									</Button>
									<Button
										fullWidth
										variant="secondary"
										onClick={() => {
											// TODO: Implement withdraw stake
											console.log("Withdraw current stake");
											clearStakeState();
										}}
									>
										Withdraw {currentStakeAmount}{" "}
										{getTokenSymbolFromAddress(listing.currency)}
									</Button>
									<Button
										fullWidth
										variant="tertiary"
										onClick={() => {
											// TODO: Implement transfer to seller
											console.log("Transfer current stake to seller");
											clearStakeState();
										}}
									>
										Transfer {currentStakeAmount}{" "}
										{getTokenSymbolFromAddress(listing.currency)} to Seller
									</Button>
								</div>
							</div>
						</DrawerContent>
					</Drawer>
					<Button
						fullWidth
						onClick={async () => {
							if (session?.user.id) {
								const { username } = await MiniKit.getUserByAddress(
									session?.user.id,
								);

								const link = `https://worldcoin.org/mini-app?app_id=app_e293fcd0565f45ca296aa317212d8741&path=/${username}/draft?message=hi from openmarket!`;

								console.log(link);

								window.location.href = link;
							}
						}}
					>
						<ChatPlusIn /> Message
					</Button>
				</div>
			);
		}

		return (
			<Drawer height="fit">
				<DrawerTrigger asChild>
					<Button fullWidth>
						<ChatPlusIn /> Stake to Unlock Chat
					</Button>
				</DrawerTrigger>
				<DrawerContent className="p-6">
					<DrawerHeader>
						<DrawerTitle>Stake to Unlock Chat</DrawerTitle>
					</DrawerHeader>
					<div className="mt-4 space-y-4">
						<Typography variant="body" className="text-gray-600">
							You need to stake tokens to unlock chat with the seller. This
							helps ensure serious buyers and protects against spam.
						</Typography>
						<Input
							label="Amount to stake"
							value={stakeAmount}
							onChange={(e) => setStakeAmount(e.target.value)}
							type="number"
							className="text-lg"
							endAdornment={
								<Token
									value={getTokenSymbolFromAddress(listing.currency)}
									size={24}
								/>
							}
						/>
						<Button
							fullWidth
							onClick={async () => {
								if (!stakeAmount || parseFloat(stakeAmount) <= 0) {
									console.log("Please enter a valid stake amount");
									return;
								}

								try {
									// Debug: Check MiniKit installation
									console.log("MiniKit installed:", MiniKit.isInstalled());

									const tokenSymbolString = getTokenSymbolFromAddress(
										listing.currency,
									);
									console.log("Token symbol string:", tokenSymbolString);

									const tokenSymbol =
										Tokens[tokenSymbolString as keyof typeof Tokens];
									console.log("Token symbol enum:", tokenSymbol);

									if (!tokenSymbol) {
										console.log(`Unsupported token: ${tokenSymbolString}`);
										alert(`Unsupported token: ${tokenSymbolString}`);
										return;
									}

									const tokenAmount = tokenToDecimals(
										parseFloat(stakeAmount),
										tokenSymbol,
									).toString();
									console.log("Token amount (formatted):", tokenAmount);

									const payload = {
										reference: "1234",
										to: address as `0x${string}`,
										tokens: [
											{
												symbol: tokenSymbol,
												token_amount: tokenAmount,
											},
										],
										description: `Stake for listing: ${listing.name}`,
									};

									console.log("Payment payload:", payload);

									const { finalPayload } =
										await MiniKit.commandsAsync.pay(payload);

									console.log("Payment response:", finalPayload);

									if (finalPayload.status === "success") {
										console.log("Stake successful!");
										updateStakeState(true, stakeAmount);
										// Optionally refresh the page or update UI
									} else {
										console.log("Stake transaction failed");
										updateStakeState(true, stakeAmount); // For demo purposes
									}
								} catch (error) {
									console.error("Staking error:", error);
									setHasStaked(true);
								}
							}}
						>
							<Token
								value={getTokenSymbolFromAddress(listing.currency)}
								size={20}
							/>
							Stake
						</Button>
						<Typography
							variant="body"
							className="text-xs text-gray-500 text-center"
						>
							You can withdraw your stake at any time
						</Typography>
					</div>
				</DrawerContent>
			</Drawer>
		);
	};

	return (
		<Page>
			<Page.Header>
				<TopBar
					className="fixed top-0 left-0 right-0"
					startAdornment={
						<Button
							onClick={() => window.history.back()}
							size="icon"
							variant="tertiary"
						>
							<NavArrowLeft className="font-medium" />
						</Button>
					}
				/>
			</Page.Header>

			<Page.Main className="p-0">
				<div className="flex flex-col">
					{/* Media Carousel */}
					<MediaSlider mediaItems={mediaItems} />

					<div className="p-6">
						<Typography variant="heading" level={1} className="text-xl mb-4">
							{listing.name}
						</Typography>

						<div className="flex flex-row gap-2 mb-4">
							{listing.price && (
								<div className="bg-gray-200 rounded-full flex flex-row gap-1 items-center pr-2 border-white border-2">
									<Token
										value={getTokenSymbolFromAddress(listing.currency)}
										size={24}
									/>
									<Typography variant="body" className="text-sm text-gray-900">
										{formatTokenAmount(listing.price, listing.currency)}
									</Typography>
								</div>
							)}
							{/* <Chip */}
							{/* 	label="Verified" */}
							{/* 	variant="success" */}
							{/* 	icon={<UserBadgeCheck />} */}
							{/* ></Chip> */}
							{/* <Chip */}
							{/* 	label="Sponsored" */}
							{/* 	variant="warning" */}
							{/* 	icon={<StarSolid />} */}
							{/* ></Chip> */}
						</div>

						{/* Description */}
						{listing.description && (
							<div className="mb-6">
								<Typography
									variant="heading"
									level={3}
									className="text-md mb-2 text-gray-700"
								>
									Description
								</Typography>
								<Typography variant="body" className="text-sm">
									{isDescriptionExpanded
										? listing.description
										: truncateDescription(listing.description)}
								</Typography>

								{listing.description?.length > 150 && (
									<button
										type="button"
										onClick={() =>
											setIsDescriptionExpanded(!isDescriptionExpanded)
										}
										className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
									>
										{isDescriptionExpanded ? "Show less" : "Show more"}
									</button>
								)}
							</div>
						)}

						{/* Map - commented out since we don't have geohash data */}
						{/* <div className="mb-6">
							<Typography
								variant="heading"
								level={3}
								className="text-md mb-2 text-gray-700"
							>
								Location
							</Typography>
							<GeohashMap
								geohashValue={listing.geohash}
								height="150px"
								className="border border-gray-200"
							/>
						</div> */}
						<div className="flex flex-row gap-2 justify-center">
							<Button fullWidth size="sm" variant="secondary">
								<Bookmark /> Save
							</Button>
							<Button fullWidth size="sm" variant="secondary">
								<ShareIos /> Share
							</Button>
						</div>
					</div>
				</div>
			</Page.Main>
			<Page.Footer className="pt-4">{renderFooterContent()}</Page.Footer>
		</Page>
	);
}
