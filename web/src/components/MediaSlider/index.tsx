'use client';

import { SyntheticEvent, useEffect, useState } from 'react';
import { Splide, SplideSlide } from 'react-splide-ts';
import GLightbox from 'glightbox';
import { PlaySolid } from 'iconoir-react';
import { MediaItem } from '@/utils/mediaUtils';

interface MediaSliderProps {
  mediaItems: MediaItem[];
  className?: string;
  showArrows?: boolean;
}

export function MediaSlider({ mediaItems, className = '', showArrows = false }: MediaSliderProps) {
  const [failedVideos, setFailedVideos] = useState<Set<string>>(new Set());

  useEffect(() => {
    const lightbox = GLightbox({
      selector: '[data-glightbox]',
    });

    return () => {
      lightbox.destroy();
    };
  }, [mediaItems]);

  const handleVideoError = (itemId: string, error: SyntheticEvent) => {
    console.error('Video error for item', itemId, ':', error);
    setFailedVideos(prev => new Set(prev).add(itemId));
  };

  const handleVideoLoad = (itemId: string) => {
    console.log('Video loaded successfully for item:', itemId);
  };

  if (mediaItems.length === 0) {
    return null;
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <Splide options={{
        arrows: showArrows
      }}>
        {mediaItems.map((item, index) => (
          <SplideSlide key={item.id}>
            {item.type === 'photo' ? (
              <a href={item.url} data-glightbox="type: image">
                <img
                  src={item.url}
                  alt={`Media ${index + 1}`}
                  className="w-full h-auto cursor-pointer aspect-square object-cover"
                />
              </a>
            ) : (
              <a href={item.url} data-glightbox="type: video">
                <div className="relative w-full aspect-square bg-gray-900 cursor-pointer">
                  {!failedVideos.has(item.id) ? (
                    <video
                      src={item.url}
                      autoPlay
                      loop
                      playsInline
                      muted
                      preload="metadata"
                      className="w-full h-full object-cover"
                      poster={item.thumbnail || undefined}
                      onError={(e) => handleVideoError(item.id, e)}
                      onLoadedData={() => handleVideoLoad(item.id)}
                      onLoadStart={() => console.log('Video load started for:', item.id)}
                      onCanPlay={() => console.log('Video can play for:', item.id)}
                    >
                      Your browser does not support the video tag.
                    </video>
                  ) : (
                    // Fallback when video fails
                    <div className="w-full h-full bg-gray-800 flex items-center justify-center relative">
                      {item.thumbnail ? (
                        <>
                          <img
                            src={item.thumbnail}
                            alt={`Video ${index + 1} thumbnail`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-black bg-opacity-50 rounded-full p-4">
                              <PlaySolid className="w-8 h-8 text-white" />
                            </div>
                          </div>
                        </>
                      ) : (
                        <div className="text-gray-400 text-center">
                          <PlaySolid className="w-12 h-12 mx-auto mb-2" />
                          <p className="text-sm">Video unavailable</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </a>
            )}
          </SplideSlide>
        ))}
      </Splide>
    </div>
  );
}
