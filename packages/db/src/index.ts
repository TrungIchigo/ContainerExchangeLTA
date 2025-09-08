import { createClient } from '@supabase/supabase-js';
import type { Database } from './types/database';
import { validateEnv } from '@icontainer/config';

// Re-export types
export type { Database } from './types/database';
export type SupabaseClient = ReturnType<typeof createClient<Database>>;

/**
 * Creates a Supabase client for server-side operations
 * @description Creates a Supabase client with service role key for admin operations
 * @param env - Environment variables
 * @returns Supabase client instance
 */
export function createServerClient(env?: Record<string, string | undefined>) {
  const config = validateEnv(env || process.env);
  
  if (!config.SUPABASE_SERVICE_ROLE_KEY) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for server client');
  }
  
  return createClient<Database>(
    config.SUPABASE_URL,
    config.SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    }
  );
}

/**
 * Creates a Supabase client for client-side operations
 * @description Creates a Supabase client with anonymous key for public operations
 * @param supabaseUrl - Supabase project URL
 * @param supabaseAnonKey - Supabase anonymous key
 * @returns Supabase client instance
 */
export function createBrowserClient(
  supabaseUrl: string,
  supabaseAnonKey: string
) {
  return createClient<Database>(supabaseUrl, supabaseAnonKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: true,
    },
  });
}

/**
 * Database utility functions
 */
export const dbUtils = {
  /**
   * Handles Supabase errors and converts them to user-friendly messages
   * @description Processes Supabase errors and returns standardized error messages
   * @param error - Supabase error object
   * @returns User-friendly error message
   */
  handleError(error: any): string {
    if (!error) return 'An unknown error occurred';
    
    // Handle specific Supabase error codes
    switch (error.code) {
      case 'PGRST116':
        return 'Record not found';
      case 'PGRST301':
        return 'Duplicate record';
      case '23505':
        return 'This record already exists';
      case '23503':
        return 'Referenced record does not exist';
      case '42501':
        return 'Permission denied';
      default:
        return error.message || 'Database operation failed';
    }
  },
  
  /**
   * Creates a pagination query
   * @description Adds pagination parameters to a Supabase query
   * @param query - Supabase query builder
   * @param page - Page number (1-based)
   * @param limit - Items per page
   * @returns Modified query with pagination
   */
  paginate<T>(query: any, page: number = 1, limit: number = 20) {
    const from = (page - 1) * limit;
    const to = from + limit - 1;
    
    return query.range(from, to);
  },
  
  /**
   * Builds a search query with filters
   * @description Creates a filtered query based on search parameters
   * @param query - Base Supabase query
   * @param filters - Filter object
   * @returns Modified query with filters applied
   */
  applyFilters<T>(query: any, filters: Record<string, any>) {
    let filteredQuery = query;
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        if (Array.isArray(value)) {
          filteredQuery = filteredQuery.in(key, value);
        } else if (typeof value === 'string' && value.includes('%')) {
          filteredQuery = filteredQuery.ilike(key, value);
        } else {
          filteredQuery = filteredQuery.eq(key, value);
        }
      }
    });
    
    return filteredQuery;
  },
  
  /**
   * Applies sorting to a query
   * @description Adds ordering to a Supabase query
   * @param query - Supabase query builder
   * @param sortField - Field to sort by
   * @param sortDirection - Sort direction ('asc' or 'desc')
   * @returns Modified query with sorting
   */
  applySorting<T>(
    query: any,
    sortField: string = 'created_at',
    sortDirection: 'asc' | 'desc' = 'desc'
  ) {
    return query.order(sortField, { ascending: sortDirection === 'asc' });
  },
};

/**
 * Database table names
 */
export const TABLES = {
  USERS: 'users',
  CONTAINERS: 'containers',
  CONTAINER_LISTINGS: 'container_listings',
  CONTAINER_REQUESTS: 'container_requests',
  TRANSACTIONS: 'transactions',
  LOCATIONS: 'locations',
  USER_PROFILES: 'user_profiles',
} as const;

/**
 * Database views
 */
export const VIEWS = {
  ACTIVE_LISTINGS: 'active_listings_view',
  USER_DASHBOARD: 'user_dashboard_view',
  TRANSACTION_HISTORY: 'transaction_history_view',
} as const;

/**
 * Database functions
 */
export const FUNCTIONS = {
  SEARCH_LISTINGS: 'search_listings',
  CALCULATE_RENTAL_COST: 'calculate_rental_cost',
  UPDATE_LISTING_STATUS: 'update_listing_status',
} as const;