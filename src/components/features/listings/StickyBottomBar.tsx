'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  MessageCircle, 
  Phone, 
  Heart, 
  Share2,
  DollarSign
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface ContainerListing {
  listing_id: string;
  container_type: string;
  container_size: string;
  price_per_day: number;
  listing_type: 'sale' | 'rent';
  location: string;
}

interface StickyBottomBarProps {
  listing: ContainerListing;
  className?: string;
}

/**
 * Mobile sticky bottom action bar with contact buttons and pricing
 * @param listing - Container listing data
 * @param className - Additional CSS classes
 * @returns JSX element
 */
export function StickyBottomBar({ listing, className }: StickyBottomBarProps) {
  const t = useTranslations('common.productDetail.actions');
  const [isFavorited, setIsFavorited] = useState(false);

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Handle actions
  const handleContactSeller = () => {
    console.log('Contact seller for listing:', listing.listing_id);
    // In real app, this would open a contact modal or redirect
  };

  const handleCallSeller = () => {
    console.log('Call seller for listing:', listing.listing_id);
    // In real app, this would initiate a call
  };

  const handleToggleFavorite = () => {
    setIsFavorited(!isFavorited);
    // In real app, this would save to user's favorites
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${listing.container_type} Container - ${listing.container_size}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const isRental = listing.listing_type === 'rent';

  return (
    <div className={cn(
      "fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg",
      className
    )}>
      {/* Safe area for devices with home indicator */}
      <div className="pb-safe">
        {/* Price and Type Bar */}
        <div className="px-4 py-2 bg-gray-50 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-gray-600" />
              <span className="text-lg font-bold text-gray-900">
                {formatCurrency(listing.price_per_day)}
              </span>
              <span className="text-sm text-gray-600">
                {isRental ? t('perDay') : t('totalPrice')}
              </span>
            </div>
            <Badge variant={isRental ? 'secondary' : 'default'} className="text-xs">
              {t(listing.listing_type || 'unknown')}
            </Badge>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 py-3">
          <div className="flex items-center gap-3">
            {/* Secondary Actions */}
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggleFavorite}
                className={cn(
                  "p-2 h-10 w-10",
                  isFavorited && "text-red-500 hover:text-red-600"
                )}
              >
                <Heart className={cn("h-5 w-5", isFavorited && "fill-current")} />
              </Button>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleShare}
                className="p-2 h-10 w-10"
              >
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Primary Actions */}
            <div className="flex-1 flex items-center gap-2">
              <Button
                variant="outline"
                size="lg"
                onClick={handleCallSeller}
                className="flex-1 h-12"
              >
                <Phone className="h-4 w-4 mr-2" />
                {t('call')}
              </Button>
              
              <Button
                size="lg"
                onClick={handleContactSeller}
                className="flex-1 h-12"
              >
                <MessageCircle className="h-4 w-4 mr-2" />
                {t('message')}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}