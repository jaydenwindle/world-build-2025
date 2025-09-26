'use client';

import { Button } from '@worldcoin/mini-apps-ui-kit-react';
import { PlaySolid, Trash } from 'iconoir-react';
import { MediaItem } from '@/utils/mediaUtils';

interface MediaGridProps {
  mediaItems: MediaItem[];
  onRemoveItem?: (id: string) => void;
  showRemoveButton?: boolean;
}

export function MediaGrid({ mediaItems, onRemoveItem, showRemoveButton = true }: MediaGridProps) {
  return (
    <div className='flex flex-row items-center overflow-x-auto gap-2'>
      {mediaItems.map((item) => (
        <div key={item.id} className="relative">
          <div className="w-48 h-48 rounded-lg bg-gray-800 overflow-hidden relative">
            {item.type === 'photo' ? (
              <img
                src={item.url}
                alt="Captured"
                className="w-full h-full object-cover"
              />
            ) : (
              <>
                <img
                  src={item.thumbnail || item.url}
                  alt="Video thumbnail"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 left-2 flex items-center justify-center">
                  <PlaySolid className="w-8 h-8 text-white" />
                </div>
              </>
            )}
          </div>

          {/* Trash button */}
          {showRemoveButton && onRemoveItem && (
            <Button
              onClick={(e) => {
                e.stopPropagation();
                onRemoveItem(item.id);
              }}
              className="absolute top-2 right-2"
              variant='tertiary'
              size="icon"
            >
              <Trash />
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
