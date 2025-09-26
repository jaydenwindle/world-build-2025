// Utility functions for handling media data persistence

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
    console.error('Failed to convert URL to base64:', error);
    throw error;
  }
}

export interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  url: string; // base64 data URL for persistence
  thumbnail?: string; // base64 data URL for video thumbnails
}