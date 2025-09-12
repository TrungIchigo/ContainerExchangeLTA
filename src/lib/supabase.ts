import { createClient } from '@supabase/supabase-js';
import { createBrowserClient, createServerClient } from '@supabase/ssr';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

/**
 * Creates a Supabase client for use in client-side components
 * @description Client-side Supabase client for browser usage
 * @returns Supabase client instance
 */
export const createClientComponentClient = () => {
  return createBrowserClient(supabaseUrl, supabaseAnonKey);
};

/**
 * Creates a Supabase client for use in server components
 * @description Server-side Supabase client with cookie handling
 * @returns Supabase client instance
 */
export const createServerComponentClient = async () => {
  const { cookies } = await import('next/headers');
  const cookieStore = await cookies();
  
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      get(name: string) {
        return cookieStore.get(name)?.value;
      },
    },
  });
};

/**
 * Creates a Supabase client for use in API routes
 * @description Server-side Supabase client for API routes with cookie handling
 * @param request Request object from API route
 * @param response Response object from API route
 * @returns Supabase client instance
 */
export const createRouteHandlerClient = (request: Request, response: Response) => {
  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        const cookieStore = request.headers.get('cookie') || '';
        return cookieStore.split(';').map(cookie => {
          const [name, value] = cookie.trim().split('=');
          return { name, value };
        }).filter(cookie => cookie.name && cookie.value);
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) => {
          const cookieString = `${name}=${value}; ${Object.entries(options || {}).map(([k, v]) => `${k}=${v}`).join('; ')}`;
          response.headers.append('Set-Cookie', cookieString);
        });
      },
    },
  });
};

// Legacy client for backward compatibility
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          company_name: string | null;
          phone: string | null;
          kyc_status: 'pending' | 'approved' | 'rejected' | 'requires_documents';
          user_type: 'buyer' | 'seller' | 'both';
          created_at: string;
          updated_at: string;
        };
      sellers: {
        Row: {
          id: string;
          name: string;
          company: string | null;
          email: string;
          phone: string | null;
          avatar_url: string | null;
          rating: number;
          total_reviews: number;
          verified: boolean;
          location: string;
          created_at: string;
          updated_at: string;
          // Multilingual fields
          name_en: string | null;
          name_vi: string | null;
          company_en: string | null;
          company_vi: string | null;
          location_en: string | null;
          location_vi: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          company?: string | null;
          email: string;
          phone?: string | null;
          avatar_url?: string | null;
          rating?: number;
          total_reviews?: number;
          verified?: boolean;
          location: string;
          created_at?: string;
          updated_at?: string;
          // Multilingual fields
          name_en?: string | null;
          name_vi?: string | null;
          company_en?: string | null;
          company_vi?: string | null;
          location_en?: string | null;
          location_vi?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          company?: string | null;
          email?: string;
          phone?: string | null;
          avatar_url?: string | null;
          rating?: number;
          total_reviews?: number;
          verified?: boolean;
          location?: string;
          created_at?: string;
          updated_at?: string;
          // Multilingual fields
          name_en?: string | null;
          name_vi?: string | null;
          company_en?: string | null;
          company_vi?: string | null;
          location_en?: string | null;
          location_vi?: string | null;
        };
      };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          company_name?: string | null;
          phone?: string | null;
          kyc_status?: 'pending' | 'approved' | 'rejected' | 'requires_documents';
          user_type: 'buyer' | 'seller' | 'both';
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          company_name?: string | null;
          phone?: string | null;
          kyc_status?: 'pending' | 'approved' | 'rejected' | 'requires_documents';
          user_type?: 'buyer' | 'seller' | 'both';
          created_at?: string;
          updated_at?: string;
        };
      };
      container_listings: {
        Row: {
          id: string;
          seller_id: string;
          container_number: string;
          container_type: string;
          size: '20ft' | '40ft' | '45ft';
          condition: 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';
          location: string;
          price: number;
          currency: 'USD' | 'VND';
          description: string | null;
          images: string[];
          status: 'active' | 'sold' | 'reserved' | 'inactive';
          created_at: string;
          updated_at: string;
          // Multilingual fields
          title_en: string | null;
          title_vi: string | null;
          description_en: string | null;
          description_vi: string | null;
          location_en: string | null;
          location_vi: string | null;
          depot_name_en: string | null;
          depot_name_vi: string | null;
        };
        Insert: {
          id?: string;
          seller_id: string;
          container_number: string;
          container_type: string;
          size: '20ft' | '40ft' | '45ft';
          condition: 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';
          location: string;
          price: number;
          currency?: 'USD' | 'VND';
          description?: string | null;
          images?: string[];
          status?: 'active' | 'sold' | 'reserved' | 'inactive';
          created_at?: string;
          updated_at?: string;
          // Multilingual fields
          title_en?: string | null;
          title_vi?: string | null;
          description_en?: string | null;
          description_vi?: string | null;
          location_en?: string | null;
          location_vi?: string | null;
          depot_name_en?: string | null;
          depot_name_vi?: string | null;
        };
        Update: {
          id?: string;
          seller_id?: string;
          container_number?: string;
          container_type?: string;
          size?: '20ft' | '40ft' | '45ft';
          condition?: 'new' | 'cargo_worthy' | 'wind_water_tight' | 'as_is';
          location?: string;
          price?: number;
          currency?: 'USD' | 'VND';
          description?: string | null;
          images?: string[];
          status?: 'active' | 'sold' | 'reserved' | 'inactive';
          created_at?: string;
          updated_at?: string;
          // Multilingual fields
          title_en?: string | null;
          title_vi?: string | null;
          description_en?: string | null;
          description_vi?: string | null;
          location_en?: string | null;
          location_vi?: string | null;
          depot_name_en?: string | null;
          depot_name_vi?: string | null;
        };
      };
      transactions: {
        Row: {
          id: string;
          listing_id: string;
          buyer_id: string;
          seller_id: string;
          amount: number;
          currency: 'USD' | 'VND';
          status: 'pending' | 'escrow_funded' | 'completed' | 'cancelled' | 'disputed';
          escrow_reference: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          listing_id: string;
          buyer_id: string;
          seller_id: string;
          amount: number;
          currency?: 'USD' | 'VND';
          status?: 'pending' | 'escrow_funded' | 'completed' | 'cancelled' | 'disputed';
          escrow_reference?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          listing_id?: string;
          buyer_id?: string;
          seller_id?: string;
          amount?: number;
          currency?: 'USD' | 'VND';
          status?: 'pending' | 'escrow_funded' | 'completed' | 'cancelled' | 'disputed';
          escrow_reference?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
};