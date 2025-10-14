"use client";

import { MediaSlider } from "@/components/MediaSlider";
import { Page } from "@/components/PageLayout";
import { GeohashMap } from "@/components/GeohashMap";
import { convertIPFSUrisToDisplayUrls, MediaItem } from "@/utils/mediaUtils";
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
import {
	ArrowLeft,
	MapPin,
	MediaImagePlus,
	NavArrowLeft,
	SparksSolid,
} from "iconoir-react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import {
	multicallerWithSenderAbi,
	multicallerWithSenderAddress,
	storeAbi,
	storeFactoryAbi,
	storeFactoryAddress,
} from "@openmarket/contracts";
import {
	createPublicClient,
	encodeFunctionData,
	Hex,
	http,
	zeroAddress,
	zeroHash,
} from "viem";
import { worldchain } from "viem/chains";

interface FormData {
	title: string;
	description: string;
	price: string;
	currency: string;
	location: string;
}

export default function CreateListingDetails() {
	const router = useRouter();
	const {
		register,
		handleSubmit,
		control,
		formState: { errors, isValid, isSubmitting },
		setValue,
		trigger,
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
	const [isGenerating, setIsGenerating] = useState(false);
	const [geohashValue, setGeohashValue] = useState<string>("");
	const [isLoadingLocation, setIsLoadingLocation] = useState(false);

	const { data: session, status } = useSession();

	const generateListingWithAI = async (mediaUrls: string[]) => {
		if (mediaUrls?.length === 0) return;

		setIsGenerating(true);
		try {
			const response = await fetch("/api/generate-listing", {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ mediaUrls }),
			});

			if (response.ok) {
				const data = await response.json();
				setValue("title", data.title);
				setValue("description", data.description);
				setValue("price", data.price);

				// Trigger validation for all fields after setting values
				await trigger();
			} else {
				console.error("Failed to generate listing");
			}
		} catch (error) {
			console.error("Error generating listing:", error);
		} finally {
			setIsGenerating(false);
		}
	};

	// In a real app, you'd get this from state management or URL params
	// For now, we'll get it from localStorage or context
	useEffect(() => {
		// Get media items from localStorage or your state management solution
		const savedMedia = localStorage.getItem("listingMedia");
		if (savedMedia) {
			const parsedMedia = JSON.parse(savedMedia);
			// Convert IPFS URIs to display URLs
			const convertedMedia = convertIPFSUrisToDisplayUrls(parsedMedia);
			setMediaItems(convertedMedia);

			// Auto-generate listing details when media is loaded
			if (convertedMedia?.length > 0) {
				const mediaUrls = convertedMedia.map((item: MediaItem) => item.url);
				generateListingWithAI(mediaUrls);
			}
		}
	}, []);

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
					// Fallback to manual input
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
		console.log("you rang?");
		try {
			// Create public client for worldchain
			const publicClient = createPublicClient({
				chain: worldchain,
				transport: http(),
			});

			console.log("here", session?.user);

			// Constant owner address and zero salt for demo
			const OWNER_ADDRESS = session?.user.id as Hex | undefined;
			const ZERO_SALT = zeroHash;

			if (!OWNER_ADDRESS) return;

			// Get store address from factory
			const storeAddress = await publicClient.readContract({
				address: storeFactoryAddress,
				abi: storeFactoryAbi,
				functionName: "getStoreAddress",
				args: [OWNER_ADDRESS, ZERO_SALT],
			});

			// Check if store exists by checking code size
			const code = await publicClient.getCode({ address: storeAddress });
			const storeExists = code && code !== "0x";

			// Get the IPFS URLs from localStorage (these are the original ipfs:// URLs)
			const savedMedia = localStorage.getItem("listingMedia");
			const originalMediaItems = savedMedia ? JSON.parse(savedMedia) : [];

			// Prepare listing data for contract
			const photoUrls = originalMediaItems
				.filter((item: MediaItem) => item.type === "photo")
				.map((item: MediaItem) => item.url);
			const videoUrls = originalMediaItems
				.filter((item: MediaItem) => item.type === "video")
				.map((item: MediaItem) => item.url);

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

			const listing = {
				price: BigInt(priceWithDecimals),
				currency: currencyAddress as Hex,
				status: 0, // Active
				name: data.title,
				description: data.description,
				location: geohashValue || data.location,
				images: photoUrls,
				videos: videoUrls,
			};

			if (storeExists) {
				// Store exists, just create listing
				console.log("Store exists, creating listing directly...");

				// This would require wallet connection and transaction signing
				// For now, just log the action
				const createListingCall = encodeFunctionData({
					abi: storeAbi,
					functionName: "create",
					args: [listing],
				});

				const { commandPayload, finalPayload } =
					await MiniKit.commandsAsync.sendTransaction({
						transaction: [
							{
								address: multicallerWithSenderAddress,
								abi: multicallerWithSenderAbi,
								functionName: "aggregateWithSender",
								args: [[storeAddress], [createListingCall], [0]],
							},
						],
					});

				console.log(commandPayload, finalPayload);
			} else {
				// Store doesn't exist, create multicall
				console.log("Store doesn't exist, preparing multicall...");

				const createStoreCall = encodeFunctionData({
					abi: storeFactoryAbi,
					functionName: "createStore",
					args: [OWNER_ADDRESS, ZERO_SALT],
				});
				const createListingCall = encodeFunctionData({
					abi: storeAbi,
					functionName: "create",
					args: [listing],
				});

				const { commandPayload, finalPayload } =
					await MiniKit.commandsAsync.sendTransaction({
						transaction: [
							{
								address: multicallerWithSenderAddress,
								abi: multicallerWithSenderAbi,
								functionName: "aggregateWithSender",
								args: [
									[storeFactoryAddress, storeAddress],
									[createStoreCall, createListingCall],
									[0, 0],
								],
							},
						],
					});

				console.log(commandPayload, finalPayload);
			}

			// Clear saved media
			localStorage.removeItem("listingMedia");

			// Navigate to success page or back to main
			router.push("/listings");
		} catch (error) {
			console.error("Error creating listing:", error);
			// You might want to show an error message to the user here
		}
	};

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
				{/* Media Preview */}
				{mediaItems?.length > 0 ? (
					<div className="overflow-hidden">
						<MediaSlider mediaItems={mediaItems} showArrows={false} />
					</div>
				) : (
					<div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mx-6 mt-6">
						<MediaImagePlus className="w-12 h-12 text-gray-400 mx-auto mb-2" />
						<Typography variant="body" className="text-sm text-gray-500">
							No media added yet
						</Typography>
					</div>
				)}

				<div className="p-6">
					{/* AI Generation Status */}
					{isGenerating && (
						<div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
							<SparksSolid className="w-4 h-4 text-blue-500 animate-pulse" />
							<Typography variant="body" className="text-sm text-blue-700">
								Generating listing details...
							</Typography>
						</div>
					)}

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
							disabled={isGenerating || isSubmitting}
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
							disabled={isGenerating || isSubmitting}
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
								disabled={isGenerating || isSubmitting}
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
											disabled={isGenerating || isSubmitting}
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
								disabled={isLoadingLocation || isGenerating || isSubmitting}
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
					<Button
						variant="primary"
						onClick={handleSubmit(onSubmit)}
						disabled={!isValid || isGenerating || isSubmitting}
						fullWidth
					>
						{isGenerating
							? "Generating..."
							: isSubmitting
								? "Submitting..."
								: "Create Listing"}
					</Button>
				</BottomBar>
			</Page.Footer>
		</Page>
	);
}
