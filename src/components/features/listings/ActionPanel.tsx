'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  DollarSign, 
  Calendar, 
  MessageCircle, 
  Phone, 
  Heart, 
  Share2,
  Calculator,
  Truck,
  Shield
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface ContainerListing {
  listing_id: string;
  container_type: string;
  container_size: string;
  price_per_day: number;
  listing_type: 'sale' | 'rent';
  available_from: string;
  available_until?: string;
  location: string;
}

interface ActionPanelProps {
  listing: ContainerListing;
  className?: string;
}

/**
 * Desktop action panel component with pricing and contact options
 * @param listing - Container listing data
 * @param className - Additional CSS classes
 * @returns JSX element
 */
export function ActionPanel({ listing, className }: ActionPanelProps) {
  const t = useTranslations('productDetail.actions');
  const tCommon = useTranslations('common');
  const [rentalDays, setRentalDays] = useState(30);
  const [isFavorited, setIsFavorited] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Calculate total price based on listing type and rental duration
  const calculateTotalPrice = () => {
    if (listing.listing_type === 'sale') {
      return listing.price_per_day; // For sale, price_per_day represents total price
    }
    return listing.price_per_day * rentalDays;
  };

  // Format currency
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  // Handle contact actions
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

  const handleRequestQuote = () => {
    console.log('Request quote for listing:', listing.listing_id);
    // In real app, this would open a quote request form
  };

  const totalPrice = calculateTotalPrice();
  const isRental = listing.listing_type === 'rent';

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <Badge variant={isRental ? 'secondary' : 'default'} className="text-sm">
            {t(listing.listing_type || 'unknown')}
          </Badge>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleToggleFavorite}
              className={cn(
                "p-2",
                isFavorited && "text-red-500 hover:text-red-600"
              )}
            >
              <Heart className={cn("h-4 w-4", isFavorited && "fill-current")} />
            </Button>
            <Button variant="ghost" size="sm" onClick={handleShare} className="p-2">
              <Share2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Pricing Section */}
        <div className="space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">
              {formatCurrency(isRental ? listing.price_per_day : totalPrice)}
            </div>
            <div className="text-sm text-gray-600">
              {isRental ? t('perDay') : t('totalPrice')}
            </div>
          </div>

          {/* Rental Duration Calculator */}
          {isRental && (
            <div className="space-y-3 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Calculator className="h-4 w-4" />
                {t('calculateTotal')}
              </div>
              <div className="space-y-2">
                <Label htmlFor="rental-days" className="text-xs">
                  {t('rentalDuration')}
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="rental-days"
                    type="number"
                    min="1"
                    max="365"
                    value={rentalDays}
                    onChange={(e) => setRentalDays(parseInt(e.target.value) || 1)}
                    className="text-center"
                  />
                  <span className="text-sm text-gray-600">{t('days')}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                <span className="text-sm font-medium">{t('totalCost')}:</span>
                <span className="text-lg font-bold text-primary">
                  {formatCurrency(totalPrice)}
                </span>
              </div>
            </div>
          )}
        </div>

        <Separator />

        {/* Availability */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-sm">
            <Calendar className="h-4 w-4 text-gray-400" />
            <span className="font-medium">{t('availability')}</span>
          </div>
          <div className="text-sm text-gray-600">
            <div>{t('from')}: {new Date(listing.available_from).toLocaleDateString()}</div>
            {listing.available_until && (
              <div>{t('until')}: {new Date(listing.available_until).toLocaleDateString()}</div>
            )}
          </div>
        </div>

        <Separator />

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button 
            className="w-full" 
            size="lg"
            onClick={handleContactSeller}
          >
            <MessageCircle className="h-4 w-4 mr-2" />
            {t('contactSeller')}
          </Button>
          
          <Button 
            variant="outline" 
            className="w-full" 
            size="lg"
            onClick={handleCallSeller}
          >
            <Phone className="h-4 w-4 mr-2" />
            {t('callNow')}
          </Button>
          
          <Button 
            variant="secondary" 
            className="w-full"
            onClick={handleRequestQuote}
          >
            {t('requestQuote')}
          </Button>
        </div>

        <Separator />

        {/* Additional Services */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-gray-700">
            {t('additionalServices')}
          </h4>
          
          <div className="space-y-2 text-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-gray-400" />
                <span>{t('delivery')}</span>
              </div>
              <span className="text-green-600 font-medium">{t('available')}</span>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-gray-400" />
                <span>{t('insurance')}</span>
              </div>
              <span className="text-green-600 font-medium">{t('optional')}</span>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <div className="flex items-center gap-2 text-green-800 text-sm font-medium mb-1">
            <Shield className="h-4 w-4" />
            {t('secureTransaction')}
          </div>
          <div className="text-xs text-green-700">
            {t('protectedByPlatform')}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}