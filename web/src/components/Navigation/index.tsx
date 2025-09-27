'use client';

import { TabItem, Tabs } from '@worldcoin/mini-apps-ui-kit-react';
import { ShoppingBag, DollarCircle } from 'iconoir-react';
import { useRouter, usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { walletAuth } from '@/auth/wallet';

/**
 * This component uses the UI Kit to navigate between pages
 * Bottom navigation is the most common navigation pattern in Mini Apps
 * We require mobile first design patterns for mini apps
 * Read More: https://docs.world.org/mini-apps/design/app-guidelines#mobile-first
 */

export const Navigation = () => {
  const router = useRouter();
  const pathname = usePathname();
  const [value, setValue] = useState('browse');
  const { data: session } = useSession();

  useEffect(() => {
    if (pathname === '/listings' || pathname.includes('/browse')) {
      setValue('buy');
    } else if (pathname.includes('/listings/seller')) {
      setValue('sell');
    } else if (pathname.includes('/profile')) {
      setValue('profile');
    }
  }, [pathname]);

  const handleTabChange = (newValue: string) => {
    if (newValue === 'buy') {
      router.push('/listings');
    } else if (newValue === 'sell') {
      router.push('/listings/seller');
    } else {
      router.push(`/${newValue}`);
    }
    setValue(newValue);
  };

  return (
    <Tabs value={value} onValueChange={handleTabChange}>
      <TabItem value="buy" icon={<ShoppingBag />} label="Buy" />
      <TabItem value="sell" icon={<DollarCircle />} label="Sell" />
    </Tabs>
  );
};
