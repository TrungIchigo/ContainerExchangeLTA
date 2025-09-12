"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { formatPriceWithLocale } from "@/utils";
import {
  Star,
  MapPin,
  Clock,
  Truck,
  Ship,
  Plane,
  Container,
  Warehouse,
  ArrowRight,
  Heart,
  Share2,
  Verified,
  TrendingUp,
  Snowflake,
} from "lucide-react";

/**
 * Featured Listings Section Component
 * @description Displays featured logistics service listings with data from Supabase
 * @returns JSX.Element - The featured listings section
 */
export function FeaturedListingsSection() {
  const t = useTranslations();
  const locale = useLocale();
  
  // Mock data - In production, this would come from Supabase
  const featuredListings = [
    {
      id: "660e8400-e29b-41d4-a716-446655440001",
      title: "20ft Dry Container - Premium Condition",
      thumbnailUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop&crop=center",
      depotName: "Cat Lai Depot, HCMC",
      type: "20ft Dry Container",
      size: "20ft",
      condition: "premium",
      pricing: {
        basePrice: 2800,
        currency: "USD",
        unit: t('featuredListings.perContainer'),
        negotiable: true,
      },
      badges: ["featured", "premium"],
      availability: "available",
      lastUpdated: "2024-01-15T10:30:00Z",
      features: ["windWaterTight", "cscCertified", "readyForExport"],
      provider: {
        id: "depot-001",
        name: "Cat Lai Container Depot",
        rating: 4.8,
        reviewCount: 234,
        verified: true,
        responseTime: "2 hours",
      },
      icon: Container,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      id: "660e8400-e29b-41d4-a716-446655440002",
      title: "40ft High Cube Container - Excellent Condition",
      thumbnailUrl: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=400&h=300&fit=crop&crop=center",
      depotName: "Hai Phong Depot, Vietnam",
      type: "40ft High Cube",
      size: "40ft HC",
      condition: "excellent",
      pricing: {
        basePrice: 4200,
        currency: "USD",
        unit: t('featuredListings.perContainer'),
        negotiable: true,
      },
      badges: ["flashDeal", "popular"],
      availability: "limitedStock",
      lastUpdated: "2024-01-15T09:15:00Z",
      features: ["extraHeight", "windWaterTight", "recentSurvey"],
      provider: {
        id: "depot-002",
        name: "Hai Phong Container Hub",
        rating: 4.6,
        reviewCount: 89,
        verified: true,
        responseTime: "4 hours",
      },
      icon: Container,
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      id: "660e8400-e29b-41d4-a716-446655440003",
      title: "20ft Refrigerated Container - Good Condition",
      thumbnailUrl: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&crop=center",
      depotName: "Singapore Port Depot",
      type: "20ft Reefer Container",
      size: "20ft",
      condition: "good",
      pricing: {
        basePrice: 8500,
        currency: "USD",
        unit: t('featuredListings.perContainer'),
        negotiable: false,
      },
      badges: ["reefer", "specialized"],
      availability: "available",
      lastUpdated: "2024-01-15T08:45:00Z",
      features: ["temperatureControl", "gensetIncluded", "ptiTested"],
      provider: {
        id: "depot-003",
        name: "Singapore Container Solutions",
        rating: 4.7,
        reviewCount: 156,
        verified: true,
        responseTime: "3 hours",
      },
      icon: Snowflake,
      gradient: "from-orange-500 to-red-500",
    },
  ];

  const formatPrice = (price: number, currency: 'USD' | 'VND', unit: string) => {
    // Use the new formatPriceWithLocale function for automatic currency conversion
    const formattedPrice = formatPriceWithLocale(price, currency, locale);
    return `${formattedPrice} ${unit}`;
  };

  const getAvailabilityColor = (availability: string) => {
    switch (availability.toLowerCase()) {
      case 'available':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'limitedstock':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'unavailable':
        return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getBadgeTranslation = (badge: string) => {
    return t(`featuredListings.badges.${badge}`);
  };

  const getConditionTranslation = (condition: string) => {
    return t(`featuredListings.conditions.${condition}`);
  };

  const getFeatureTranslation = (feature: string) => {
    return t(`featuredListings.features.${feature}`);
  };

  const getAvailabilityTranslation = (availability: string) => {
    return t(`featuredListings.availability.${availability}`);
  };

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Star className="h-6 w-6 text-yellow-500 fill-current" />
            <Badge variant="secondary" className="text-sm font-medium">
              {t('featuredListings.badge')}
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('featuredListings.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mx-auto">
            {t('featuredListings.subtitle')}
          </p>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredListings.map((listing) => {
            const IconComponent = listing.icon;
            return (
              <Card key={listing.id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white dark:bg-gray-900 border-0 shadow-lg">
                {/* Container Thumbnail */}
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={listing.thumbnailUrl || '/api/placeholder/300/200'} 
                    alt={listing.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Badges */}
                  <div className="absolute top-3 left-3 flex gap-2">
                    {listing.badges?.map((badge, index) => (
                      <Badge 
                        key={index} 
                        className={`text-xs px-2 py-1 ${
                          badge === 'featured' ? 'bg-yellow-500 text-white' :
                          badge === 'flashDeal' ? 'bg-red-500 text-white' :
                          badge === 'premium' ? 'bg-purple-500 text-white' :
                          'bg-blue-500 text-white'
                        }`}
                      >
                        {getBadgeTranslation(badge)}
                      </Badge>
                    ))}
                  </div>
                  {/* Action Buttons */}
                  <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Heart className="h-3 w-3" />
                    </Button>
                    <Button variant="secondary" size="sm" className="h-8 w-8 p-0 bg-white/90 hover:bg-white">
                      <Share2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <CardHeader className="pb-4">
                  {/* Title */}
                  <h3 className="font-semibold text-gray-900 dark:text-white text-lg leading-tight mb-2">
                    {listing.title}
                  </h3>

                  {/* Depot Name */}
                  {listing.depotName && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300 mb-2">
                      <MapPin className="h-4 w-4" />
                      <span>{listing.depotName}</span>
                    </div>
                  )}

                  {/* Container Type & Size */}
                  <div className="flex items-center gap-4 text-sm mb-3">
                    {listing.size && (
                      <div className="flex items-center gap-1">
                        <IconComponent className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-600 dark:text-gray-300">{listing.size}</span>
                      </div>
                    )}
                    {listing.condition && (
                      <Badge variant="outline" className="text-xs">
                        {getConditionTranslation(listing.condition)}
                      </Badge>
                    )}
                  </div>
                </CardHeader>

                <CardContent className="py-4">
                  {/* Provider Info */}
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1">
                        <span className="font-medium text-sm text-gray-900 dark:text-white">
                          {listing.provider.name}
                        </span>
                        {listing.provider.verified && (
                          <Verified className="h-3 w-3 text-blue-500" />
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 ml-auto">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span>{listing.provider.rating}</span>
                      <span>({listing.provider.reviewCount})</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1 mb-4">
                    {listing.features.slice(0, 3).map((feature, index) => (
                      <Badge key={index} variant="outline" className="text-xs px-2 py-0.5">
                        {getFeatureTranslation(feature)}
                      </Badge>
                    ))}
                    {listing.features.length > 3 && (
                      <Badge variant="outline" className="text-xs px-2 py-0.5">
                        +{listing.features.length - 3} more
                      </Badge>
                    )}
                  </div>

                  {/* Pricing & Availability */}
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-primary-600">
                        {formatPrice(listing.pricing.basePrice, listing.pricing.currency as 'USD' | 'VND', listing.pricing.unit)}
                      </div>
                      {listing.pricing.negotiable && (
                        <div className="text-xs text-gray-500">{t('featuredListings.negotiable')}</div>
                      )}
                    </div>
                    <Badge className={`text-xs ${getAvailabilityColor(listing.availability)}`}>
                      {getAvailabilityTranslation(listing.availability)}
                    </Badge>
                  </div>
                </CardContent>

                <CardFooter className="pt-4">
                  <div className="flex gap-2 w-full">
                    <Button variant="outline" size="sm" className="flex-1">
                      {t('featuredListings.contactDepot')}
                    </Button>
                    <Link href={`/${locale}/listings/${listing.id}`} className="flex-1">
                      <Button size="sm" className="w-full group">
                        {t('featuredListings.viewDetails')}
                        <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </CardFooter>
              </Card>
            );
          })}
        </div>

        {/* View All Listings CTA */}
        <div className="text-center">
          <Link href={`/${locale}/marketplace`}>
            <Button size="lg" className="group">
              {t('featuredListings.browseAll')}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}