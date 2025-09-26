'use client'

import { Page } from '@/components/PageLayout';
import { Navigation } from '@/components/Navigation';
import { Button, SearchField, TopBar, Typography } from '@worldcoin/mini-apps-ui-kit-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, XmarkCircle } from 'iconoir-react';
import { useState } from 'react';

export default function SearchPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');

  const mockSearchResults = [
    { id: 1, title: "Vintage Camera", price: 150, image: "https://picsum.photos/400/400?random=1" },
    { id: 2, title: "Leather Jacket", price: 80, image: "https://picsum.photos/400/400?random=2" },
    { id: 3, title: "Board Game Set", price: 35, image: "https://picsum.photos/400/400?random=3" },
  ];

  const handleBack = () => {
    router.back();
  };

  return (
    <Page>
      <Page.Header>
        <div className='flex flex-row gap-2 p-6 items-center'>
          <div>
            <Button variant='tertiary' size='icon' onClick={handleBack}>
              <ArrowLeft />
            </Button>
          </div>
          <SearchField
            label='Search marketplace...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </Page.Header>
      <Page.Main className="flex flex-col h-screen bg-white">
        {/* Search Results */}
        <div className="flex-1">
          {searchQuery ? (
            <div>
              <Typography variant="body" className="text-gray-600 mb-4">
                {mockSearchResults.length} results for "{searchQuery}"
              </Typography>
              <div className="grid grid-cols-2 gap-2">
                {mockSearchResults.map((listing) => (
                  <Link key={listing.id} href={`/listings/${listing.id}`} className="block hover:opacity-80 transition-opacity">
                    <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden relative">
                      <img
                        src={listing.image}
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />
                      <div className='absolute left-2 bottom-2 bg-white rounded-full px-2 py-1'>
                        <Typography variant="body" className='text-sm text-gray-900'>${listing.price}</Typography>
                      </div>
                    </div>
                    <div className="p-2">
                      <Typography variant="body" className='font-bold text-sm text-gray-900 line-clamp-1'>{listing.title}</Typography>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-64">
              <Typography variant="body" className="text-gray-500 text-center">
                Start typing to search for items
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
