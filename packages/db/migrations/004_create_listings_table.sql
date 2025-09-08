-- Migration: Create Listings table
-- Description: Tạo bảng listings để quản lý các tin đăng bán container (khác biệt với container vật lý)
-- Author: AI Assistant
-- Date: 2025-01-06

-- Create listings table
CREATE TABLE IF NOT EXISTS listings (
    listing_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    seller_company_id UUID NOT NULL REFERENCES companies(company_id) ON DELETE CASCADE,
    created_by_user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    container_type VARCHAR(20) NOT NULL CHECK (container_type IN ('dry', 'reefer', 'open_top', 'flat_rack', 'tank')),
    container_size VARCHAR(10) NOT NULL CHECK (container_size IN ('20ft', '40ft', '40ft_hc', '45ft')),
    condition VARCHAR(20) NOT NULL CHECK (condition IN ('excellent', 'good', 'fair', 'poor', 'damaged')),
    quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
    price_per_unit DECIMAL(12,2) NOT NULL CHECK (price_per_unit > 0),
    currency VARCHAR(3) NOT NULL DEFAULT 'USD',
    location TEXT NOT NULL,
    depot_location VARCHAR(255),
    available_from DATE,
    available_until DATE,
    min_order_quantity INTEGER DEFAULT 1 CHECK (min_order_quantity > 0),
    max_order_quantity INTEGER,
    payment_terms TEXT,
    delivery_terms TEXT,
    inspection_allowed BOOLEAN DEFAULT true,
    images JSONB, -- Array of image URLs
    specifications JSONB, -- Additional technical specs
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('draft', 'active', 'paused', 'sold', 'expired', 'cancelled')),
    featured BOOLEAN DEFAULT false,
    views_count INTEGER DEFAULT 0,
    inquiries_count INTEGER DEFAULT 0,
    expires_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_listings_seller_company ON listings(seller_company_id);
CREATE INDEX IF NOT EXISTS idx_listings_created_by_user ON listings(created_by_user_id);
CREATE INDEX IF NOT EXISTS idx_listings_container_type ON listings(container_type);
CREATE INDEX IF NOT EXISTS idx_listings_container_size ON listings(container_size);
CREATE INDEX IF NOT EXISTS idx_listings_condition ON listings(condition);
CREATE INDEX IF NOT EXISTS idx_listings_status ON listings(status);
CREATE INDEX IF NOT EXISTS idx_listings_location ON listings(location);
CREATE INDEX IF NOT EXISTS idx_listings_price ON listings(price_per_unit);
CREATE INDEX IF NOT EXISTS idx_listings_featured ON listings(featured);
CREATE INDEX IF NOT EXISTS idx_listings_created_at ON listings(created_at);
CREATE INDEX IF NOT EXISTS idx_listings_expires_at ON listings(expires_at);

-- Create composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_listings_type_size_condition ON listings(container_type, container_size, condition);
CREATE INDEX IF NOT EXISTS idx_listings_status_featured ON listings(status, featured);

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_listings_updated_at
    BEFORE UPDATE ON listings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add constraint to ensure max_order_quantity >= min_order_quantity
ALTER TABLE listings ADD CONSTRAINT check_order_quantities 
    CHECK (max_order_quantity IS NULL OR max_order_quantity >= min_order_quantity);

-- Add comments
COMMENT ON TABLE listings IS 'Bang quan ly cac tin dang ban container (khac biet voi container vat ly)';
COMMENT ON COLUMN listings.listing_id IS 'ID duy nhat cua tin dang';
COMMENT ON COLUMN listings.seller_company_id IS 'ID cong ty dang ban';
COMMENT ON COLUMN listings.created_by_user_id IS 'ID nguoi dung tao tin dang';
COMMENT ON COLUMN listings.quantity IS 'So luong container co san';
COMMENT ON COLUMN listings.price_per_unit IS 'Gia moi container';
COMMENT ON COLUMN listings.status IS 'Trang thai: draft, active, paused, sold, expired, cancelled';
COMMENT ON COLUMN listings.featured IS 'Tin dang noi bat (co the tinh phi)';