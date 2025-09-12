import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import { getListingById } from '@/lib/actions/listings';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { ImageGallery } from '@/components/features/listings/ImageGallery';
import { SellerCard } from '@/components/features/listings/SellerCard';
import { SpecificationCard } from '@/components/features/listings/SpecificationCard';
import { DescriptionCard } from '@/components/features/listings/DescriptionCard';
import { ActionPanel } from '@/components/features/listings/ActionPanel';
import { StickyBottomBar } from '@/components/features/listings/StickyBottomBar';
import { MapPin, Calendar, DollarSign, Package, Shield, Star } from 'lucide-react';

interface ListingDetailPageProps {
  params: {
    locale: string;
    id: string;
  };
}

/**
 * Fetches listing data using server action
 * @param id - The listing ID
 * @returns Listing data with seller information
 */
async function getListingData(id: string) {
  try {
    console.log('Fetching listing with ID:', id);
    const listing = await getListingById(id);
    
    console.log('Query result:', listing);
    
    if (!listing) {
      console.error('Listing not found for ID:', id);
      return null;
    }
    
    return listing;
  } catch (error) {
    console.error('Error fetching listing:', error);
    return null;
  }
}

export async function generateMetadata(
  { params }: ListingDetailPageProps
): Promise<Metadata> {
  const resolvedParams = await params;
  const listing = await getListingData(resolvedParams.id);
  
  if (!listing) {
    return {
      title: 'Listing Not Found',
    };
  }

  return {
    title: `${listing.container_type} Container - ${listing.container_size}`,
    description: listing.description || `${listing.container_type} container available for ${listing.listing_type}`,
  };
}

export default async function ListingDetailPage({ params }: ListingDetailPageProps) {
  const resolvedParams = await params;
  const t = await getTranslations('listing');
  const tCommon = await getTranslations('common');
  const tProductDetail = await getTranslations('productDetail');
  
  const listing = await getListingData(resolvedParams.id);
  
  if (!listing) {
    notFound();
  }

  // Mock images for now - in real app, these would come from database
  const images = [
    '/images/containers/container-1.jpg',
    '/images/containers/container-2.jpg',
    '/images/containers/container-3.jpg',
    '/images/containers/container-4.jpg',
  ];

  const breadcrumbItems = [
    { label: '', href: `/${resolvedParams.locale}`, translationKey: 'navigation.home' },
    { label: '', href: `/${resolvedParams.locale}/marketplace`, translationKey: 'navigation.listings' },
    { label: `${listing.container_type} ${listing.container_size}`, href: '#' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Desktop Layout: 2 columns */}
        <div className="hidden lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-8 space-y-6">
            {/* Title */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {listing.container_type} Container - {listing.container_size}
              </h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {listing.location}
                </div>
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {tProductDetail('availableFrom')}: {new Date(listing.available_from).toLocaleDateString()}
                </div>
                <Badge variant={listing.listing_type === 'sale' ? 'default' : 'secondary'}>
                  {tProductDetail(listing.listing_type)}
                </Badge>
              </div>
            </div>

            {/* Image Gallery */}
            <ImageGallery images={images} alt={`${listing.container_type} container`} />

            {/* Seller Card */}
            <SellerCard seller={listing.sellers} />

            {/* Specifications */}
            <SpecificationCard listing={listing} />

            {/* Description */}
            <DescriptionCard listing={listing} />
          </div>

          {/* Right Column - Sticky Action Panel */}
          <div className="lg:col-span-4">
            <div className="sticky top-8">
              <ActionPanel listing={listing} />
            </div>
          </div>
        </div>

        {/* Mobile Layout: Single column */}
        <div className="lg:hidden space-y-6">
          {/* Title */}
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {listing.container_type} Container - {listing.container_size}
            </h1>
            <div className="space-y-2">
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <MapPin className="h-4 w-4" />
                {listing.location}
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-600">
                <Calendar className="h-4 w-4" />
                {tProductDetail('availableFrom')}: {new Date(listing.available_from).toLocaleDateString()}
              </div>
              <Badge variant={listing.listing_type === 'sale' ? 'default' : 'secondary'} className="w-fit">
                {tProductDetail(listing.listing_type)}
              </Badge>
            </div>
          </div>

          {/* Image Gallery */}
          <ImageGallery images={images} alt={`${listing.container_type} container`} />

          {/* Seller Card */}
          <SellerCard seller={listing.sellers} />

          {/* Specifications */}
          <SpecificationCard listing={listing} />

          {/* Description */}
          <DescriptionCard listing={listing} />

          {/* Mobile spacing for sticky bottom bar */}
          <div className="h-20" />
        </div>
      </div>

      {/* Mobile Sticky Bottom Bar */}
      <StickyBottomBar listing={listing} className="lg:hidden" />
    </div>
  );
}