'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Page } from '@/components/PageLayout';
import { MediaSlider } from '@/components/MediaSlider';
import { MediaItem, convertIPFSUrisToDisplayUrls } from '@/utils/mediaUtils';
import {
  BottomBar,
  Button,
  TopBar,
  Typography,
  Input,
  Select,
  TextArea
} from '@worldcoin/mini-apps-ui-kit-react';
import { ArrowLeft, MapPin, MediaImagePlus } from 'iconoir-react';

export default function CreateListingDetails() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [currency, setCurrency] = useState('USDC');
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);

  // In a real app, you'd get this from state management or URL params
  // For now, we'll get it from localStorage or context
  useEffect(() => {
    // Get media items from localStorage or your state management solution
    const savedMedia = localStorage.getItem('listingMedia');
    if (savedMedia) {
      const parsedMedia = JSON.parse(savedMedia);
      // Convert IPFS URIs to display URLs
      setMediaItems(convertIPFSUrisToDisplayUrls(parsedMedia));
    }
  }, []);

  const handleBack = () => {
    router.back();
  };

  const handleCreateListing = () => {
    // Handle listing creation
    const listingData = {
      title,
      description,
      price,
      currency,
      media: mediaItems
    };

    console.log('Creating listing with data:', listingData);

    // Clear saved media
    localStorage.removeItem('listingMedia');

    // Navigate to success page or back to main
    router.push('/listings');
  };

  const removeMediaItem = (id: string) => {
    const updatedMedia = mediaItems.filter(item => item.id !== id);
    setMediaItems(updatedMedia);
    localStorage.setItem('listingMedia', JSON.stringify(updatedMedia));
  };

  const isFormValid = title.trim().length > 0 && description.trim().length > 0 && price.trim().length > 0;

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
          {/* Title Input */}
          <div className='mb-4'>
            <Typography variant='heading' level={3} className='text-md pb-2 text-gray-700'>
              Title
            </Typography>
            <Input
              label="What are you selling?"
              value={title}
              className='text-md'
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Description Input */}
          <div className='mb-4'>
            <Typography variant='heading' level={3} className='text-md pb-2 text-gray-700'>
              Description
            </Typography>
            <TextArea
              label="Describe your item in detail..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          {/* Price Input */}
          <div className='mb-4'>
            <Typography variant='heading' level={3} className='text-md pb-2 text-gray-700'>
              Price
            </Typography>
            <div className="flex gap-2">
              <Input
                label="Enter price"
                value={price}
                type="number"
                className='text-md flex'
                onChange={(e) => setPrice(e.target.value)}
              />
              <div>
                <Select
                  value={currency}
                  onChange={(e) => setCurrency(e)}
                  options={[{ value: "USDC", label: "USDC" }, { value: "WLD", label: "WLD" }]}
                >
                </Select>
              </div>
            </div>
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
            onClick={handleCreateListing}
            disabled={!isFormValid}
            fullWidth
          >
            Create Listing
          </Button>
        </BottomBar>
      </Page.Footer>
    </Page>
  );
}
