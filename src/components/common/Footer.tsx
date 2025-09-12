"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  Shield,
  Award,
  Globe,
  Truck,
  Ship,
  Plane,
  Package,
} from "lucide-react";

/**
 * Footer Component
 * @description Main footer with company info, links, newsletter signup and contact details
 * @returns JSX.Element - The footer component
 */
export function Footer() {
  const t = useTranslations();
  
  // Footer navigation links
  const footerSections = [
    {
      title: t('footer.sections.services.title'),
      links: [
        { label: t('footer.sections.services.containerShipping'), href: "/services/container-shipping" },
        { label: t('footer.sections.services.freightForwarding'), href: "/services/freight-forwarding" },
        { label: t('footer.sections.services.customsClearance'), href: "/services/customs-clearance" },
        { label: t('footer.sections.services.warehousing'), href: "/services/warehousing" },
        { label: t('footer.sections.services.lastMile'), href: "/services/last-mile" },
        { label: t('footer.sections.services.crossBorder'), href: "/services/cross-border" },
      ],
    },
    {
      title: t('footer.sections.solutions.title'),
      links: [
        { label: t('footer.sections.solutions.forShippers'), href: "/solutions/shippers" },
        { label: t('footer.sections.solutions.forProviders'), href: "/solutions/providers" },
        { label: t('footer.sections.solutions.forForwarders'), href: "/solutions/forwarders" },
        { label: t('footer.sections.solutions.enterprise'), href: "/solutions/enterprise" },
        { label: t('footer.sections.solutions.api'), href: "/solutions/api" },
        { label: t('footer.sections.solutions.whiteLabel'), href: "/solutions/white-label" },
      ],
    },
    {
      title: t('footer.sections.resources.title'),
      links: [
        { label: t('footer.sections.resources.helpCenter'), href: "/help" },
        { label: t('footer.sections.resources.documentation'), href: "/docs" },
        { label: t('footer.sections.resources.apiReference'), href: "/api-docs" },
        { label: t('footer.sections.resources.blog'), href: "/blog" },
        { label: t('footer.sections.resources.caseStudies'), href: "/case-studies" },
        { label: t('footer.sections.resources.webinars'), href: "/webinars" },
      ],
    },
    {
      title: t('footer.sections.company.title'),
      links: [
        { label: t('footer.sections.company.about'), href: "/about" },
        { label: t('footer.sections.company.careers'), href: "/careers" },
        { label: t('footer.sections.company.press'), href: "/press" },
        { label: t('footer.sections.company.partners'), href: "/partners" },
        { label: t('footer.sections.company.investors'), href: "/investors" },
        { label: t('footer.sections.company.contact'), href: "/contact" },
      ],
    },
  ];

  // Social media links
  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com/icontainerhub", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com/icontainerhub", label: "Twitter" },
    { icon: Linkedin, href: "https://linkedin.com/company/icontainerhub", label: "LinkedIn" },
    { icon: Instagram, href: "https://instagram.com/icontainerhub", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/icontainerhub", label: "YouTube" },
  ];

  // Trust indicators
  const trustBadges = [
    { icon: Shield, label: t('footer.trust.iso') },
    { icon: Award, label: t('footer.trust.award') },
    { icon: Globe, label: t('footer.trust.coverage') },
  ];

  // Service icons
  const serviceIcons = [
    { icon: Ship, label: t('footer.services.sea') },
    { icon: Plane, label: t('footer.services.air') },
    { icon: Truck, label: t('footer.services.land') },
    { icon: Package, label: t('footer.services.warehouse') },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Company Info & Newsletter */}
          <div className="lg:col-span-4">
            {/* Logo & Description */}
            <div className="mb-6">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <Package className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">{t('footer.company.name')}</span>
              </Link>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {t('footer.company.description')}
              </p>
              
              {/* Service Icons */}
              <div className="flex gap-4 mb-6">
                {serviceIcons.map((service, index) => {
                  const IconComponent = service.icon;
                  return (
                    <div key={index} className="flex flex-col items-center group cursor-pointer">
                      <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-primary-600 transition-colors">
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span className="text-xs text-gray-400 mt-1">{service.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mb-6">
              <h3 className="font-semibold mb-3">{t('footer.newsletter.title')}</h3>
              <p className="text-sm text-gray-300 mb-3">
                {t('footer.newsletter.description')}
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder={t('footer.newsletter.placeholder')}
                  className="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 flex-1"
                />
                <Button size="sm" className="px-3">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-400 mt-2">
                {t('footer.newsletter.privacy')}
              </p>
            </div>

            {/* Trust Badges */}
            <div className="space-y-2">
              {trustBadges.map((badge, index) => {
                const IconComponent = badge.icon;
                return (
                  <div key={index} className="flex items-center gap-2">
                    <IconComponent className="h-4 w-4 text-primary-400" />
                    <span className="text-sm text-gray-300">{badge.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {footerSections.map((section, index) => (
                <div key={index}>
                  <h3 className="font-semibold mb-4">{section.title}</h3>
                  <ul className="space-y-2">
                    {section.links.map((link, linkIndex) => (
                      <li key={linkIndex}>
                        <Link
                          href={link.href}
                          className="text-sm text-gray-300 hover:text-primary-400 transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold mb-4">{t('footer.contact.title')}</h3>
            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-primary-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p>{t('footer.contact.address.line1')}</p>
                  <p>{t('footer.contact.address.line2')}</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-primary-400 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p>{t('footer.contact.phone')}</p>
                  <p className="text-xs text-gray-400">{t('footer.contact.support')}</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-primary-400 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p>{t('footer.contact.email')}</p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex items-start gap-3">
                <Clock className="h-4 w-4 text-primary-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-300">
                  <p>{t('footer.contact.hours.weekdays')}</p>
                  <p>{t('footer.contact.hours.saturday')}</p>
                  <p className="text-xs text-gray-400">{t('footer.contact.hours.timezone')}</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="font-medium mb-3">{t('footer.social.title')}</h4>
              <div className="flex gap-2">
                {socialLinks.map((social, index) => {
                  const IconComponent = social.icon;
                  return (
                    <Link
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center hover:bg-primary-600 transition-colors"
                      aria-label={social.label}
                    >
                      <IconComponent className="h-4 w-4" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="text-sm text-gray-400">
              <p>{t('footer.copyright')}</p>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap gap-6 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-primary-400 transition-colors">
                {t('footer.links.privacy')}
              </Link>
              <Link href="/terms" className="text-gray-400 hover:text-primary-400 transition-colors">
                {t('footer.links.terms')}
              </Link>
              <Link href="/cookies" className="text-gray-400 hover:text-primary-400 transition-colors">
                {t('footer.links.cookies')}
              </Link>
              <Link href="/security" className="text-gray-400 hover:text-primary-400 transition-colors">
                {t('footer.links.security')}
              </Link>
            </div>

            {/* Language/Region Selector */}
            <div className="flex items-center gap-2">
              <Globe className="h-4 w-4 text-gray-400" />
              <select className="bg-transparent text-sm text-gray-400 border-none outline-none cursor-pointer">
                <option value="en-SG">English (Singapore)</option>
                <option value="vi-VN">Tiếng Việt (Vietnam)</option>
                <option value="th-TH">ไทย (Thailand)</option>
                <option value="id-ID">Bahasa Indonesia</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}