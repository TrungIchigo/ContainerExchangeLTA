'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  Package, 
  Ruler, 
  Weight, 
  Calendar, 
  MapPin, 
  Truck, 
  Shield, 
  CheckCircle,
  AlertCircle,
  Info
} from 'lucide-react';
import { useTranslations } from 'next-intl';

interface ContainerListing {
  listing_id: string;
  container_type: string;
  container_size: string;
  container_number?: string;
  condition: string;
  location: string;
  price_per_day: number;
  listing_type: 'sale' | 'rent';
  available_from: string;
  available_until?: string;
  description?: string;
  features?: string[];
  certifications?: string[];
}

interface SpecificationCardProps {
  listing: ContainerListing;
  className?: string;
}

/**
 * Container specifications card component with grid layout
 * @param listing - Container listing data
 * @param className - Additional CSS classes
 * @returns JSX element
 */
export function SpecificationCard({ listing, className }: SpecificationCardProps) {
  const t = useTranslations('productDetail.specifications');
  const tCommon = useTranslations('common');

  // Get container dimensions based on size
  const getContainerDimensions = (size: string) => {
    const dimensions: Record<string, { length: string; width: string; height: string; weight: string }> = {
      '20ft': { length: '6.06m', width: '2.44m', height: '2.59m', weight: '2,300kg' },
      '40ft': { length: '12.19m', width: '2.44m', height: '2.59m', weight: '3,750kg' },
      '40ft HC': { length: '12.19m', width: '2.44m', height: '2.90m', weight: '3,940kg' },
      '45ft': { length: '13.72m', width: '2.44m', height: '2.90m', weight: '4,800kg' },
    };
    return dimensions[size] || { length: 'N/A', width: 'N/A', height: 'N/A', weight: 'N/A' };
  };

  // Get condition color and icon
  const getConditionDisplay = (condition: string) => {
    switch (condition.toLowerCase()) {
      case 'new':
        return { color: 'text-green-600', icon: CheckCircle, bgColor: 'bg-green-50' };
      case 'excellent':
        return { color: 'text-green-600', icon: CheckCircle, bgColor: 'bg-green-50' };
      case 'good':
        return { color: 'text-blue-600', icon: Info, bgColor: 'bg-blue-50' };
      case 'fair':
        return { color: 'text-yellow-600', icon: AlertCircle, bgColor: 'bg-yellow-50' };
      case 'poor':
        return { color: 'text-red-600', icon: AlertCircle, bgColor: 'bg-red-50' };
      default:
        return { color: 'text-gray-600', icon: Info, bgColor: 'bg-gray-50' };
    }
  };

  const dimensions = getContainerDimensions(listing.container_size);
  const conditionDisplay = getConditionDisplay(listing.condition);
  const ConditionIcon = conditionDisplay.icon;

  // Mock features and certifications for demo
  const features = listing.features || [
    'Watertight',
    'Wind and weather resistant',
    'Lockable doors',
    'Forklift pockets',
    'Corner castings'
  ];

  const certifications = listing.certifications || [
    'ISO 6346',
    'CSC Safety Approval',
    'IICL Type Approval'
  ];

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Package className="h-5 w-5 text-primary" />
          {t('title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Basic Information */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{t('containerType')}</span>
              <span className="font-medium">{listing.container_type}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{t('containerSize')}</span>
              <span className="font-medium">{listing.container_size}</span>
            </div>
            {listing.container_number && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('containerNumber')}</span>
                <span className="font-mono text-sm">{listing.container_number}</span>
              </div>
            )}
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{t('condition')}</span>
              <div className={`flex items-center gap-1 px-2 py-1 rounded-full ${conditionDisplay.bgColor}`}>
                <ConditionIcon className={`h-3 w-3 ${conditionDisplay.color}`} />
                <span className={`text-sm font-medium ${conditionDisplay.color}`}>
                  {t(listing.condition?.toLowerCase() || 'unknown')}
                </span>
              </div>
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{t('listingType')}</span>
              <Badge variant={listing.listing_type === 'sale' ? 'default' : 'secondary'}>
                {t(listing.listing_type || 'unknown')}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{t('location')}</span>
              <div className="flex items-center gap-1">
                <MapPin className="h-3 w-3 text-gray-400" />
                <span className="text-sm">{listing.location}</span>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">{t('availableFrom')}</span>
              <div className="flex items-center gap-1">
                <Calendar className="h-3 w-3 text-gray-400" />
                <span className="text-sm">
                  {new Date(listing.available_from).toLocaleDateString()}
                </span>
              </div>
            </div>
            {listing.available_until && (
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">{t('availableUntil')}</span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3 text-gray-400" />
                  <span className="text-sm">
                    {new Date(listing.available_until).toLocaleDateString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        <Separator />

        {/* Dimensions */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 mb-3 flex items-center gap-2">
            <Ruler className="h-4 w-4" />
            {t('dimensions')}
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">{dimensions.length}</div>
              <div className="text-xs text-gray-600">{t('length')}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">{dimensions.width}</div>
              <div className="text-xs text-gray-600">{t('width')}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">{dimensions.height}</div>
              <div className="text-xs text-gray-600">{t('height')}</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-semibold text-gray-900">{dimensions.weight}</div>
              <div className="text-xs text-gray-600">{t('weight')}</div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Features */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 mb-3 flex items-center gap-2">
            <CheckCircle className="h-4 w-4" />
            {t('features')}
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 text-sm">
                <CheckCircle className="h-3 w-3 text-green-600 flex-shrink-0" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <Separator />

        {/* Certifications */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 mb-3 flex items-center gap-2">
            <Shield className="h-4 w-4" />
            {t('certifications')}
          </h4>
          <div className="flex flex-wrap gap-2">
            {certifications.map((cert, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                <Shield className="h-3 w-3 mr-1" />
                {cert}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}