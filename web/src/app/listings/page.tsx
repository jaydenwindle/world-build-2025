"use client";

import { Page } from "@/components/PageLayout";
import { Navigation } from "@/components/Navigation";
import {
	Button,
	Token,
	TopBar,
	Typography,
} from "@worldcoin/mini-apps-ui-kit-react";
import Link from "next/link";
import { Search, FilterList } from "iconoir-react";
import { usePonderQuery } from "@ponder/react";
import { useSession } from "next-auth/react";
import * as schema from "@openmarket/indexer";
import {
	convertIPFSUriToDisplayUrl,
	getIPFSDisplayUrl,
} from "@/utils/mediaUtils";
import { getTokenSymbolFromAddress, formatTokenAmount } from "@/utils/tokenMapping";

export default function Home() {
	const mockListings = [
		{
			id: 1,
			title: "Vintage Camera",
			price: 150,
			image: "https://picsum.photos/400/400?random=1",
		},
		{
			id: 2,
			title: "Leather Jacket",
			price: 80,
			image: "https://picsum.photos/400/400?random=2",
		},
		{
			id: 3,
			title: "Board Game Set",
			price: 35,
			image: "https://picsum.photos/400/400?random=3",
		},
		{
			id: 4,
			title: "Coffee Maker",
			price: 120,
			image: "https://picsum.photos/400/400?random=4",
		},
		{
			id: 5,
			title: "Running Shoes",
			price: 90,
			image: "https://picsum.photos/400/400?random=5",
		},
		{
			id: 6,
			title: "Really really really long title",
			price: 25,
			image: "https://picsum.photos/400/400?random=6",
		},
	];

	const { data: session, status } = useSession();

	const listings = usePonderQuery({
		queryFn: (db) => db.select().from(schema.listing).orderBy(),
	});

	console.log(listings);

	return (
		<Page>
			<Page.Header>
				<TopBar
					title="Listings"
					endAdornment={
						<div className="flex flex-row gap-2">
							<Button variant="tertiary" size="icon">
								<FilterList />{" "}
							</Button>
							<Link href="/listings/search">
								<Button variant="tertiary" size="icon">
									<Search />
								</Button>
							</Link>
						</div>
					}
				></TopBar>
			</Page.Header>
			<Page.Main className="flex flex-col h-screen bg-white">
				{/* Search Bar */}
				{/* <div className="pb-4"> */}
				{/*   <SearchField placeholder="Search marketplace..." /> */}
				{/* </div> */}

				{/* Listings Grid */}
				<div className="flex-1">
					{listings.isLoading ? (
						<div className="flex flex-col items-center justify-center h-full py-12">
							<Typography variant="body" className="text-gray-500">
								Loading listings...
							</Typography>
						</div>
					) : listings.data && listings.data?.length > 0 ? (
						<div className="grid grid-cols-2 gap-2">
							{listings.data.map((listing) => (
								<Link
									key={listing.id}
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
												<Token value={getTokenSymbolFromAddress(listing.currency)} size={24} />
												<Typography
													variant="body"
													className="text-sm text-gray-900"
												>
													{formatTokenAmount(listing.price, listing.currency)}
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
					) : (
						<div className="flex flex-col items-center justify-center h-full py-12">
							<div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
								<Search className="w-8 h-8 text-gray-400" />
							</div>
							<Typography
								variant="heading"
								level={4}
								className="text-gray-900 mb-2"
							>
								No listings yet
							</Typography>
							<Typography
								variant="body"
								className="text-gray-500 text-center px-8"
							>
								Be the first to create a listing on the marketplace
							</Typography>
						</div>
					)}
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
