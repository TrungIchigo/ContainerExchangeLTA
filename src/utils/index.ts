import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Combines class names using clsx and tailwind-merge
 * @description Utility function to merge Tailwind CSS classes
 * @param inputs Class values to merge
 * @returns Merged class string
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Validates ISO 6346 container number format
 * @description Checks if container number follows ISO 6346 standard
 * @param containerNumber Container number to validate
 * @returns True if valid, false otherwise
 */
export function validateContainerNumber(containerNumber: string): boolean {
  // ISO 6346 format: 4 letters + 6 digits + 1 check digit
  const regex = /^[A-Z]{4}[0-9]{7}$/;
  
  if (!regex.test(containerNumber)) {
    return false;
  }
  
  // Calculate check digit
  const letters = containerNumber.substring(0, 4);
  const numbers = containerNumber.substring(4, 10);
  const checkDigit = parseInt(containerNumber.substring(10, 11));
  
  let sum = 0;
  const multipliers = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512];
  
  // Convert letters to numbers (A=10, B=12, C=13, etc.)
  for (let i = 0; i < 4; i++) {
    const letterValue = letters.charCodeAt(i) - 55; // A=10, B=11, etc.
    sum += letterValue * multipliers[i];
  }
  
  // Add number values
  for (let i = 0; i < 6; i++) {
    const numberValue = parseInt(numbers.charAt(i));
    sum += numberValue * multipliers[i + 4];
  }
  
  const calculatedCheckDigit = (sum % 11) % 10;
  return calculatedCheckDigit === checkDigit;
}

// Exchange rate constants (in real app, this should come from an API)
const EXCHANGE_RATES = {
  USD_TO_VND: 24000, // 1 USD = 24,000 VND (approximate)
  VND_TO_USD: 1 / 24000
};

/**
 * Convert price between currencies
 * @description Converts price from one currency to another using exchange rates
 * @param price Price amount
 * @param fromCurrency Source currency
 * @param toCurrency Target currency
 * @returns Converted price
 */
export function convertCurrency(price: number, fromCurrency: 'USD' | 'VND', toCurrency: 'USD' | 'VND'): number {
  if (fromCurrency === toCurrency) {
    return price;
  }
  
  if (fromCurrency === 'USD' && toCurrency === 'VND') {
    return price * EXCHANGE_RATES.USD_TO_VND;
  } else if (fromCurrency === 'VND' && toCurrency === 'USD') {
    return price * EXCHANGE_RATES.VND_TO_USD;
  }
  
  return price;
}

/**
 * Formats price with currency symbol based on locale
 * @description Formats price number with appropriate currency symbol and locale
 * @param price Price amount
 * @param currency Currency code (USD or VND)
 * @param locale Current locale (en or vi)
 * @returns Formatted price string
 */
export function formatPrice(price: number, currency: 'USD' | 'VND', locale?: string): string {
  // Avoid hydration mismatch by using simple formatting instead of Intl.NumberFormat
  if (currency === 'USD') {
    return `$${price.toFixed(2)}`;
  } else {
    return `${Math.round(price).toLocaleString('vi-VN')} VND`;
  }
}

/**
 * Formats price with automatic currency conversion based on locale
 * @description Automatically converts and formats price based on user's locale
 * @param price Original price amount
 * @param originalCurrency Original currency of the price
 * @param locale Current user locale
 * @returns Formatted price string in appropriate currency
 */
export function formatPriceWithLocale(price: number, originalCurrency: 'USD' | 'VND', locale: string): string {
  const targetCurrency = locale === 'vi' ? 'VND' : 'USD';
  const convertedPrice = convertCurrency(price, originalCurrency, targetCurrency);
  return formatPrice(convertedPrice, targetCurrency, locale);
}

/**
 * Formats date to localized string
 * @description Formats date with locale support
 * @param date Date to format
 * @param locale Locale string (default: 'en-US')
 * @returns Formatted date string
 */
export function formatDate(date: string | Date, locale: string = 'en-US'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // Avoid hydration mismatch by using simple formatting
  const year = dateObj.getFullYear();
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  
  return `${month}/${day}/${year}`;
}

/**
 * Formats date and time to localized string
 * @description Formats date and time with locale support
 * @param date Date to format
 * @param locale Locale string (default: 'en-US')
 * @returns Formatted date and time string
 */
export function formatDateTime(date: string | Date, locale: string = 'en-US'): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  
  // Avoid hydration mismatch by using simple formatting
  const year = dateObj.getFullYear();
  const month = dateObj.getMonth() + 1;
  const day = dateObj.getDate();
  const hours = dateObj.getHours().toString().padStart(2, '0');
  const minutes = dateObj.getMinutes().toString().padStart(2, '0');
  
  return `${month}/${day}/${year} ${hours}:${minutes}`;
}

/**
 * Calculates relative time (e.g., "2 hours ago")
 * @description Returns human-readable relative time
 * @param date Date to calculate from
 * @returns Relative time string
 */
export function getRelativeTime(date: string | Date): string {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - dateObj.getTime()) / 1000);
  
  if (diffInSeconds < 60) {
    return 'just now';
  }
  
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) {
    return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
  }
  
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) {
    return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
  }
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 30) {
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  }
  
  const diffInMonths = Math.floor(diffInDays / 30);
  if (diffInMonths < 12) {
    return `${diffInMonths} month${diffInMonths > 1 ? 's' : ''} ago`;
  }
  
  const diffInYears = Math.floor(diffInMonths / 12);
  return `${diffInYears} year${diffInYears > 1 ? 's' : ''} ago`;
}

/**
 * Generates a random ID string
 * @description Creates a random alphanumeric ID
 * @param length Length of the ID (default: 8)
 * @returns Random ID string
 */
export function generateId(length: number = 8): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  return result;
}

/**
 * Debounces a function call
 * @description Delays function execution until after delay milliseconds
 * @param func Function to debounce
 * @param delay Delay in milliseconds
 * @returns Debounced function
 */
export function debounce<T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

/**
 * Throttles a function call
 * @description Limits function execution to once per delay milliseconds
 * @param func Function to throttle
 * @param delay Delay in milliseconds
 * @returns Throttled function
 */
export function throttle<T extends (...args: unknown[]) => unknown>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  
  return (...args: Parameters<T>) => {
    const now = Date.now();
    
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
}

/**
 * Capitalizes first letter of a string
 * @description Converts first character to uppercase
 * @param str String to capitalize
 * @returns Capitalized string
 */
export function capitalize(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Truncates text to specified length
 * @description Cuts text and adds ellipsis if needed
 * @param text Text to truncate
 * @param maxLength Maximum length
 * @returns Truncated text
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) {
    return text;
  }
  
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Validates email format
 * @description Checks if email has valid format
 * @param email Email to validate
 * @returns True if valid, false otherwise
 */
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validates phone number format
 * @description Checks if phone number has valid format
 * @param phone Phone number to validate
 * @returns True if valid, false otherwise
 */
export function validatePhone(phone: string): boolean {
  // Basic phone validation - can be enhanced based on requirements
  const phoneRegex = /^[+]?[1-9]\d{1,14}$/;
  return phoneRegex.test(phone.replace(/[\s-()]/g, ''));
}

/**
 * Converts file size to human readable format
 * @description Formats file size in bytes to KB, MB, etc.
 * @param bytes File size in bytes
 * @returns Formatted file size string
 */
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * Creates a slug from text
 * @description Converts text to URL-friendly slug
 * @param text Text to convert
 * @returns URL-friendly slug
 */
export function createSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, '') // Remove special characters
    .replace(/\s+/g, '-') // Replace spaces with hyphens
    .replace(/-+/g, '-') // Replace multiple hyphens with single hyphen
    .trim();
}