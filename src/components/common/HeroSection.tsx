"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Search, Container, Truck, Ship, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

/**
 * Hero Section component with search functionality and main categories
 * Features: Main search bar, category shortcuts, trending searches, CTA buttons
 * @description Primary landing section for the i-ContainerHub homepage
 * @returns JSX.Element - The hero section component
 */
export function HeroSection() {
  const t = useTranslations();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const mainCategories = [
    {
      id: "containers",
      label: t('hero.categories.containers'),
      icon: Container,
      count: "2,450+",
      color: "bg-primary",
    },
    {
      id: "transport",
      label: t('hero.categories.transport'),
      icon: Truck,
      count: "1,200+",
      color: "bg-container-blue",
    },
    {
      id: "shipping",
      label: t('hero.categories.shipping'),
      icon: Ship,
      count: "850+",
      color: "bg-port-orange",
    },
    {
      id: "logistics",
      label: t('hero.categories.logistics'),
      icon: MapPin,
      count: "650+",
      color: "bg-success",
    },
  ];

  const trendingSearches = [
    t('hero.trending.containers20ft'),
    t('hero.trending.hcmcToSingapore'),
    t('hero.trending.refrigerated'),
    t('hero.trending.portServices'),
    t('hero.trending.tracking'),
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // TODO: Implement search functionality
      console.log("Searching for:", searchQuery, "in category:", activeCategory);
    }
  };

  const handleTrendingSearch = (query: string) => {
    setSearchQuery(query);
    // Auto-trigger search
    console.log("Trending search:", query);
  };

  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-background to-primary-50/30 py-16 lg:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      
      <div className="container relative px-4">
        <div className="mx-auto max-w-4xl text-center">
          {/* Hero Title */}
          <div className="mb-8">
            <Badge variant="secondary" className="mb-4">
              🚢 {t('hero.badge')}
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {t('hero.title')}
            </h1>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              {t('hero.subtitle')}
            </p>
          </div>

          {/* Search Section */}
          <div className="mb-12">
            <form onSubmit={handleSearch} className="mb-6">
              <div className="flex flex-col gap-4 sm:flex-row">
                {/* Category Selector */}
                <div className="flex overflow-x-auto sm:overflow-visible">
                  <div className="flex space-x-2 sm:space-x-1">
                    <Button
                      type="button"
                      variant={activeCategory === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setActiveCategory("all")}
                      className="whitespace-nowrap"
                    >
                      {t('hero.allCategories')}
                    </Button>
                    {mainCategories.map((category) => {
                      const Icon = category.icon;
                      return (
                        <Button
                          key={category.id}
                          type="button"
                          variant={activeCategory === category.id ? "default" : "outline"}
                          size="sm"
                          onClick={() => setActiveCategory(category.id)}
                          className="whitespace-nowrap"
                        >
                          <Icon className="h-4 w-4 mr-1" />
                          {category.label}
                        </Button>
                      );
                    })}
                  </div>
                </div>

                {/* Search Input */}
                <div className="relative flex-1 max-w-2xl mx-auto">
                  <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    type="search"
                    placeholder={t('hero.searchPlaceholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-12 pl-12 pr-32 text-base"
                  />
                  <Button
                    type="submit"
                    className="absolute right-2 top-1/2 -translate-y-1/2 h-8"
                  >
                    {t('hero.searchButton')}
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </form>

            {/* Trending Searches */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-sm text-muted-foreground">{t('hero.popularSearches')}:</span>
              {trendingSearches.map((search, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  onClick={() => handleTrendingSearch(search)}
                  className="h-auto p-1 text-xs hover:text-primary"
                >
                  {search}
                </Button>
              ))}
            </div>
          </div>

          {/* Category Cards */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {mainCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.id}
                  className="group cursor-pointer border-2 p-6 transition-all hover:border-primary hover:shadow-logistics-md"
                  onClick={() => setActiveCategory(category.id)}
                >
                  <div className="text-center">
                    <div className={`mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-lg ${category.color} text-white transition-transform group-hover:scale-110`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-semibold text-foreground">{category.label}</h3>
                    <p className="text-sm text-muted-foreground">{category.count} listings</p>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* CTA Section */}
          <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:justify-center">
            <Button size="lg" className="text-base">
              Browse Marketplace
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg" className="text-base">
              List Your Container
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 grid grid-cols-3 gap-8 border-t pt-8 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">10K+</div>
              <div className="text-sm text-muted-foreground">Active Users</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground">Containers Listed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}