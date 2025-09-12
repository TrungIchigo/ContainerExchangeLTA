"use client";

import React from "react";
import { useTranslations } from "next-intl";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Shield,
  Users,
  Globe,
  Award,
  CheckCircle,
  Star,
  TrendingUp,
  Clock,
  ArrowRight,
  Phone,
  MessageCircle,
  Mail,
  Verified,
} from "lucide-react";

/**
 * Trust Building & CTA Section Component
 * @description Displays trust indicators, testimonials, and call-to-action elements
 * @returns JSX.Element - The trust building section
 */
export function TrustBuildingSection() {
  const t = useTranslations();
  
  // Trust indicators data
  const trustIndicators = [
    {
      icon: Users,
      titleKey: "trustBuilding.trustIndicators.activeUsers.title",
      descriptionKey: "trustBuilding.trustIndicators.activeUsers.description",
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900",
    },
    {
      icon: Shield,
      titleKey: "trustBuilding.trustIndicators.verifiedProviders.title",
      descriptionKey: "trustBuilding.trustIndicators.verifiedProviders.description",
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900",
    },
    {
      icon: Globe,
      titleKey: "trustBuilding.trustIndicators.regionalCoverage.title",
      descriptionKey: "trustBuilding.trustIndicators.regionalCoverage.description",
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900",
    },
    {
      icon: Award,
      titleKey: "trustBuilding.trustIndicators.industryRecognition.title",
      descriptionKey: "trustBuilding.trustIndicators.industryRecognition.description",
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900",
    },
  ];

  // Customer testimonials
  const testimonials = [
    {
      id: 1,
      name: "Sarah Chen",
      company: "Global Trade Solutions",
      role: "Supply Chain Manager",
      rating: 5,
      content: "i-ContainerHub has revolutionized how we manage our logistics operations. The platform's reliability and extensive network have helped us reduce costs by 30% while improving delivery times.",
      avatar: "SC",
      verified: true,
    },
    {
      id: 2,
      name: "Michael Rodriguez",
      company: "Southeast Freight Co.",
      role: "Operations Director",
      rating: 5,
      content: "The quality of service providers on this platform is exceptional. We've found reliable partners for all our cross-border shipping needs, and the customer support is outstanding.",
      avatar: "MR",
      verified: true,
    },
    {
      id: 3,
      name: "Priya Sharma",
      company: "EcoLogistics India",
      role: "Founder & CEO",
      rating: 5,
      content: "As a logistics provider, i-ContainerHub has connected us with quality clients across the region. The platform's transparency and fair pricing have helped grow our business significantly.",
      avatar: "PS",
      verified: true,
    },
  ];

  // Statistics
  const statistics = [
    {
      value: "99.8%",
      labelKey: "trustBuilding.statistics.uptimeGuarantee",
      icon: CheckCircle,
    },
    {
      value: "2.4h",
      labelKey: "trustBuilding.statistics.avgResponseTime",
      icon: Clock,
    },
    {
      value: "4.9/5",
      labelKey: "trustBuilding.statistics.customerRating",
      icon: Star,
    },
    {
      value: "150%",
      labelKey: "trustBuilding.statistics.yoyGrowth",
      icon: TrendingUp,
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-primary-50 via-white to-secondary-50 dark:from-primary-950 dark:via-gray-900 dark:to-secondary-950">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shield className="h-6 w-6 text-primary-600" />
            <Badge variant="secondary" className="text-sm font-medium">
              {t('trustBuilding.trustedPlatform')}
            </Badge>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            {t('trustBuilding.title')}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mx-auto">
            {t('trustBuilding.subtitle')}
          </p>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustIndicators.map((indicator, index) => {
            const IconComponent = indicator.icon;
            return (
              <Card key={index} className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className={`${indicator.bgColor} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4`}>
                    <IconComponent className={`h-8 w-8 ${indicator.color}`} />
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                    {t(indicator.titleKey)}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    {t(indicator.descriptionKey)}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Statistics Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {statistics.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <IconComponent className="h-6 w-6 text-primary-600 mr-2" />
                  <span className="text-3xl font-bold text-gray-900 dark:text-white">
                    {stat.value}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  {t(stat.labelKey)}
                </p>
              </div>
            );
          })}
        </div>

        {/* Customer Testimonials */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
              {t('trustBuilding.testimonials.title')}
            </h3>
            <p className="text-gray-600 dark:text-gray-300">
              {t('trustBuilding.testimonials.subtitle')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <Card key={testimonial.id} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-500 fill-current" />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary-600 text-white rounded-full flex items-center justify-center font-semibold text-sm">
                      {testimonial.avatar}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-1">
                        <span className="font-semibold text-gray-900 dark:text-white text-sm">
                          {testimonial.name}
                        </span>
                        {testimonial.verified && (
                          <Verified className="h-3 w-3 text-blue-500" />
                        )}
                      </div>
                      <p className="text-xs text-gray-500">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call-to-Action Section */}
        <div className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-2xl p-8 md:p-12 text-center text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            {t('trustBuilding.cta.title')}
          </h3>
          <p className="text-lg mb-8 opacity-90 mx-auto">
            {t('trustBuilding.cta.subtitle')}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" variant="secondary" className="group">
              {t('trustBuilding.cta.getStartedFree')}
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="border-white text-black hover:bg-white hover:text-primary-600">
              {t('trustBuilding.cta.scheduleDemo')}
            </Button>
          </div>

          {/* Contact Options */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm opacity-90">
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4" />
              <span>{t('trustBuilding.cta.support')}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              <span>{t('trustBuilding.cta.email')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}