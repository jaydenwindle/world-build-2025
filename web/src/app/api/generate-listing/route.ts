import { google } from '@ai-sdk/google';
import { generateObject } from 'ai';
import { z } from 'zod';
import { NextRequest, NextResponse } from 'next/server';

const ListingSchema = z.object({
  title: z.string().describe('A clear, descriptive title for the item'),
  description: z.string().describe('A detailed description of the item including condition, features, and relevant details'),
  price: z.number().describe('Suggested price in USD based on the item\'s apparent condition and type')
});

export async function POST(request: NextRequest) {
  try {
    const { mediaUrls } = await request.json();

    if (!mediaUrls || !Array.isArray(mediaUrls) || mediaUrls.length === 0) {
      return NextResponse.json(
        { error: 'Media URLs are required' },
        { status: 400 }
      );
    }

    // Prepare content array with text prompt and media
    const content = [
      {
        type: 'text' as const,
        text: `Analyze the provided images/videos and generate an optimal classified listing for this item. Consider:
        - What the item is and its apparent condition
        - Key features and selling points
        - Appropriate market price based on condition and type
        - Target audience and compelling description
        
        Provide a title, detailed description, and reasonable price in USD.`
      },
      ...mediaUrls.map((url: string) => ({
        type: 'image' as const,
        image: url
      }))
    ];

    const result = await generateObject({
      model: google('gemini-2.0-flash-exp'),
      schema: ListingSchema,
      messages: [
        {
          role: 'user',
          content
        }
      ],
    });

    return NextResponse.json({
      title: result.object.title,
      description: result.object.description,
      price: result.object.price.toString()
    });

  } catch (error) {
    console.error('Error generating listing:', error);
    return NextResponse.json(
      { error: 'Failed to generate listing' },
      { status: 500 }
    );
  }
}