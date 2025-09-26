import { NextRequest, NextResponse } from 'next/server';
import { PinataSDK } from 'pinata';

const pinata = new PinataSDK({
  pinataJwt: process.env.PINATA_JWT!,
  pinataGateway: process.env.PINATA_GATEWAY,
});

export async function POST(request: NextRequest) {
  try {
    // Generate presigned URL for direct upload to Pinata
    const signedUrl = await pinata.upload.public.createSignedURL({
      expires: 3600, // 1 hour
    });

    return NextResponse.json({
      success: true,
      url: signedUrl,
    });

  } catch (error) {
    console.error('Presigned URL generation error:', error);
    return NextResponse.json(
      { error: 'Failed to generate presigned URL' },
      { status: 500 }
    );
  }
}
