"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { useLocale } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Ship,
  Truck,
  Warehouse,
  Plane,
  Container,
  MapPin,
  TrendingUp,
  ArrowRight,
  Users,
  Clock,
} from "lucide-react";
import { formatPriceWithLocale } from "@/utils";

/**
 * Popular Categories Section Component
 * @description Displays popular logistics service categories with statistics and quick access
 * @returns JSX.Element - The popular categories section
 */
export function PopularCategoriesSection() {
  const t = useTranslations();
  const locale = useLocale();
  
  // Mock data for popular categories
  const categories = [
    {
      id: 1,
      name: t('popularCategories.categories.containerShipping.name'),
      icon: Container,
      description: t('popularCategories.categories.containerShipping.description'),
      activeListings: 1247,
      avgPrice: 2350,
      currency: 'USD' as const,
      unit: '',
      trend: "+12%",
      routes: ["Singapore → Ho Chi Minh", "Bangkok → Hanoi", "Manila → Da Nang"],
      color: "bg-blue-500",
      bgGradient: "from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900",
    },
    {
      id: 2,
      name: t('popularCategories.categories.landTransport.name'),
      icon: Truck,
      description: t('popularCategories.categories.landTransport.description'),
      activeListings: 892,
      avgPrice: 850,
      currency: 'USD' as const,
      unit: '',
      trend: "+8%",
      routes: ["Vietnam → Thailand", "Malaysia → Singapore", "Cambodia → Vietnam"],
      color: "bg-green-500",
      bgGradient: "from-green-50 to-green-100 dark:from-green-950 dark:to-green-900",
    },
    {
      id: 3,
      name: t('popularCategories.categories.warehouseStorage.name'),
      icon: Warehouse,
      description: t('popularCategories.categories.warehouseStorage.description'),
      activeListings: 634,
      avgPrice: 450,
      currency: 'USD' as const,
      unit: '/month',
      trend: "+15%",
      routes: ["Ho Chi Minh City", "Bangkok", "Singapore"],
      color: "bg-orange-500",
      bgGradient: "from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900",
    },
    {
      id: 4,
      name: t('popularCategories.categories.airFreight.name'),
      icon: Plane,
      description: t('popularCategories.categories.airFreight.description'),
      activeListings: 423,
      avgPrice: 4200,
      currency: 'USD' as const,
      unit: '',
      trend: "+22%",
      routes: ["Singapore → Hanoi", "Bangkok → Ho Chi Minh", "Manila → Da Nang"],
      color: "bg-purple-500",
      bgGradient: "from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900",
    },
    {
      id: 5,
      name: t('popularCategories.categories.seaFreight.name'),
      icon: Ship,
      description: t('popularCategories.categories.seaFreight.description'),
      activeListings: 756,
      avgPrice: 1850,
      currency: 'USD' as const,
      unit: '',
      trend: "+5%",
      routes: ["Port Klang → Cat Lai", "Laem Chabang → Hai Phong", "Singapore → Da Nang"],
      color: "bg-cyan-500",
      bgGradient: "from-cyan-50 to-cyan-100 dark:from-cyan-950 dark:to-cyan-900",
    },
    {
      id: 6,
      name: t('popularCategories.categories.customsClearance.name'),
      icon: MapPin,
      description: t('popularCategories.categories.customsClearance.description'),
      activeListings: 312,
      avgPrice: 180,
      currency: 'USD' as const,
      unit: '',
      trend: "+18%",
      routes: ["All Major Ports", "Border Crossings", "Airports"],
      color: "bg-red-500",
      bgGradient: "from-red-50 to-red-100 dark:from-red-950 dark:to-red-900",
    },
  ];

  const stats = [
    {
      label: t('popularCategories.stats.activeCategories'),
      value: "12+",
      icon: Container,
    },
    {
      label: t('popularCategories.stats.totalListings'),
      value: "4,264",
      icon: Users,
    },
    {
      label: t('popularCategories.stats.avgResponseTime'),
      value: "2.4h",
      icon: Clock,
    },
  ];

  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-6 w-6 text-primary-600" />
            <Badge variant="secondary" className="text-sm font-medium">
              {t('popularCategories.mostPopular')}
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('popularCategories.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mx-auto">
            {t('popularCategories.subtitle')}
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="bg-gradient-to-r from-primary-50 to-secondary-50 dark:from-primary-950 dark:to-secondary-950 rounded-xl p-6 text-center"
              >
                <IconComponent className="h-8 w-8 text-primary-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map((category) => {
            const IconComponent = category.icon;
            return (
              <div
                key={category.id}
                className={`bg-gradient-to-br ${category.bgGradient} rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer group`}
              >
                {/* Category Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`${category.color} p-3 rounded-lg text-white`}>
                    <IconComponent className="h-6 w-6" />
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-green-600 text-sm font-medium">
                      <TrendingUp className="h-3 w-3" />
                      {category.trend}
                    </div>
                  </div>
                </div>

                {/* Category Info */}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                  {category.description}
                </p>

                {/* Statistics */}
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <div className="text-lg font-bold text-gray-900 dark:text-white">
                      {category.activeListings}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {t('popularCategories.activeListings')}
                    </div>
                  </div>
                  <div>
                    <div className="text-lg font-bold text-primary-600">
                      {formatPriceWithLocale(category.avgPrice, category.currency, locale)}{category.unit}
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">
                      {t('popularCategories.avgPrice')}
                    </div>
                  </div>
                </div>

                {/* Popular Routes */}
                <div className="mb-4">
                  <div className="text-xs font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {t('popularCategories.popularRoutes')}:
                  </div>
                  <div className="space-y-1">
                    {category.routes.slice(0, 2).map((route, index) => (
                      <div
                        key={index}
                        className="text-xs text-gray-600 dark:text-gray-400 flex items-center gap-1"
                      >
                        <MapPin className="h-3 w-3" />
                        {route}
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full group-hover:bg-primary-600 group-hover:text-white group-hover:border-primary-600 transition-colors"
                >
                  {t('popularCategories.browse')} {category.name}
                  <ArrowRight className="ml-2 h-3 w-3" />
                </Button>
              </div>
            );
          })}
        </div>

        {/* View All Categories CTA */}
        <div className="text-center">
          <Button size="lg" className="group">
            {t('popularCategories.viewAllCategories')}
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
}