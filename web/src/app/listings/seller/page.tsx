'use client';

import { Page } from '@/components/PageLayout';
import { Navigation } from '@/components/Navigation';
import { Button, TopBar } from '@worldcoin/mini-apps-ui-kit-react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { useEffect, useState } from 'react';
import { walletAuth } from '@/auth/wallet';

export default function Sell() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  useEffect(() => {
    // Only run authentication check once when component mounts
    if (status === 'loading') return; // Still loading session
    
    if (!session && !isAuthenticating) {
      setIsAuthenticating(true);
      walletAuth().catch((error) => {
        console.error('Authentication failed:', error);
        // Navigate back to buy tab if auth fails
        router.push('/listings');
      }).finally(() => {
        setIsAuthenticating(false);
      });
    }
  }, [session, status, isAuthenticating, router]);

  const handleUploadPhoto = async () => {
    // Check authentication again when user clicks upload
    if (!session) {
      try {
        await walletAuth();
      } catch (error) {
        console.error('Authentication failed:', error);
        return; // Don't proceed if auth fails
      }
    } else {
      // User is authenticated, proceed to media upload
      router.push('/listings/create/media');
    }
  };

  return (
    <Page>
      <Page.Header>
        <TopBar title="Your Listings"></TopBar>
      </Page.Header>
      <Page.Main className="flex flex-col h-screen bg-white">
        {/* Content */}
        <div className="flex-1">
          <div className="space-y-4">

            {/* Photo Upload Card */}
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="text-center mb-4">
                <div className="text-4xl mb-3">📷</div>
                <h3 className="font-semibold text-gray-900 mb-2">Sell with Photo</h3>
                <p className="text-sm text-gray-600 mb-4">
                  Take a photo and get instant pricing
                </p>
              </div>
              <Button
                variant="secondary"
                className="w-full"
                onClick={handleUploadPhoto}
              >
                Upload Photo
              </Button>
            </div>
          </div>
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
