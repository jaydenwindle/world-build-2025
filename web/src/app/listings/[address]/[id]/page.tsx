"use client";

import { useState, useEffect } from "react";
import {
	NavArrowLeft,
	UserBadgeCheck,
	StarSolid,
	ShareIos,
	Bookmark,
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
import { Splide, SplideSlide } from "react-splide-ts";
import GLightbox from "glightbox";
import { GeohashMap } from "@/components/GeohashMap";
import { usePonderQuery } from "@ponder/react";
import * as schema from "@openmarket/indexer";
import { convertIPFSUriToDisplayUrl } from "@/utils/mediaUtils";
import { formatEther } from "viem";
import { eq, and } from "@ponder/client";

interface ListingDetailsProps {
	params: {
		address: string;
		id: string;
	};
}

export default function ListingDetails({ params }: ListingDetailsProps) {
	const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
	const { address, id } = params;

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

	const listing = listingQuery.data?.[0];

	useEffect(() => {
		const lightbox = GLightbox({
			selector: "[data-glightbox]",
		});

		return () => {
			lightbox.destroy();
		};
	}, []);

	const handleChatClick = () => {
		// Handle chat functionality
		// console.log('Chat clicked for listing:', params.id);
	};

	const truncateDescription = (text: string, limit: number = 150) => {
		if (text.length <= limit) return text;
		return text.slice(0, limit) + "...";
	};

	if (listingQuery.isLoading) {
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

	// Create images array from the single image, fallback to placeholder
	const images = listing.image
		? [listing.image]
		: ["https://picsum.photos/600/400?random=10"];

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
					{/* Image Carousel */}
					<div className=" overflow-hidden">
						<Splide
							options={{
								arrows: false,
							}}
						>
							{images.map((image, index) => (
								<SplideSlide key={image}>
									<a
										href={convertIPFSUriToDisplayUrl(image)}
										data-glightbox={`type: image`}
									>
										<img
											src={convertIPFSUriToDisplayUrl(image)}
											alt=""
											className="w-full h-auto cursor-pointer aspect-square object-cover"
										/>
									</a>
								</SplideSlide>
							))}
						</Splide>
					</div>

					<div className="p-6">
						<Typography variant="heading" level={1} className="text-xl mb-4">
							{listing.name}
						</Typography>

						<div className="flex flex-row gap-2 mb-4">
							{listing.price && (
								<div className="bg-gray-200 rounded-full flex flex-row gap-1 items-center pr-2 border-white border-2">
									<Token value="USDC" size={24} />
									<Typography variant="body" className="text-sm text-gray-900">
										{formatEther(listing.price)}
									</Typography>
								</div>
							)}
							<Chip
								label="Verified"
								variant="success"
								icon={<UserBadgeCheck />}
							></Chip>
							<Chip
								label="Sponsored"
								variant="warning"
								icon={<StarSolid />}
							></Chip>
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

								{listing.description.length > 150 && (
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
					</div>
				</div>
			</Page.Main>
			<Page.Footer>
				<Input
					className="my-4"
					label="Reply"
					aria-placeholder="hi, is this available?"
					endAdornment={
						<Button
							onClick={handleChatClick}
							variant="secondary"
							size="sm"
							className="w-full p-0 border-0 gap-1"
						>
							Send
						</Button>
					}
				></Input>
				<div className="flex flex-row gap-2 justify-center">
					<Button fullWidth size="sm" variant="secondary">
						<Bookmark /> Save
					</Button>
					<Button fullWidth size="sm" variant="secondary">
						<ShareIos /> Share
					</Button>
				</div>
			</Page.Footer>
		</Page>
	);
}
