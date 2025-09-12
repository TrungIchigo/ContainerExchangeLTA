'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Star, Shield, MapPin, Phone, Mail, MessageCircle } from 'lucide-react';
import { useTranslations } from 'next-intl';

interface Seller {
  id: string;
  company: string;
  email: string;
  phone?: string;
  location?: string;
  verified: boolean;
  rating?: number;
  total_reviews?: number;
}

interface SellerCardProps {
  seller: Seller;
  className?: string;
}

/**
 * Seller information card component with avatar, rating, and contact options
 * @param seller - Seller data object
 * @param className - Additional CSS classes
 * @returns JSX element
 */
export function SellerCard({ seller, className }: SellerCardProps) {
  const t = useTranslations('productDetail.seller');
  const tCommon = useTranslations('common');

  // Generate initials from seller company name
  const getInitials = (name: string) => {
    if (!name) return 'N/A';
    return (name || '')
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Format rating display
  const formatRating = (rating?: number | string | null) => {
    if (!rating || typeof rating !== 'number') return '0.0';
    return rating.toFixed(1);
  };

  // Generate star rating display
  const renderStars = (rating?: number) => {
    const stars = [];
    const ratingValue = rating || 0;
    
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={`h-4 w-4 ${
            i <= ratingValue
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-gray-300'
          }`}
        />
      );
    }
    
    return stars;
  };

  const handleContactSeller = () => {
    // In a real app, this would open a contact modal or redirect to messaging
    console.log('Contact seller:', seller.id);
  };

  const handleCallSeller = () => {
    if (seller.phone) {
      window.open(`tel:${seller.phone}`, '_self');
    }
  };

  const handleEmailSeller = () => {
    window.open(`mailto:${seller.email}`, '_self');
  };

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          {t('title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Seller Profile */}
        <div className="flex items-start gap-4">
          <Avatar className="h-16 w-16">
            <AvatarImage 
              src={`https://api.dicebear.com/7.x/initials/svg?seed=${seller.company}`} 
              alt={seller.company} 
            />
            <AvatarFallback className="text-lg font-semibold">
              {getInitials(seller.company)}
            </AvatarFallback>
          </Avatar>
          
          <div className="flex-1 space-y-2">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-lg">{seller.company}</h3>
                {seller.verified && (
                  <Badge variant="secondary" className="text-xs">
                    <Shield className="h-3 w-3 mr-1" />
                    {t('verified')}
                  </Badge>
                )}
              </div>
              {seller.company && (
                <p className="text-sm text-gray-600">{seller.company}</p>
              )}
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                {renderStars(seller.rating)}
              </div>
              <span className="text-sm font-medium">
                {formatRating(seller.rating)}
              </span>
              {seller.total_reviews && seller.total_reviews > 0 && (
                <span className="text-sm text-gray-500">
                  ({seller.total_reviews} {t('reviews')})
                </span>
              )}
            </div>
            
            {/* Location */}
            {seller.location && (
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                {seller.location}
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Contact Options */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-gray-700">
            {t('contactOptions')}
          </h4>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {/* Message Button */}
            <Button 
              variant="default" 
              size="sm" 
              className="flex items-center gap-2"
              onClick={handleContactSeller}
            >
              <MessageCircle className="h-4 w-4" />
              {t('message')}
            </Button>
            
            {/* Call Button */}
            {seller.phone && (
              <Button 
                variant="outline" 
                size="sm" 
                className="flex items-center gap-2"
                onClick={handleCallSeller}
              >
                <Phone className="h-4 w-4" />
                {t('call')}
              </Button>
            )}
            
            {/* Email Button */}
            <Button 
              variant="outline" 
              size="sm" 
              className="flex items-center gap-2"
              onClick={handleEmailSeller}
            >
              <Mail className="h-4 w-4" />
              {t('email')}
            </Button>
          </div>
          
          {/* Contact Info Display */}
          <div className="space-y-1 text-sm text-gray-600">
            {seller.phone && (
              <div className="flex items-center gap-2">
                <Phone className="h-3 w-3" />
                <span>{seller.phone}</span>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Mail className="h-3 w-3" />
              <span>{seller.email}</span>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-600">{t('memberSince')}</span>
            <span className="font-medium">2022</span>
          </div>
          <div className="flex items-center justify-between text-sm mt-1">
            <span className="text-gray-600">{t('responseTime')}</span>
            <span className="font-medium">{t('within24Hours')}</span>
          </div>
          {seller.verified && (
            <div className="flex items-center justify-between text-sm mt-1">
              <span className="text-gray-600">{t('verification')}</span>
              <Badge variant="secondary" className="text-xs">
                <Shield className="h-3 w-3 mr-1" />
                {t('verified')}
              </Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}