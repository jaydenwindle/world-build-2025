"use client";

import { useState, useEffect } from "react";
import {
	NavArrowLeft,
	UserBadgeCheck,
	StarSolid,
	ShareIos,
	Bookmark,
	ChatBubble,
} from "iconoir-react";
import {
	Button,
	Chip,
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
import { MiniKit } from "@worldcoin/minikit-js";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";

interface ListingDetailsProps {
	params: {
		address: string;
		id: string;
	};
}

export default function ListingDetails({ params }: ListingDetailsProps) {
	const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
	const { address, id } = params;

	const { data: session } = useSession();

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

	const listing = listingQuery.data?.[0];
	const media = listingMediaQuery.data || [];

	const handleChatClick = () => {
		// Handle chat functionality
		// console.log('Chat clicked for listing:', params.id);
	};

	const truncateDescription = (text: string, limit: number = 150) => {
		if (text?.length <= limit) return text;
		return text.slice(0, limit) + "...";
	};

	if (listingQuery.isLoading || listingMediaQuery.isLoading) {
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
			<Page.Footer className="pt-4">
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
					<ChatBubble /> Message Seller
				</Button>
				{/* <Input */}
				{/* 	className="my-4" */}
				{/* 	label="Reply" */}
				{/* 	aria-placeholder="hi, is this available?" */}
				{/* 	endAdornment={ */}
				{/* 		<Button */}
				{/* 			onClick={handleChatClick} */}
				{/* 			variant="secondary" */}
				{/* 			size="sm" */}
				{/* 			className="w-full p-0 border-0 gap-1" */}
				{/* 		> */}
				{/* 			Send */}
				{/* 		</Button> */}
				{/* 	} */}
				{/* ></Input> */}
			</Page.Footer>
		</Page>
	);
}
