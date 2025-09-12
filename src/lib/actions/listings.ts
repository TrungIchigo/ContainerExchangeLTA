'use server';

import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

/**
 * Fetch listing data by ID using direct PostgreSQL connection
 * @param id - The listing ID to fetch
 * @returns Promise<any> - The listing data with company and seller info
 */
export async function getListingById(id: string) {
  try {
    const client = await pool.connect();
    
    const query = `
      SELECT 
        cl.*,
        c.company_id,
        c.name as company_name,
        c.tax_code,
        c.kyc_status,
        c.address as company_address,
        c.phone as company_phone,
        c.email as company_email,
        c.website as company_website,
        c.business_license,
        c.created_at as company_created_at,
        s.id as seller_id,
        s.company as seller_company,
        s.email as seller_email,
        s.phone as seller_phone,
        s.location as seller_location,
        s.verified as seller_verified,
        s.rating as seller_rating,
        s.total_reviews as seller_total_reviews
      FROM container_listings cl
      LEFT JOIN companies c ON cl.company_id = c.company_id
      LEFT JOIN sellers s ON cl.seller_id = s.id
      WHERE cl.listing_id = $1
    `;
    
    const result = await client.query(query, [id]);
    client.release();
    
    if (result.rows.length === 0) {
      return null;
    }
    
    const row = result.rows[0];
    
    // Transform the flat result into nested structure similar to Supabase
    return {
      ...row,
      companies: row.company_id ? {
        id: row.company_id,
        company_name: row.company_name,
        tax_code: row.tax_code,
        kyc_status: row.kyc_status,
        address: row.company_address,
        phone: row.company_phone,
        email: row.company_email,
        website: row.company_website,
        business_license: row.business_license,
        created_at: row.company_created_at,
      } : null,
      sellers: row.seller_id ? {
        id: row.seller_id,
        company: row.seller_company,
        email: row.seller_email,
        phone: row.seller_phone,
        location: row.seller_location,
        verified: row.seller_verified,
        rating: row.seller_rating,
        total_reviews: row.seller_total_reviews,
      } : null,
    };
  } catch (error) {
    console.error('Error fetching listing:', error);
    throw error;
  }
}