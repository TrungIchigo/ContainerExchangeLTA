"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, TrendingUp, Zap, ArrowRight } from "lucide-react";
import { formatPriceWithLocale } from "@/utils";

/**
 * Flash Deals/Promotions Section Component
 * @description Displays time-sensitive deals and promotions for logistics services
 * @returns JSX.Element - The flash deals section
 */
export function FlashDealsSection() {
  const t = useTranslations();
  const locale = useLocale();
  
  // Mock data for flash deals with numeric prices for conversion
  const flashDeals = [
    {
      id: 1,
      title: t('flashDeals.deals.expressShipping.title'),
      originalPrice: 2500,
      discountPrice: 1999,
      currency: 'USD' as const,
      unit: '',
      discount: "20%",
      timeLeft: "2h 45m",
      description: t('flashDeals.deals.expressShipping.description'),
      category: "Shipping",
      urgent: true,
    },
    {
      id: 2,
      title: t('flashDeals.deals.bulkStorage.title'),
      originalPrice: 800,
      discountPrice: 599,
      currency: 'USD' as const,
      unit: '/month',
      discount: "25%",
      timeLeft: "1d 12h",
      description: t('flashDeals.deals.bulkStorage.description'),
      category: "Storage",
      urgent: false,
    },
    {
      id: 3,
      title: t('flashDeals.deals.crossBorderTransport.title'),
      originalPrice: 1200,
      discountPrice: 899,
      currency: 'USD' as const,
      unit: '',
      discount: "25%",
      timeLeft: "6h 30m",
      description: t('flashDeals.deals.crossBorderTransport.description'),
      category: "Transport",
      urgent: true,
    },
  ];

  const promotions = [
    {
      id: 1,
      title: t('flashDeals.promotions.newCustomer.title'),
      description: t('flashDeals.promotions.newCustomer.description'),
      code: "WELCOME15",
      validUntil: "Dec 31, 2024",
      type: "percentage",
    },
    {
      id: 2,
      title: t('flashDeals.promotions.volumeDiscount.title'),
      description: t('flashDeals.promotions.volumeDiscount.description'),
      code: "BULK30",
      validUntil: "Jan 15, 2025",
      type: "volume",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-primary-950 dark:to-secondary-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="h-6 w-6 text-primary-600" />
            <Badge variant="secondary" className="text-sm font-medium">
              {t('flashDeals.limitedTime')}
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('flashDeals.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mx-auto">
            {t('flashDeals.subtitle')}
          </p>
        </div>

        {/* Flash Deals Grid */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-8">
            <Clock className="h-5 w-5 text-accent-600" />
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
              {t('flashDeals.flashDeals')}
            </h3>
            <Badge variant="destructive" className="animate-pulse">
              {t('flashDeals.endingSoon')}
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {flashDeals.map((deal) => (
              <div
                key={deal.id}
                className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 transition-all duration-300 hover:shadow-xl hover:scale-105 ${
                  deal.urgent
                    ? "border-accent-200 dark:border-accent-800"
                    : "border-gray-200 dark:border-gray-700"
                }`}
              >
                <div className="p-6">
                  {/* Deal Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <Badge
                        variant={deal.urgent ? "destructive" : "secondary"}
                        className="mb-2"
                      >
                        {deal.category}
                      </Badge>
                      <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {deal.title}
                      </h4>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-bold text-accent-600">
                        -{deal.discount}
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {deal.description}
                  </p>

                  {/* Pricing */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl font-bold text-primary-600">
                        {formatPriceWithLocale(deal.discountPrice, deal.currency, locale)}{deal.unit}
                      </span>
                      <span className="text-lg text-gray-500 line-through">
                        {formatPriceWithLocale(deal.originalPrice, deal.currency, locale)}{deal.unit}
                      </span>
                    </div>
                  </div>

                  {/* Time Left */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-accent-600" />
                      <span className="text-sm font-medium text-accent-600">
                        {deal.timeLeft} {t('flashDeals.timeLeft')}
                      </span>
                    </div>
                    <TrendingUp className="h-4 w-4 text-green-500" />
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full" size="lg">
                    {t('flashDeals.claimDeal')}
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Promotions Section */}
        <div>
          <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-8">
            {t('flashDeals.ongoingPromotions')}
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {promotions.map((promo) => (
              <div
                key={promo.id}
                className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-xl p-6 text-white relative overflow-hidden"
              >
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute -top-4 -right-4 w-24 h-24 bg-white rounded-full" />
                  <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white rounded-full" />
                </div>

                <div className="relative z-10">
                  <h4 className="text-xl font-bold mb-2">{promo.title}</h4>
                  <p className="text-primary-100 mb-4">{promo.description}</p>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="bg-white/20 rounded-lg px-3 py-1 inline-block mb-2">
                        <span className="font-mono font-bold">{promo.code}</span>
                      </div>
                      <div className="text-sm text-primary-100">
                        {t('flashDeals.validUntil')} {promo.validUntil}
                      </div>
                    </div>
                    <Button variant="secondary" size="sm">
                      {t('flashDeals.copyCode')}
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View All Deals CTA */}
        <div className="text-center mt-12">
          <Button variant="outline" size="lg" className="group">
            {t('flashDeals.viewAllDeals')}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}