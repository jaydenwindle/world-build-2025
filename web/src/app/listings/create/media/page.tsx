'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { Page } from '@/components/PageLayout';
import { MediaGrid } from '@/components/MediaGrid';
import { MediaItem, urlToBase64 } from '@/utils/mediaUtils';
import { BottomBar, Button, Drawer, DrawerContent, DrawerHeader, DrawerTitle, DrawerTrigger, TopBar, Typography } from '@worldcoin/mini-apps-ui-kit-react';
import { Camera, Plus, ArrowRight, NavArrowLeft, Play, Trash, MediaImagePlus, PlaySolid, NavArrowRight } from 'iconoir-react';
import { useRouter } from 'next/navigation';

export default function CreateListing() {
  const router = useRouter();
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const startCamera = useCallback(async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: true
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (error) {
      console.error('Error accessing camera:', error);
    }
  }, []);

  const stopCamera = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  }, [stream]);

  const capturePhoto = useCallback(() => {
    console.log('Capture photo called');
    if (videoRef.current && canvasRef.current && !isRecording) {
      const canvas = canvasRef.current;
      const video = videoRef.current;

      console.log('Video dimensions:', video.videoWidth, video.videoHeight);
      console.log('Video ready state:', video.readyState);

      // Ensure video has loaded and is playing
      if (video.videoWidth === 0 || video.videoHeight === 0 || video.readyState < 2) {
        console.log('Video not ready for capture');
        return;
      }

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0);

        // Convert to data URL first for testing
        const dataURL = canvas.toDataURL('image/jpeg', 0.9);
        console.log('Data URL created:', dataURL.substring(0, 50) + '...');

        const newItem: MediaItem = {
          id: `photo_${Date.now()}_${Math.random()}`,
          type: 'photo',
          url: dataURL
        };
        console.log('Adding new item:', newItem);
        setMediaItems(prev => {
          const updated = [...prev, newItem];
          console.log('Updated media items:', updated);
          return updated;
        });
      }
    }
  }, [isRecording]);

  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);

  const startVideoRecording = useCallback(() => {
    console.log('Starting video recording');
    if (stream && !isRecording) {
      const mediaRecorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = async () => {
        console.log('Video recording stopped, creating blob');
        const blob = new Blob(chunks, { type: 'video/webm' });

        try {
          // Convert blob to base64 for persistence
          const base64URL = await urlToBase64(URL.createObjectURL(blob));
          console.log('Video converted to base64');

          // Create thumbnail from current video frame
          let thumbnailURL = null;
          if (videoRef.current && canvasRef.current) {
            const canvas = canvasRef.current;
            const video = videoRef.current;

            try {
              canvas.width = video.videoWidth;
              canvas.height = video.videoHeight;
              const ctx = canvas.getContext('2d');
              if (ctx) {
                ctx.drawImage(video, 0, 0);
                thumbnailURL = canvas.toDataURL('image/jpeg', 0.7);
                console.log('Thumbnail created successfully');
              }
            } catch (error) {
              console.log('Thumbnail creation failed:', error);
            }
          }

          const newItem: MediaItem = {
            id: `video_${Date.now()}_${Math.random()}`,
            type: 'video',
            url: base64URL,
            thumbnail: thumbnailURL
          };

          console.log('Adding video item:', newItem);
          setMediaItems(prev => {
            const updated = [...prev, newItem];
            console.log('Updated media items after video:', updated);
            return updated;
          });
        } catch (error) {
          console.error('Failed to process video:', error);
        }
      };

      mediaRecorder.start();
      mediaRecorderRef.current = mediaRecorder;
      setIsRecording(true);
    }
  }, [stream, isRecording]);

  const stopVideoRecording = useCallback(() => {
    console.log('Stopping video recording');
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  }, [isRecording]);

  const handlePressStart = useCallback((event: React.TouchEvent | React.MouseEvent) => {
    event.preventDefault();
    console.log('Press start');

    // Start timer for long press (video recording)
    const timer = setTimeout(() => {
      console.log('Long press detected - starting video');
      startVideoRecording();
    }, 500); // 500ms hold for video

    setPressTimer(timer);
  }, [startVideoRecording]);

  const handlePressEnd = useCallback((event: React.TouchEvent | React.MouseEvent) => {
    event.preventDefault();
    console.log('Press end');

    // Clear the timer
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }

    // If we're recording, stop it
    if (isRecording) {
      stopVideoRecording();
    } else {
      // If we're not recording, it was a quick tap - take photo
      console.log('Quick tap detected - taking photo');
      capturePhoto();
    }
  }, [pressTimer, isRecording, stopVideoRecording, capturePhoto]);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      for (const file of Array.from(files)) {
        try {
          const base64URL = await urlToBase64(URL.createObjectURL(file));
          const newItem: MediaItem = {
            id: Date.now().toString() + Math.random(),
            type: file.type.startsWith('image/') ? 'photo' : 'video',
            url: base64URL
          };
          setMediaItems(prev => [...prev, newItem]);
        } catch (error) {
          console.error('Failed to process uploaded file:', error);
        }
      }
    }
  };

  const removeMediaItem = (id: string) => {
    setMediaItems(prev => prev.filter(item => item.id !== id));
  };

  const handleNext = () => {
    // Save media items to localStorage for the next page
    localStorage.setItem('listingMedia', JSON.stringify(mediaItems));
    // Navigate to the next step of listing creation
    router.push('/listings/create/details');
  };

  const handleBack = () => {
    router.back();
  };


  // Initialize camera on component mount
  useState(() => {
    startCamera();
    return () => stopCamera();
  });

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
              <NavArrowLeft className='font-medium' />
            </Button>
          }
        />
      </Page.Header>
      <Page.Main className="p-0 relative h-dvh">
        {/* Fullscreen Camera View */}
        <div className="relative w-full h-full bg-black">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />

          {/* Recording indicator */}
          {isRecording && (
            <div className="absolute top-4 left-4 flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <Typography variant="body2" className="text-white font-medium">
                Recording...
              </Typography>
            </div>
          )}
        </div>

        {/* Capture button only */}
        <div className="absolute bottom-8 left-0 right-0 w-full flex justify-center">
          <button
            className="w-20 h-20 rounded-full border-8 border-white flex items-center justify-center active:scale-95 transition-transform select-none shadow-lg"
            onTouchStart={handlePressStart}
            onTouchEnd={handlePressEnd}
            onMouseDown={handlePressStart}
            onMouseUp={handlePressEnd}
            onTouchCancel={handlePressEnd}
            style={{
              WebkitUserSelect: 'none',
              WebkitTouchCallout: 'none',
              WebkitTapHighlightColor: 'transparent'
            }}
          >
            <div className={`w-16 h-16 rounded-full border-4 border-black ${isRecording ? 'bg-red-500' : 'bg-white'} transition-colors`} />
          </button>
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          className="hidden"
          onChange={handleFileUpload}
        />

        {/* Hidden canvas for photo capture */}
        <canvas ref={canvasRef} className="hidden" />
      </Page.Main>
      <Page.Footer>
        <BottomBar direction='horizontal'>
          <div className='pt-4 flex flex-row gap-4 items-center justify-center'>
            <div className='items-center justify-center'>
              {mediaItems.length > 0 ? (
                <Drawer height="fit">
                  <DrawerTrigger asChild>
                    <Button variant='tertiary' className='p-0'>
                      <div className='relative w-full h-full rounded-full overflow-hidden'>
                        {mediaItems[mediaItems.length - 1].type === 'photo' ? (
                          <img
                            src={mediaItems[mediaItems.length - 1].url}
                            alt="Latest capture"
                            className="absolute inset-0 w-full h-full object-cover"
                          />
                        ) : (
                          <>
                            <img
                              src={mediaItems[mediaItems.length - 1].thumbnail || mediaItems[mediaItems.length - 1].url}
                              alt="Latest video"
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <PlaySolid className="w-6 h-6 text-white" />
                            </div>
                          </>
                        )}
                      </div>
                    </Button>
                  </DrawerTrigger>
                  <DrawerContent className="p-6">
                    <DrawerHeader>
                      <DrawerTitle>
                        Media
                      </DrawerTitle>
                    </DrawerHeader>
                    <div className="mt-4">
                      <div className="mb-4">
                        <MediaGrid
                          mediaItems={mediaItems}
                          onRemoveItem={removeMediaItem}
                        />
                      </div>
                      <Button
                        variant="primary"
                        fullWidth
                        onClick={handleUploadClick}
                      >
                        <MediaImagePlus />
                        Add Photo / Video
                      </Button>
                    </div>
                  </DrawerContent>
                </Drawer>

              ) : (
                <Button variant='tertiary' className='p-0' onClick={handleUploadClick}>
                  <MediaImagePlus />
                </Button>

              )}
            </div>
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={mediaItems.length === 0}
              fullWidth
            // className="flex items-center gap-2 px-6 flex-1"
            >
              <span>Next</span>
              <NavArrowRight />
            </Button>
          </div>
        </BottomBar>
      </Page.Footer>
    </Page >
  );
}
