// Utility functions for handling media data persistence
import { PinataSDK } from "pinata";

const pinata = new PinataSDK({
	pinataJwt: "",
	pinataGateway: process.env.NEXT_PUBLIC_PINATA_GATEWAY,
});

export async function blobToBase64(blob: Blob): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = reject;
		reader.readAsDataURL(blob);
	});
}

export async function urlToBase64(url: string): Promise<string> {
	try {
		const response = await fetch(url);
		const blob = await response.blob();
		return await blobToBase64(blob);
	} catch (error) {
		console.error("Failed to convert URL to base64:", error);
		throw error;
	}
}

export interface MediaItem {
	id: string;
	type: "photo" | "video";
	url: string; // IPFS URI or base64 data URL for persistence
	ipfsUrl?: string; // IPFS URI (ipfs://cid)
	cid?: string; // IPFS CID
	thumbnail?: string; // base64 data URL for video thumbnails
}

export async function uploadToIPFS(
	file: File,
): Promise<{ cid: string; ipfsUrl: string }> {
	try {
		// Get presigned URL from our API
		const urlResponse = await fetch("/api/upload-ipfs", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
		});

		if (!urlResponse.ok) {
			throw new Error("Failed to get presigned URL");
		}

		const urlData = await urlResponse.json();

		// Upload file using Pinata SDK approach
		const upload = await pinata.upload.public.file(file).url(urlData.url);

		return {
			cid: upload.cid,
			ipfsUrl: `ipfs://${upload.cid}`,
		};
	} catch (error) {
		console.error("IPFS upload error:", error);
		throw error;
	}
}

export function getIPFSDisplayUrl(cid: string, gateway?: string): string {
	const gatewayUrl =
		gateway ||
		process.env.NEXT_PUBLIC_PINATA_GATEWAY ||
		"https://gateway.pinata.cloud";
	return `${gatewayUrl}/ipfs/${cid}`;
}

export function convertIPFSUriToDisplayUrl(ipfsUri: string): string {
	if (ipfsUri?.startsWith("ipfs://")) {
		const cid = ipfsUri.replace("ipfs://", "");
		return getIPFSDisplayUrl(cid);
	}
	return ipfsUri;
}

export function convertIPFSUrisToDisplayUrls(
	mediaItems: MediaItem[],
): MediaItem[] {
	return mediaItems.map((item: MediaItem) => {
		if (item.url?.startsWith("ipfs://")) {
			const cid = item.url.replace("ipfs://", "");
			return {
				...item,
				url: getIPFSDisplayUrl(cid),
			};
		}
		return item;
	});
}
