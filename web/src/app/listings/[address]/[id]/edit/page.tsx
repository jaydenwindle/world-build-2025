"use client";

import { MediaSlider } from "@/components/MediaSlider";
import { Page } from "@/components/PageLayout";
import { GeohashMap } from "@/components/GeohashMap";
import { convertIPFSUriToDisplayUrl, MediaItem } from "@/utils/mediaUtils";
import * as geohash from "ngeohash";
import {
	BottomBar,
	Button,
	Input,
	Select,
	TextArea,
	TopBar,
	Typography,
} from "@worldcoin/mini-apps-ui-kit-react";
import { MiniKit, tokenToDecimals, Tokens } from "@worldcoin/minikit-js";
import { useWaitForTransactionReceipt } from "@worldcoin/minikit-react";
import { ArrowLeft, MapPin, MediaImagePlus, NavArrowLeft } from "iconoir-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import {
	multicallerWithSenderAbi,
	multicallerWithSenderAddress,
	storeAbi,
} from "@openmarket/contracts";
import {
	createPublicClient,
	encodeFunctionData,
	Hex,
	http,
	zeroAddress,
} from "viem";
import { worldchain } from "viem/chains";
import { usePonderQuery } from "@ponder/react";
import * as schema from "@openmarket/indexer";
import { eq, and } from "@ponder/client";
import {
	getTokenSymbolFromAddress,
	formatTokenAmount,
} from "@/utils/tokenMapping";

interface FormData {
	title: string;
	description: string;
	price: string;
	currency: string;
	location: string;
}

interface EditListingProps {
	params: {
		address: string;
		id: string;
	};
}

export default function EditListing({ params }: EditListingProps) {
	const router = useRouter();
	const { address, id } = params;
	const {
		register,
		handleSubmit,
		control,
		formState: { errors, isValid, isSubmitting },
		setValue,
		reset,
	} = useForm<FormData>({
		defaultValues: {
			title: "",
			description: "",
			price: "",
			currency: "USDC",
			location: "",
		},
		mode: "onChange",
	});

	const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
	const [geohashValue, setGeohashValue] = useState<string>("");
	const [isLoadingLocation, setIsLoadingLocation] = useState(false);
	const [transactionId, setTransactionId] = useState<string>("");
	const [transactionError, setTransactionError] = useState<string>("");

	const { data: session } = useSession();

	// Create public client for transaction receipt checking
	const publicClient = createPublicClient({
		chain: worldchain,
		transport: http(),
	});

	// Wait for transaction receipt
	const {
		isLoading: isConfirming,
		isSuccess: isConfirmed,
		isError: isTransactionError,
		error: transactionReceiptError,
	} = useWaitForTransactionReceipt({
		client: publicClient,
		appConfig: {
			app_id: process.env.NEXT_PUBLIC_APP_ID as `app_${string}`,
		},
		transactionId: transactionId,
	});

	// Query listing data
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

	// Populate form with existing listing data
	useEffect(() => {
		if (listing) {
			reset({
				title: listing.name || "",
				description: listing.description || "",
				price: listing.price
					? formatTokenAmount(listing.price, listing.currency)
					: "",
				currency: getTokenSymbolFromAddress(listing.currency),
				location: listing.metadata?.location || "",
			});

			// Set geohash if available
			if (listing.metadata?.location) {
				setGeohashValue(listing.metadata.location as string);
			}
		}
	}, [listing, reset]);

	// Load media items
	useEffect(() => {
		if (media?.length > 0) {
			const mediaItems = media.map((item, index) => ({
				id: `${item.listingStoreAddress}-${item.listingId}-${index}`,
				type: item.type === "image" ? ("photo" as const) : ("video" as const),
				url: convertIPFSUriToDisplayUrl(item.url),
			}));
			setMediaItems(mediaItems);
		} else if (listing?.image) {
			setMediaItems([
				{
					id: `${listing.storeAddress}-${listing.id}-fallback`,
					type: "photo" as const,
					url: convertIPFSUriToDisplayUrl(listing.image),
				},
			]);
		}
	}, [media, listing]);

	// Handle transaction confirmation
	useEffect(() => {
		if (transactionId && !isConfirming) {
			if (isConfirmed) {
				console.log("Transaction confirmed!");
				// Navigate back to listing details on success
				router.push(`/listings/${address}/${id}`);
			} else if (isTransactionError) {
				console.error("Transaction failed:", transactionReceiptError);
				setTransactionError(
					"Transaction failed. Please try again or check your wallet.",
				);
			}
		}
	}, [
		isConfirmed,
		isConfirming,
		isTransactionError,
		transactionReceiptError,
		transactionId,
		router,
		address,
		id,
	]);

	const handleBack = () => {
		router.back();
	};

	const handleLocationClick = () => {
		setIsLoadingLocation(true);

		if (navigator.geolocation) {
			navigator.geolocation.getCurrentPosition(
				(position) => {
					const { latitude, longitude } = position.coords;
					// Generate geohash with precision 7 (roughly 152m accuracy)
					const hash = geohash.encode(latitude, longitude, 7);
					setGeohashValue(hash);
					setValue("location", hash);
					setIsLoadingLocation(false);
				},
				(error) => {
					console.error("Error getting location:", error);
					setIsLoadingLocation(false);
					alert("Could not get your location. Please enter it manually.");
				},
				{ enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 },
			);
		} else {
			alert("Geolocation is not supported by this browser.");
			setIsLoadingLocation(false);
		}
	};

	const onSubmit = async (data: FormData) => {
		if (!isOwner) {
			setTransactionError("You don't have permission to edit this listing");
			return;
		}

		// Clear previous errors and transaction ID
		setTransactionError("");
		setTransactionId("");

		try {
			// Convert currency string to Tokens enum and get proper decimals
			const currencyToken = data.currency === "USDC" ? Tokens.USDC : Tokens.WLD;
			const priceWithDecimals = tokenToDecimals(
				parseFloat(data.price),
				currencyToken,
			);

			// Map currency to contract address
			const currencyAddress =
				data.currency === "USDC"
					? "0x66145f38cbac35ca6f1dfb4914df98f1614aea88"
					: zeroAddress;

			// Get existing media URLs (keep them as-is, we're not editing media)
			const photoUrls = media
				.filter((item) => item.type === "image")
				.map((item) => item.url);
			const videoUrls = media
				.filter((item) => item.type === "video")
				.map((item) => item.url);

			// If no media in database, use the listing image if available
			const images =
				photoUrls.length > 0
					? photoUrls
					: listing?.image
						? [listing.image]
						: [];

			const updatedListing = {
				price: BigInt(priceWithDecimals),
				currency: currencyAddress as Hex,
				status: listing?.status === "active" ? 0 : 1, // Preserve existing status
				name: data.title,
				description: data.description,
				location: geohashValue || data.location,
				images,
				videos: videoUrls,
			};

			console.log("Updating listing with:", updatedListing);

			// Call the update function on the store contract
			const updateListingCall = encodeFunctionData({
				abi: storeAbi,
				functionName: "update",
				args: [BigInt(id), updatedListing],
			});

			const { finalPayload } = await MiniKit.commandsAsync.sendTransaction({
				transaction: [
					{
						address: multicallerWithSenderAddress,
						abi: multicallerWithSenderAbi,
						functionName: "aggregateWithSender",
						args: [[address as Hex], [updateListingCall], [0]],
					},
				],
			});

			if (finalPayload.status === "success") {
				console.log(
					"Transaction submitted, waiting for confirmation:",
					finalPayload.transaction_id,
				);
				setTransactionId(finalPayload.transaction_id);
			} else {
				console.error("Transaction submission failed:", finalPayload);
				setTransactionError("Failed to submit transaction. Please try again.");
			}
		} catch (error) {
			console.error("Error updating listing:", error);
			setTransactionError(
				"An error occurred while updating the listing. Please try again.",
			);
		}
	};

	// Check if user is the owner
	if (!listingQuery.isLoading && !storeQuery.isLoading && !isOwner) {
		return (
			<Page>
				<Page.Header>
					<TopBar
						className="fixed top-0 left-0 right-0"
						startAdornment={
							<Button onClick={handleBack} size="icon" variant="tertiary">
								<NavArrowLeft className="font-medium" />
							</Button>
						}
					/>
				</Page.Header>
				<Page.Main className="p-6">
					<div className="flex flex-col items-center justify-center h-64">
						<Typography variant="body" className="text-gray-500">
							You don't have permission to edit this listing
						</Typography>
					</div>
				</Page.Main>
			</Page>
		);
	}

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
							<Button onClick={handleBack} size="icon" variant="tertiary">
								<NavArrowLeft className="font-medium" />
							</Button>
						}
					/>
				</Page.Header>
				<Page.Main className="p-6">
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
							<Button onClick={handleBack} size="icon" variant="tertiary">
								<NavArrowLeft className="font-medium" />
							</Button>
						}
					/>
				</Page.Header>
				<Page.Main className="p-6">
					<div className="flex flex-col items-center justify-center h-64">
						<Typography variant="body" className="text-gray-500">
							Listing not found
						</Typography>
					</div>
				</Page.Main>
			</Page>
		);
	}

	return (
		<Page>
			<Page.Header>
				<TopBar
					className="fixed top-0 left-0 right-0"
					startAdornment={
						<Button onClick={handleBack} size="icon" variant="tertiary">
							<NavArrowLeft className="font-medium" />
						</Button>
					}
				/>
			</Page.Header>

			<Page.Main className="p-0">
				{/* Media Preview - Read only */}
				{mediaItems?.length > 0 ? (
					<div className="overflow-hidden">
						<MediaSlider mediaItems={mediaItems} showArrows={false} />
					</div>
				) : (
					<div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mx-6 mt-6">
						<MediaImagePlus className="w-12 h-12 text-gray-400 mx-auto mb-2" />
						<Typography variant="body" className="text-sm text-gray-500">
							No media available
						</Typography>
					</div>
				)}

				<div className="p-6">
					{/* Title Input */}
					<div className="mb-4">
						<Typography
							variant="heading"
							level={3}
							className="text-md pb-2 text-gray-700"
						>
							Title
						</Typography>
						<Input
							label="What are you selling?"
							className="text-md"
							error={!!errors.title}
							disabled={isSubmitting || isConfirming}
							{...register("title", {
								required: "Title is required",
								minLength: { value: 1, message: "Title must not be empty" },
							})}
						/>
						{errors.title && (
							<Typography variant="body" className="text-sm text-red-500 mt-1">
								{errors.title.message}
							</Typography>
						)}
					</div>

					{/* Description Input */}
					<div className="mb-4">
						<Typography
							variant="heading"
							level={3}
							className="text-md pb-2 text-gray-700"
						>
							Description
						</Typography>
						<TextArea
							label="Describe your item in detail..."
							error={!!errors.description}
							disabled={isSubmitting || isConfirming}
							{...register("description", {
								required: "Description is required",
								minLength: {
									value: 1,
									message: "Description must not be empty",
								},
							})}
						/>
						{errors.description && (
							<Typography variant="body" className="text-sm text-red-500 mt-1">
								{errors.description.message}
							</Typography>
						)}
					</div>

					{/* Price Input */}
					<div className="mb-4">
						<Typography
							variant="heading"
							level={3}
							className="text-md pb-2 text-gray-700"
						>
							Price
						</Typography>
						<div className="flex gap-2">
							<Input
								label="Enter price"
								type="number"
								className="text-md flex"
								error={!!errors.price}
								disabled={isSubmitting || isConfirming}
								{...register("price", {
									required: "Price is required",
									pattern: {
										value: /^[0-9]+(\.[0-9]{1,2})?$/,
										message: "Price must be a valid number",
									},
									min: { value: 0.01, message: "Price must be greater than 0" },
								})}
							/>
							<div>
								<Controller
									name="currency"
									control={control}
									render={({ field }) => (
										<Select
											value={field.value}
											onChange={field.onChange}
											disabled={isSubmitting || isConfirming}
											options={[
												{ value: "USDC", label: "USDC" },
												{ value: "WLD", label: "WLD" },
											]}
										/>
									)}
								/>
							</div>
						</div>
						{errors.price && (
							<Typography variant="body" className="text-sm text-red-500 mt-1">
								{errors.price.message}
							</Typography>
						)}
					</div>

					{/* Location */}
					<div className="mb-4">
						<Typography
							variant="heading"
							level={3}
							className="text-md pb-2 text-gray-700"
						>
							Location
						</Typography>
						{geohashValue ? (
							<div className="space-y-2">
								<GeohashMap
									geohashValue={geohashValue}
									height="150px"
									className="border border-gray-200"
								/>
								<Button
									variant="tertiary"
									size="sm"
									className="flex items-center gap-2"
									onClick={() => {
										setGeohashValue("");
										setValue("location", "");
									}}
								>
									<MapPin />
									Change Location
								</Button>
							</div>
						) : (
							<Button
								variant="tertiary"
								size="sm"
								className="flex items-center gap-2"
								onClick={handleLocationClick}
								disabled={isLoadingLocation || isSubmitting || isConfirming}
							>
								<MapPin />
								{isLoadingLocation ? "Getting Location..." : "Add Location"}
							</Button>
						)}
					</div>
				</div>
			</Page.Main>

			<Page.Footer className="pt-4">
				<BottomBar>
					<div className="w-full space-y-2">
						{transactionError && (
							<div className="p-3 bg-red-50 border border-red-200 rounded-lg">
								<Typography variant="body" className="text-sm text-red-700">
									{transactionError}
								</Typography>
							</div>
						)}
						<Button
							variant="primary"
							onClick={handleSubmit(onSubmit)}
							disabled={!isValid || isSubmitting || isConfirming}
							fullWidth
						>
							{isConfirming
								? "Confirming Transaction..."
								: isSubmitting
									? "Submitting..."
									: "Update Listing"}
						</Button>
					</div>
				</BottomBar>
			</Page.Footer>
		</Page>
	);
}
