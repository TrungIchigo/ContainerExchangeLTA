'use client';

import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTranslations } from 'next-intl';

interface BreadcrumbItem {
  label: string;
  href: string;
  current?: boolean;
  translationKey?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  separator?: React.ReactNode;
  showHomeIcon?: boolean;
}

/**
 * Breadcrumb navigation component with i18n support
 * @param items - Array of breadcrumb items with label and href
 * @param className - Additional CSS classes
 * @param separator - Custom separator element
 * @param showHomeIcon - Whether to show home icon for first item
 * @returns JSX element
 */
export function Breadcrumb({ 
  items, 
  className, 
  separator = <ChevronRight className="h-4 w-4" />,
  showHomeIcon = true 
}: BreadcrumbProps) {
  const t = useTranslations('common');
  
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <nav 
      aria-label="Breadcrumb" 
      className={cn("flex items-center space-x-1 text-sm", className)}
    >
      <ol className="flex items-center space-x-1">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const isFirst = index === 0;
          
          return (
            <li key={index} className="flex items-center">
              {/* Separator */}
              {!isFirst && (
                <span className="mx-2 text-gray-400" aria-hidden="true">
                  {separator}
                </span>
              )}
              
              {/* Breadcrumb Item */}
              {isLast ? (
                <span 
                  className="text-gray-900 font-medium flex items-center"
                  aria-current="page"
                >
                  {isFirst && showHomeIcon && (
                    <Home className="h-4 w-4 mr-1" />
                  )}
                  {item.translationKey ? t(item.translationKey) : item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={cn(
                    "text-gray-600 hover:text-gray-900 transition-colors flex items-center",
                    "hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm"
                  )}
                >
                  {isFirst && showHomeIcon && (
                    <Home className="h-4 w-4 mr-1" />
                  )}
                  {item.translationKey ? t(item.translationKey) : item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

/**
 * Breadcrumb separator component
 */
export function BreadcrumbSeparator({ 
  children, 
  className 
}: { 
  children?: React.ReactNode; 
  className?: string; 
}) {
  return (
    <span className={cn("mx-2 text-gray-400", className)} aria-hidden="true">
      {children || <ChevronRight className="h-4 w-4" />}
    </span>
  );
}

/**
 * Breadcrumb item component
 */
export function BreadcrumbItem({ 
  children, 
  className 
}: { 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <li className={cn("flex items-center", className)}>
      {children}
    </li>
  );
}

/**
 * Breadcrumb link component
 */
export function BreadcrumbLink({ 
  href, 
  children, 
  className 
}: { 
  href: string; 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <Link
      href={href}
      className={cn(
        "text-gray-600 hover:text-gray-900 transition-colors",
        "hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-sm",
        className
      )}
    >
      {children}
    </Link>
  );
}

/**
 * Breadcrumb page component (for current page)
 */
export function BreadcrumbPage({ 
  children, 
  className 
}: { 
  children: React.ReactNode; 
  className?: string; 
}) {
  return (
    <span 
      className={cn("text-gray-900 font-medium", className)}
      aria-current="page"
    >
      {children}
    </span>
  );
}