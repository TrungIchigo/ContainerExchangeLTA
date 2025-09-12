import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { createClient } from '@/lib/supabase/server';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import Link from 'next/link';
import { Search, Filter, MapPin, Calendar, DollarSign, Package, Star, ArrowRight, Heart, Share2 } from 'lucide-react';

interface MarketplacePageProps {
  params: {
    locale: string;
  };
  searchParams: Promise<{
    search?: string;
    type?: string;
    size?: string;
    condition?: string;
    location?: string;
    sort?: string;
  }>;
}

interface ListingFilters {
  search?: string;
  type?: string;
  size?: string;
  condition?: string;
  location?: string;
  sort?: string;
}

/**
 * Fetches container listings from Supabase database
 * @param filters - Search and filter parameters
 * @returns Array of container listings with seller information
 */
async function getListings(filters: ListingFilters) {
  const supabase = await createClient();
  
  let query = supabase
    .from('container_listings')
    .select(`
      *,
      sellers (
        id,
        name,
        company,
        email,
        phone,
        location,
        verified,
        rating,
        total_reviews
      )
    `);

  // Apply filters
  if (filters.search) {
    query = query.or(`title.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
  }
  if (filters.type) {
    query = query.eq('container_type', filters.type);
  }
  if (filters.size) {
    query = query.eq('container_size', filters.size);
  }
  if (filters.condition) {
    query = query.eq('condition', filters.condition);
  }
  if (filters.location) {
    query = query.ilike('location', `%${filters.location}%`);
  }

  // Apply sorting
  switch (filters.sort) {
    case 'price_asc':
      query = query.order('price', { ascending: true });
      break;
    case 'price_desc':
      query = query.order('price', { ascending: false });
      break;
    case 'newest':
      query = query.order('created_at', { ascending: false });
      break;
    default:
      query = query.order('featured', { ascending: false }).order('created_at', { ascending: false });
  }

  const { data: listings, error } = await query.limit(20);

  if (error) {
    console.error('Error fetching listings:', error);
    return [];
  }

  return listings || [];
}

export async function generateMetadata({ params }: { params: { locale: string } }): Promise<Metadata> {
  const t = await getTranslations('marketplace');
  
  return {
    title: t('title'),
    description: t('description'),
  };
}

export default async function MarketplacePage({ params, searchParams: searchParamsPromise }: MarketplacePageProps) {
  const searchParams = await searchParamsPromise;
  const t = await getTranslations('marketplace');
  const tCommon = await getTranslations('common');
  
  const listings = await getListings(searchParams);

  const breadcrumbItems = [
    { label: '', href: `/${params.locale}`, translationKey: 'navigation.home' },
    { label: '', href: '#', translationKey: 'marketplace.breadcrumb.marketplace' },
  ];

  const containerTypes = [
    { value: 'dry', label: t('filters.types.dry') },
    { value: 'reefer', label: t('filters.types.reefer') },
    { value: 'open_top', label: t('filters.types.openTop') },
    { value: 'flat_rack', label: t('filters.types.flatRack') },
    { value: 'tank', label: t('filters.types.tank') },
  ];

  const containerSizes = [
    { value: '20ft', label: '20ft' },
    { value: '40ft', label: '40ft' },
    { value: '40ft_hc', label: '40ft HC' },
    { value: '45ft', label: '45ft' },
  ];

  const conditions = [
    { value: 'new', label: t('filters.conditions.new') },
    { value: 'excellent', label: t('filters.conditions.excellent') },
    { value: 'good', label: t('filters.conditions.good') },
    { value: 'fair', label: t('filters.conditions.fair') },
  ];

  const sortOptions = [
    { value: 'featured', label: t('filters.sort.featured') },
    { value: 'newest', label: t('filters.sort.newest') },
    { value: 'price_asc', label: t('filters.sort.priceAsc') },
    { value: 'price_desc', label: t('filters.sort.priceDesc') },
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
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t('title')}
          </h1>
          <p className="text-gray-600">
            {t('subtitle')}
          </p>
        </div>

        {/* Search and Filters */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5" />
              {t('searchAndFilters')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
              {/* Search Input */}
              <div className="lg:col-span-2">
                <Input
                  placeholder={t('searchPlaceholder')}
                  defaultValue={searchParams.search}
                  className="w-full"
                />
              </div>

              {/* Container Type Filter */}
              <Select defaultValue={searchParams.type}>
                <SelectTrigger>
                  <SelectValue placeholder={t('filters.type')} />
                </SelectTrigger>
                <SelectContent>
                  {containerTypes.map((type) => (
                    <SelectItem key={type.value} value={type.value}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Container Size Filter */}
              <Select defaultValue={searchParams.size}>
                <SelectTrigger>
                  <SelectValue placeholder={t('filters.size')} />
                </SelectTrigger>
                <SelectContent>
                  {containerSizes.map((size) => (
                    <SelectItem key={size.value} value={size.value}>
                      {size.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Condition Filter */}
              <Select defaultValue={searchParams.condition}>
                <SelectTrigger>
                  <SelectValue placeholder={t('filters.condition')} />
                </SelectTrigger>
                <SelectContent>
                  {conditions.map((condition) => (
                    <SelectItem key={condition.value} value={condition.value}>
                      {condition.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Sort Filter */}
              <Select defaultValue={searchParams.sort || 'featured'}>
                <SelectTrigger>
                  <SelectValue placeholder={t('filters.sortBy')} />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2 mt-4">
              <Button className="flex items-center gap-2">
                <Search className="h-4 w-4" />
                {t('search')}
              </Button>
              <Button variant="outline" className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                {t('clearFilters')}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-600">
            {t('resultsCount', { count: listings.length })}
          </div>
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {listings.map((listing: {
            listing_id: string;
            featured: boolean;
            listing_type: string;
            container_type: string;
            container_size: string;
            location: string;
            condition: string;
            price: number;
            sellers?: {
              name: string;
              verified: boolean;
              rating: number;
            };
          }) => (
            <Card key={listing.listing_id} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              {/* Container Image */}
              <div className="relative overflow-hidden rounded-t-lg">
                <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                  <Package className="h-12 w-12 text-gray-400" />
                </div>
                
                {/* Badges */}
                <div className="absolute top-3 left-3 flex gap-2">
                  {listing.featured && (
                    <Badge className="bg-yellow-500 text-white text-xs">
                      {t('badges.featured')}
                    </Badge>
                  )}
                  <Badge variant="secondary" className="text-xs">
                    {listing.listing_type === 'sale' ? t('badges.sale') : t('badges.rent')}
                  </Badge>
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
                <h3 className="font-semibold text-gray-900 text-lg leading-tight mb-2">
                  {listing.container_type} Container - {listing.container_size}
                </h3>

                <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                  <MapPin className="h-4 w-4" />
                  <span>{listing.location}</span>
                </div>

                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-1">
                    <Package className="h-4 w-4 text-gray-500" />
                    <span className="text-gray-600">{listing.container_size}</span>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {listing.condition}
                  </Badge>
                </div>
              </CardHeader>

              <CardContent className="py-4">
                {/* Seller Info */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-gray-900">
                      {listing.sellers?.name || 'Unknown Seller'}
                    </span>
                    {listing.sellers?.verified && (
                      <Badge variant="outline" className="text-xs">
                        {t('verified')}
                      </Badge>
                    )}
                  </div>
                  {listing.sellers?.rating && (
                    <div className="flex items-center gap-1 text-xs text-gray-500 ml-auto">
                      <Star className="h-3 w-3 text-yellow-500 fill-current" />
                      <span>{listing.sellers.rating}</span>
                    </div>
                  )}
                </div>

                {/* Pricing */}
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-lg font-bold text-primary-600">
                      ${listing.price?.toLocaleString() || 'N/A'}
                    </div>
                    <div className="text-xs text-gray-500">
                      {listing.listing_type === 'sale' ? t('perContainer') : t('perMonth')}
                    </div>
                  </div>
                  <Badge className="text-xs bg-green-100 text-green-800">
                    {t('available')}
                  </Badge>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">
                    {t('contact')}
                  </Button>
                  <Link href={`/${params.locale}/listings/${listing.listing_id}`} className="flex-1">
                    <Button size="sm" className="w-full group">
                      {t('viewDetails')}
                      <ArrowRight className="ml-1 h-3 w-3 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        {listings.length === 20 && (
          <div className="text-center mt-12">
            <Button size="lg" variant="outline">
              {t('loadMore')}
            </Button>
          </div>
        )}

        {/* No Results */}
        {listings.length === 0 && (
          <div className="text-center py-12">
            <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              {t('noResults.title')}
            </h3>
            <p className="text-gray-600 mb-4">
              {t('noResults.description')}
            </p>
            <Button>
              {t('noResults.clearFilters')}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}