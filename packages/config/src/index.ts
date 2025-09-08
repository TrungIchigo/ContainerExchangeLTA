import { z } from 'zod';

// Environment Configuration
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  
  // Database
  SUPABASE_URL: z.string().url(),
  SUPABASE_ANON_KEY: z.string(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),
  
  // Authentication
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url().optional(),
  
  // Payment
  STRIPE_PUBLISHABLE_KEY: z.string().optional(),
  STRIPE_SECRET_KEY: z.string().optional(),
  STRIPE_WEBHOOK_SECRET: z.string().optional(),
  
  // Email
  RESEND_API_KEY: z.string().optional(),
  FROM_EMAIL: z.string().email().optional(),
  
  // File Upload
  UPLOADTHING_SECRET: z.string().optional(),
  UPLOADTHING_APP_ID: z.string().optional(),
});

export type EnvConfig = z.infer<typeof envSchema>;

// Application Constants
export const APP_CONFIG = {
  name: 'iContainer Exchange',
  description: 'Container Exchange Platform',
  version: '0.1.0',
  
  // Pagination
  defaultPageSize: 20,
  maxPageSize: 100,
  
  // Container
  containerTypes: ['dry', 'refrigerated', 'open_top', 'flat_rack', 'tank'] as const,
  containerSizes: ['20ft', '40ft', '40ft_hc', '45ft'] as const,
  containerConditions: ['new', 'cargo_worthy', 'wind_water_tight', 'as_is'] as const,
  
  // Rental
  minRentalDays: 1,
  maxRentalDays: 365,
  
  // File Upload
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
  maxImagesPerListing: 10,
  
  // Currency
  defaultCurrency: 'USD',
  supportedCurrencies: ['USD', 'EUR', 'VND'] as const,
  
  // Locales
  defaultLocale: 'en',
  supportedLocales: ['en', 'vi'] as const,
} as const;

// Validation Schemas
export const containerNumberSchema = z.string()
  .regex(/^[A-Z]{4}[0-9]{7}$/, 'Invalid container number format (ISO 6346)');

export const phoneNumberSchema = z.string()
  .regex(/^\+?[1-9]\d{1,14}$/, 'Invalid phone number format');

export const priceSchema = z.number()
  .positive('Price must be positive')
  .max(999999, 'Price too high');

export const dateRangeSchema = z.object({
  startDate: z.date(),
  endDate: z.date(),
}).refine(
  (data) => data.endDate > data.startDate,
  {
    message: 'End date must be after start date',
    path: ['endDate'],
  }
);

// API Response Schemas
export const apiResponseSchema = z.object({
  success: z.boolean(),
  data: z.any().optional(),
  error: z.string().optional(),
  message: z.string().optional(),
});

export const paginationSchema = z.object({
  page: z.number().int().positive(),
  limit: z.number().int().positive().max(APP_CONFIG.maxPageSize),
  total: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
});

// Error Messages
export const ERROR_MESSAGES = {
  // Authentication
  UNAUTHORIZED: 'You must be logged in to perform this action',
  FORBIDDEN: 'You do not have permission to perform this action',
  INVALID_CREDENTIALS: 'Invalid email or password',
  
  // Validation
  REQUIRED_FIELD: 'This field is required',
  INVALID_EMAIL: 'Please enter a valid email address',
  INVALID_PHONE: 'Please enter a valid phone number',
  INVALID_DATE_RANGE: 'End date must be after start date',
  
  // Container
  CONTAINER_NOT_FOUND: 'Container not found',
  CONTAINER_NOT_AVAILABLE: 'Container is not available for the selected dates',
  INVALID_CONTAINER_NUMBER: 'Invalid container number format',
  
  // Listing
  LISTING_NOT_FOUND: 'Listing not found',
  LISTING_NOT_ACTIVE: 'This listing is no longer active',
  
  // Request
  REQUEST_NOT_FOUND: 'Request not found',
  REQUEST_ALREADY_EXISTS: 'You already have a pending request for this listing',
  
  // Payment
  PAYMENT_FAILED: 'Payment processing failed',
  INSUFFICIENT_FUNDS: 'Insufficient funds',
  
  // File Upload
  FILE_TOO_LARGE: 'File size exceeds the maximum limit',
  INVALID_FILE_TYPE: 'Invalid file type',
  TOO_MANY_FILES: 'Too many files uploaded',
  
  // General
  INTERNAL_ERROR: 'An internal error occurred',
  NETWORK_ERROR: 'Network error, please try again',
  RATE_LIMIT_EXCEEDED: 'Too many requests, please try again later',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  // Authentication
  LOGIN_SUCCESS: 'Successfully logged in',
  LOGOUT_SUCCESS: 'Successfully logged out',
  REGISTER_SUCCESS: 'Account created successfully',
  
  // Profile
  PROFILE_UPDATED: 'Profile updated successfully',
  PASSWORD_CHANGED: 'Password changed successfully',
  
  // Container
  CONTAINER_CREATED: 'Container added successfully',
  CONTAINER_UPDATED: 'Container updated successfully',
  CONTAINER_DELETED: 'Container deleted successfully',
  
  // Listing
  LISTING_CREATED: 'Listing created successfully',
  LISTING_UPDATED: 'Listing updated successfully',
  LISTING_DELETED: 'Listing deleted successfully',
  
  // Request
  REQUEST_SUBMITTED: 'Request submitted successfully',
  REQUEST_APPROVED: 'Request approved successfully',
  REQUEST_REJECTED: 'Request rejected',
  REQUEST_CANCELLED: 'Request cancelled successfully',
  
  // Payment
  PAYMENT_SUCCESS: 'Payment processed successfully',
  REFUND_SUCCESS: 'Refund processed successfully',
} as const;

/**
 * Validates environment variables
 * @description Parses and validates environment variables using Zod schema
 * @param env - Environment variables object
 * @returns Validated environment configuration
 * @throws Error if validation fails
 */
export function validateEnv(env: Record<string, string | undefined>): EnvConfig {
  const result = envSchema.safeParse(env);
  
  if (!result.success) {
    const errors = result.error.errors.map(
      (error) => `${error.path.join('.')}: ${error.message}`
    ).join('\n');
    
    throw new Error(`Environment validation failed:\n${errors}`);
  }
  
  return result.data;
}

/**
 * Creates a standardized API response
 * @description Helper function to create consistent API responses
 * @param success - Whether the operation was successful
 * @param data - Response data (optional)
 * @param error - Error message (optional)
 * @param message - Success message (optional)
 * @returns Standardized API response object
 */
export function createApiResponse<T = any>({
  success,
  data,
  error,
  message,
}: {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}) {
  return {
    success,
    ...(data !== undefined && { data }),
    ...(error && { error }),
    ...(message && { message }),
  };
}