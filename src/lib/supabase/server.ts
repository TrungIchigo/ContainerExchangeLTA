import { createServerComponentClient } from '../supabase';

/**
 * Creates a Supabase client for server-side usage
 * This is a wrapper around createServerComponentClient for compatibility
 */
export const createClient = async () => {
  return await createServerComponentClient();
};

// Re-export the type for convenience
export type { Database } from '../supabase';