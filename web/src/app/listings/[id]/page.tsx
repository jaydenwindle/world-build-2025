'use client';

import { useState, useEffect } from 'react';
import { NavArrowLeft, NavArrowRight, ChatBubbleEmpty, CheckCircleSolid, UserBadgeCheck, StarSolid, ShareIos, Bookmark } from 'iconoir-react';
import { Button, Chip, Input, Token, TopBar, Typography } from '@worldcoin/mini-apps-ui-kit-react';
import { Page } from '@/components/PageLayout';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import GLightbox from 'glightbox';
import { Shield, Star } from 'iconoir-react/regular';
import { GeohashMap } from '@/components/GeohashMap';


interface ListingDetailsProps {
  params: { id: string };
  searchParams: { [key: string]: string | string[] | undefined };
}

interface ListingData {
  id: string;
  title: string;
  description: string;
  images: string[];
  geohash: string;
}

// Mock data - replace with actual data fetching
const mockListing: ListingData = {
  id: '1',
  title: 'Beautiful Downtown Apartment',
  description: 'This stunning apartment is located in the heart of downtown with amazing city views. It features modern amenities, high-end finishes, and spacious rooms perfect for both relaxation and entertainment. The building offers 24/7 concierge service, a fitness center, and rooftop access. The location provides easy access to restaurants, shopping, and public transportation. This is truly a unique opportunity to live in one of the most sought-after neighborhoods in the city.',
  images: [
    'https://picsum.photos/600/400?random=10',
    'https://picsum.photos/600/400?random=11',
    'https://picsum.photos/600/400?random=12',
    'https://picsum.photos/600/400?random=13',
  ],
  geohash: 'dr5regw'
};

export default function ListingDetails({ params }: ListingDetailsProps) {
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);

  const listing = mockListing; // In real app, fetch based on params.id

  useEffect(() => {
    const lightbox = GLightbox({
      selector: '[data-glightbox]',
    });

    return () => {
      lightbox.destroy();
    };
  }, []);


  const handleChatClick = () => {
    // Handle chat functionality
    console.log('Chat clicked for listing:', params.id);
  };

  const truncateDescription = (text: string, limit: number = 150) => {
    if (text.length <= limit) return text;
    return text.slice(0, limit) + '...';
  };

  return (
    <Page>
      <Page.Header>
        <TopBar
          className='fixed top-0 left-0 right-0'
          startAdornment={
            <Button
              onClick={() => window.history.back()}
              size="icon"
              variant="tertiary"
            >
              <NavArrowLeft className='font-medium' />
            </Button>
          }
        />
      </Page.Header>

      <Page.Main className='p-0'>
        <div className="flex flex-col">
          {/* Image Carousel */}
          <div className=' overflow-hidden'>
            <Splide options={{
              arrows: false
            }}>
              {listing.images.map((image, index) => <SplideSlide key={image}>
                <a href={image} data-glightbox={`type: image`}>
                  <img src={image} alt={`${listing.title} - Image ${index + 1}`} className="w-full h-auto cursor-pointer aspect-square object-cover" />
                </a>
              </SplideSlide>
              )}
            </Splide>
          </div>

          <div className='p-6'>
            <Typography variant='heading' level={1} className='text-xl mb-4'>
              {listing.title}
            </Typography>

            <div className='flex flex-row gap-2 mb-4'>
              <div className='bg-gray-200 rounded-full flex flex-row gap-1 items-center pr-2 border-white border-2'>
                <Token value="USDC" size={24} />
                <Typography variant="body" className='text-sm text-gray-900'>200</Typography>
              </div>
              <Chip label="Verified" variant='success' icon={<UserBadgeCheck />}></Chip>
              <Chip label="Sponsored" variant='warning' icon={<StarSolid />}></Chip>
            </div>


            {/* Description */}
            <div className="mb-6">
              <Typography variant='heading' level={3} className='text-md mb-2 text-gray-700'>
                Description
              </Typography>
              <Typography variant='body' className='text-sm'>
                {isDescriptionExpanded
                  ? listing.description
                  : truncateDescription(listing.description)
                }
              </Typography>

              {listing.description.length > 150 && (
                <button
                  onClick={() => setIsDescriptionExpanded(!isDescriptionExpanded)}
                  className="text-blue-600 font-medium hover:text-blue-800 transition-colors"
                >
                  {isDescriptionExpanded ? 'Show less' : 'Show more'}
                </button>
              )}
            </div>

            {/* Map */}
            <div className="mb-6">
              <Typography variant='heading' level={3} className='text-md mb-2 text-gray-700'>
                Location
              </Typography>
              <GeohashMap
                geohashValue={listing.geohash}
                height="150px"
                className="border border-gray-200"
              />
            </div>

          </div>
        </div>
      </Page.Main>
      <Page.Footer>
        <Input className='my-4' label="Reply" aria-placeholder='hi, is this available?' endAdornment={<Button
          onClick={handleChatClick}
          variant="secondary"
          size="sm"
          className="w-full p-0 border-0 gap-1"
        >
          Send
        </Button>
        }></Input>
        <div className='flex flex-row gap-2 justify-center'>
          <Button fullWidth size='sm' variant="secondary"><Bookmark /> Save</Button>
          <Button fullWidth size='sm' variant="secondary"><ShareIos /> Share</Button>
        </div>
      </Page.Footer>
    </Page>
  );
}
