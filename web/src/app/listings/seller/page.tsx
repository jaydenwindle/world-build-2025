"use client";

import { Page } from "@/components/PageLayout";
import { Navigation } from "@/components/Navigation";
import {
	TopBar,
	Button,
	Typography,
	Token,
} from "@worldcoin/mini-apps-ui-kit-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { walletAuth } from "@/auth/wallet";
import { usePonderQuery } from "@ponder/react";
import * as schema from "@openmarket/indexer";
import { convertIPFSUriToDisplayUrl } from "@/utils/mediaUtils";
import { getTokenSymbolFromAddress, formatTokenAmount } from "@/utils/tokenMapping";
import { eq } from "@ponder/client";
import Link from "next/link";
import { Dollar, Plus, ProfileCircle } from "iconoir-react";

export default function Sell() {
	const router = useRouter();
	const { data: session } = useSession();

	// Query for user's listings by joining stores and listings
	const userListings = usePonderQuery({
		queryFn: (db) => {
			const address = session?.user.id ?? "";
			return db
				.select({
					id: schema.listing.id,
					storeAddress: schema.listing.storeAddress,
					name: schema.listing.name,
					description: schema.listing.description,
					image: schema.listing.image,
					price: schema.listing.price,
					status: schema.listing.status,
					currency: schema.listing.currency,
				})
				.from(schema.listing)
				.innerJoin(
					schema.store,
					eq(schema.listing.storeAddress, schema.store.address),
				)
				.where(eq(schema.store.owner, address as `0x${string}`));
		},
		enabled: !!session?.user.id,
	});

	const handleUploadPhoto = async () => {
		// Check authentication when user clicks upload
		if (!session) {
			try {
				await walletAuth("/listings/create/media");
				// If auth succeeds, it will redirect directly to the media upload page
			} catch (error) {
				console.error("Authentication failed:", error);
				return; // Don't proceed if auth fails
			}
		} else {
			// User is authenticated, proceed to media upload
			router.push("/listings/create/media");
		}
	};

	const listings = userListings.data ?? [];

	return (
		<Page>
			<Page.Header>
				<TopBar
					title="Your Listings"
					endAdornment={
						session?.user?.id && (
							<div className="flex flex-row gap-2">
								<Button
									variant="tertiary"
									size="icon"
									onClick={handleUploadPhoto}
								>
									<Plus />
								</Button>
							</div>
						)
					}
				></TopBar>
			</Page.Header>
			<Page.Main className="flex flex-col h-screen bg-white">
				{/* Content */}
				<div className="flex-1 overflow-y-auto">
					<div className="">
						{/* My Listings Section */}
						{session?.user?.id && (
							<div className="">
								{userListings.isLoading && (
									<div className="text-center py-8">
										<Typography variant="body" className="text-gray-500">
											Loading your listings...
										</Typography>
									</div>
								)}

								{listings?.length === 0 && !userListings.isLoading && (
									<div className="text-center py-16 px-6 flex flex-col items-center">
										<div className="text-6xl mb-4">📦</div>
										<Typography
											variant="heading"
											level={3}
											className="text-lg font-semibold text-gray-900 mb-2"
										>
											No listings yet
										</Typography>
										<Typography variant="body" className="text-gray-600 pb-6">
											Start selling by creating your first listing. It only
											takes a few minutes to get started
										</Typography>
										<Button
											variant="primary"
											onClick={handleUploadPhoto}
											className="px-6"
										>
											Create Your First Listing
										</Button>
									</div>
								)}

								{listings?.length > 0 && (
									<div className="grid grid-cols-2 gap-3">
										{listings.map((listing) => (
											<Link
												key={`${listing.storeAddress}-${listing.id}`}
												href={`/listings/${listing.storeAddress}/${listing.id}`}
												className="block hover:opacity-80 transition-opacity"
											>
												{/* Image */}
												<div className="aspect-square bg-gray-100 rounded-xl overflow-hidden relative">
													{listing.image && (
														<img
															src={convertIPFSUriToDisplayUrl(listing.image)}
															alt=""
															className="w-full h-full object-cover"
														/>
													)}
													{listing.price && (
														<div className="absolute left-2 bottom-2 bg-gray-200 rounded-full flex flex-row gap-1 items-center pr-2 border-white border-2">
															<Token value={getTokenSymbolFromAddress(listing.currency)} size={20} />
															<Typography
																variant="body"
																className="text-xs text-gray-900"
															>
																{formatTokenAmount(listing.price, listing.currency)}
															</Typography>
														</div>
													)}
													{listing.status && (
														<div className="absolute right-2 top-2 bg-white rounded-full px-2 py-1">
															<Typography
																variant="body"
																className="text-xs text-gray-700 capitalize"
															>
																{listing.status}
															</Typography>
														</div>
													)}
												</div>

												{/* Content */}
												<div className="p-2">
													<Typography
														variant="body"
														className="font-bold text-sm text-gray-900 line-clamp-1"
													>
														{listing.name}
													</Typography>
												</div>
											</Link>
										))}
									</div>
								)}
							</div>
						)}

						{!session?.user?.id && (
							<div className="text-center py-16 px-6 flex flex-col items-center">
								<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
									<Dollar className="w-8 h-8 text-gray-400" />
								</div>
								<Typography
									variant="heading"
									level={3}
									className="text-lg font-semibold text-gray-900 mb-2"
								>
									Start Selling Today
								</Typography>
								<Typography variant="body" className="text-gray-600 pb-6">
									Sign in to view and manage your listings
								</Typography>
								<Button
									variant="primary"
									onClick={async () => {
										try {
											await walletAuth("/listings/seller");
										} catch (error) {
											console.error("Authentication failed:", error);
										}
									}}
									className="px-6"
								>
									Sign In to Start Selling
								</Button>
							</div>
						)}
					</div>
				</div>
			</Page.Main>
			<Page.Footer>
				<div className="bg-white pt-2">
					<Navigation />
				</div>
			</Page.Footer>
		</Page>
	);
}
