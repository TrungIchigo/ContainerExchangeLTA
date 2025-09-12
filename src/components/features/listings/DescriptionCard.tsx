'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { cn } from '@/lib/utils';

interface DescriptionCardProps {
  listing?: {
    description?: string;
  };
  className?: string;
}

/**
 * Description card component with rich text support and expandable content
 * @param listing - Container listing data with description
 * @param className - Additional CSS classes
 * @returns JSX element
 */
export function DescriptionCard({ listing, className }: DescriptionCardProps) {
  const t = useTranslations('productDetail.description');
  const [isExpanded, setIsExpanded] = useState(false);

  // Format description text with basic rich text support
  const formatDescription = (text: string | null | undefined) => {
    if (!text || typeof text !== 'string') return null;

    // Split by paragraphs
    const paragraphs = text.split('\n\n').filter(p => p.trim());
    
    return paragraphs.map((paragraph, index) => {
      // Handle bullet points
      if (paragraph.includes('•') || paragraph.includes('-')) {
        const items = paragraph.split(/[•-]/).filter(item => item.trim());
        if (items.length > 1) {
          return (
            <ul key={index} className="list-disc list-inside space-y-1 ml-4">
              {items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-gray-700">
                  {item.trim()}
                </li>
              ))}
            </ul>
          );
        }
      }

      // Handle numbered lists
      if (/^\d+\./.test(paragraph.trim())) {
        const items = paragraph.split(/\d+\./).filter(item => item.trim());
        if (items.length > 0) {
          return (
            <ol key={index} className="list-decimal list-inside space-y-1 ml-4">
              {items.map((item, itemIndex) => (
                <li key={itemIndex} className="text-gray-700">
                  {item.trim()}
                </li>
              ))}
            </ol>
          );
        }
      }

      // Regular paragraph
      return (
        <p key={index} className="text-gray-700 leading-relaxed">
          {paragraph.trim()}
        </p>
      );
    });
  };

  // Default description if none provided
  const defaultDescription = `This ${listing?.description ? '' : 'high-quality'} shipping container is perfect for various applications including storage, shipping, and conversion projects.

Key Features:
• Structurally sound and weather-resistant
• Standard ISO dimensions for easy handling
• Secure locking mechanisms
• Suitable for both temporary and permanent use
• Available for immediate delivery

Ideal for:
• Storage solutions
• Shipping and logistics
• Construction site storage
• Pop-up retail spaces
• Container home conversions

All containers undergo thorough inspection before delivery to ensure they meet our quality standards. We provide detailed condition reports and can arrange professional delivery to your location.`;

  const displayDescription = listing?.description || defaultDescription;
  const shouldShowToggle = (displayDescription || '').length > 500;
  const truncatedDescription = shouldShowToggle && !isExpanded 
    ? (displayDescription || '').substring(0, 500) + '...' 
    : displayDescription;

  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          {t('title')}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className={cn(
          "prose prose-sm max-w-none space-y-3",
          !isExpanded && shouldShowToggle && "relative"
        )}>
          {formatDescription(truncatedDescription)}
          
          {/* Fade overlay for truncated content */}
          {!isExpanded && shouldShowToggle && (
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white to-transparent pointer-events-none" />
          )}
        </div>

        {/* Expand/Collapse Button */}
        {shouldShowToggle && (
          <div className="flex justify-center pt-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-primary hover:text-primary/80"
            >
              {isExpanded ? (
                <>
                  <ChevronUp className="h-4 w-4 mr-1" />
                  {t('showLess')}
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4 mr-1" />
                  {t('showMore')}
                </>
              )}
            </Button>
          </div>
        )}

        {/* Additional Information */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mt-4">
          <h4 className="font-medium text-blue-900 mb-2">
            {t('importantInformation')}
          </h4>
          <div className="space-y-2 text-sm text-blue-800">
            <p>
              • {t('inspectionRecommended')}
            </p>
            <p>
              • {t('deliveryArrangement')}
            </p>
            <p>
              • {t('conditionWarranty')}
            </p>
          </div>
        </div>

        {/* Tags/Keywords */}
        <div className="flex flex-wrap gap-2 pt-2">
          <span className="text-xs text-gray-500">{t('tags')}:</span>
          {[
            'shipping-container',
            'storage',
            'iso-container',
            'cargo-container'
          ].map((tag) => (
            <span
              key={tag}
              className="inline-block bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}