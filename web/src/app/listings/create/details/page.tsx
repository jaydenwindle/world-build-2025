'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm, Controller } from 'react-hook-form';
import { Page } from '@/components/PageLayout';
import { MediaSlider } from '@/components/MediaSlider';
import { MediaItem, convertIPFSUrisToDisplayUrls, uploadToIPFS } from '@/utils/mediaUtils';
import {
  BottomBar,
  Button,
  TopBar,
  Typography,
  Input,
  Select,
  TextArea
} from '@worldcoin/mini-apps-ui-kit-react';
import { ArrowLeft, MapPin, MediaImagePlus, SparkSolid } from 'iconoir-react';

interface FormData {
  title: string;
  description: string;
  price: string;
  currency: string;
}

export default function CreateListingDetails() {
  const router = useRouter();
  const { register, handleSubmit, control, formState: { errors, isValid, isSubmitting }, setValue, trigger } = useForm<FormData>({
    defaultValues: {
      title: '',
      description: '',
      price: '',
      currency: 'USDC'
    },
    mode: 'onChange'
  });

  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);

  const generateListingWithAI = async (mediaUrls: string[]) => {
    if (mediaUrls.length === 0) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-listing', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ mediaUrls }),
      });

      if (response.ok) {
        const data = await response.json();
        setValue('title', data.title);
        setValue('description', data.description);
        setValue('price', data.price);

        // Trigger validation for all fields after setting values
        await trigger();
      } else {
        console.error('Failed to generate listing');
      }
    } catch (error) {
      console.error('Error generating listing:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  // In a real app, you'd get this from state management or URL params
  // For now, we'll get it from localStorage or context
  useEffect(() => {
    // Get media items from localStorage or your state management solution
    const savedMedia = localStorage.getItem('listingMedia');
    if (savedMedia) {
      const parsedMedia = JSON.parse(savedMedia);
      // Convert IPFS URIs to display URLs
      const convertedMedia = convertIPFSUrisToDisplayUrls(parsedMedia);
      setMediaItems(convertedMedia);

      // Auto-generate listing details when media is loaded
      if (convertedMedia.length > 0) {
        const mediaUrls = convertedMedia.map((item: MediaItem) => item.url);
        generateListingWithAI(mediaUrls);
      }
    }
  }, []);

  const handleBack = () => {
    router.back();
  };

  const onSubmit = async (data: FormData) => {
    try {

      // Find first photo and video for NFT metadata
      const firstPhoto = mediaItems.find(item => item.type === 'photo');
      const firstVideo = mediaItems.find(item => item.type === 'video');

      // Get the IPFS URLs from localStorage (these are the original ipfs:// URLs)
      const savedMedia = localStorage.getItem('listingMedia');
      const originalMediaItems = savedMedia ? JSON.parse(savedMedia) : [];

      // Create attributes for each media URL using ipfs:// URLs
      const attachmentAttributes = originalMediaItems.map((item: any, index: number) => ({
        trait_type: `Attachment #${index + 1} (${item.type})`,
        value: item.url // This should be ipfs:// URL from localStorage
      }));

      // Use ipfs:// URLs for main image and animation
      const firstPhotoIpfs = originalMediaItems.find((item: any) => item.type === 'photo');
      const firstVideoIpfs = originalMediaItems.find((item: any) => item.type === 'video');

      // Create NFT metadata in standard format
      const nftMetadata = {
        name: data.title,
        description: data.description,
        image: firstPhotoIpfs?.url || originalMediaItems[0]?.url,
        ...(firstVideoIpfs && { animation_url: firstVideoIpfs.url }),
        external_url: window.location.origin,
        attributes: [
          {
            trait_type: "Price",
            value: data.price
          },
          {
            trait_type: "Currency",
            value: data.currency
          },
          {
            trait_type: "Attachment Count",
            value: mediaItems.length
          },
          {
            trait_type: "Created",
            value: new Date().toISOString(),
            display_type: "date"
          },
          ...attachmentAttributes
        ]
      };

      // Upload metadata to IPFS using helper
      const metadataBlob = new Blob([JSON.stringify(nftMetadata, null, 2)], {
        type: 'application/json'
      });
      const metadataFile = new File([metadataBlob], `${data.title.replace(/[^a-zA-Z0-9]/g, '_')}_metadata.json`, {
        type: 'application/json'
      });

      const { cid, ipfsUrl } = await uploadToIPFS(metadataFile);

      console.log('Listing created with metadata IPFS URL:', ipfsUrl);
      console.log('Metadata CID:', cid);
      console.log('NFT Metadata:', nftMetadata);

      // Clear saved media
      localStorage.removeItem('listingMedia');

      // Navigate to success page or back to main
      router.push('/listings');

    } catch (error) {
      console.error('Error creating listing:', error);
      // You might want to show an error message to the user here
    }
  };

  return (
    <Page>
      <Page.Header>
        <TopBar
          className='fixed top-0 left-0 right-0'
          startAdornment={
            <Button
              onClick={handleBack}
              size="icon"
              variant="tertiary"
            >
              <ArrowLeft />
            </Button>
          }
        />
      </Page.Header>

      <Page.Main className="p-0">
        {/* Media Preview */}
        {mediaItems.length > 0 ? (
          <div className="overflow-hidden">
            <MediaSlider
              mediaItems={mediaItems}
              showArrows={false}
            />
          </div>
        ) : (
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mx-6 mt-6">
            <MediaImagePlus className="w-12 h-12 text-gray-400 mx-auto mb-2" />
            <Typography variant='body' className='text-sm text-gray-500'>
              No media added yet
            </Typography>
          </div>
        )}

        <div className="p-6">
          {/* AI Generation Status */}
          {isGenerating && (
            <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-2">
              <SparkSolid className="w-4 h-4 text-blue-500 animate-spin" />
              <Typography variant='body' className='text-sm text-blue-700'>
                Generating listing details...
              </Typography>
            </div>
          )}

          {/* Title Input */}
          <div className='mb-4'>
            <Typography variant='heading' level={3} className='text-md pb-2 text-gray-700'>
              Title
            </Typography>
            <Input
              label="What are you selling?"
              className='text-md'
              error={!!errors.title}
              disabled={isGenerating || isSubmitting}
              {...register('title', {
                required: 'Title is required',
                minLength: { value: 1, message: 'Title must not be empty' }
              })}
            />
            {errors.title && (
              <Typography variant='body' className='text-sm text-red-500 mt-1'>
                {errors.title.message}
              </Typography>
            )}
          </div>

          {/* Description Input */}
          <div className='mb-4'>
            <Typography variant='heading' level={3} className='text-md pb-2 text-gray-700'>
              Description
            </Typography>
            <TextArea
              label="Describe your item in detail..."
              error={!!errors.description}
              disabled={isGenerating || isSubmitting}
              {...register('description', {
                required: 'Description is required',
                minLength: { value: 1, message: 'Description must not be empty' }
              })}
            />
            {errors.description && (
              <Typography variant='body' className='text-sm text-red-500 mt-1'>
                {errors.description.message}
              </Typography>
            )}
          </div>

          {/* Price Input */}
          <div className='mb-4'>
            <Typography variant='heading' level={3} className='text-md pb-2 text-gray-700'>
              Price
            </Typography>
            <div className="flex gap-2">
              <Input
                label="Enter price"
                type="number"
                className='text-md flex'
                error={!!errors.price}
                disabled={isGenerating || isSubmitting}
                {...register('price', {
                  required: 'Price is required',
                  pattern: {
                    value: /^[0-9]+(\.[0-9]{1,2})?$/,
                    message: 'Price must be a valid number'
                  },
                  min: { value: 0.01, message: 'Price must be greater than 0' }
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
                      options={[{ value: "USDC", label: "USDC" }, { value: "WLD", label: "WLD" }]}
                    />
                  )}
                />
              </div>
            </div>
            {errors.price && (
              <Typography variant='body' className='text-sm text-red-500 mt-1'>
                {errors.price.message}
              </Typography>
            )}
          </div>

          {/* Location Button */}
          <div className='mb-4'>
            <Typography variant='heading' level={3} className='text-md pb-2 text-gray-700'>
              Location
            </Typography>
            <Button
              variant="tertiary"
              size='sm'
              className="flex items-center gap-2"
              onClick={() => console.log('Add location clicked')}
            >
              <MapPin />
              Add Location
            </Button>
          </div>
        </div>
      </Page.Main>

      <Page.Footer className='pt-4'>
        <BottomBar>
          <Button
            variant="primary"
            onClick={handleSubmit(onSubmit)}
            disabled={!isValid || isGenerating || isSubmitting}
            fullWidth
          >
            {isGenerating ? 'Generating...' : isSubmitting ? 'Submitting...' : 'Create Listing'}
          </Button>
        </BottomBar>
      </Page.Footer>
    </Page>
  );
}
