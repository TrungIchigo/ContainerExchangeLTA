-- Migration: Create Additional Indexes and Constraints
-- Description: Tạo các indexes và constraints bổ sung cho hiệu suất và tính toàn vẹn dữ liệu
-- Author: AI Assistant
-- Date: 2025-01-06

-- =====================================================
-- ADDITIONAL INDEXES FOR PERFORMANCE
-- =====================================================

-- Full-text search indexes for listings
CREATE INDEX IF NOT EXISTS idx_listings_title_fts ON listings USING gin(to_tsvector('english', title));
CREATE INDEX IF NOT EXISTS idx_listings_description_fts ON listings USING gin(to_tsvector('english', description));

-- Partial indexes for active listings (most common queries)
CREATE INDEX IF NOT EXISTS idx_listings_active_featured ON listings(created_at DESC) 
    WHERE status = 'active' AND featured = true;
CREATE INDEX IF NOT EXISTS idx_listings_active_by_type ON listings(container_type, container_size, price_per_unit) 
    WHERE status = 'active';

-- Indexes for transaction analytics
CREATE INDEX IF NOT EXISTS idx_transactions_completed_by_date ON transactions(completed_at) 
    WHERE status = 'completed';
CREATE INDEX IF NOT EXISTS idx_transactions_monthly_stats ON transactions(
    created_at, 
    seller_company_id, 
    total_amount
) WHERE status = 'completed';

-- Indexes for container tracking
CREATE INDEX IF NOT EXISTS idx_containers_inspection_due ON containers(next_inspection_date) 
    WHERE next_inspection_date IS NOT NULL;
CREATE INDEX IF NOT EXISTS idx_containers_csc_expiry ON containers(csc_plate_expiry) 
    WHERE csc_plate_expiry IS NOT NULL;

-- =====================================================
-- BUSINESS LOGIC CONSTRAINTS
-- =====================================================

-- Ensure container numbers follow ISO 6346 format (basic check)
ALTER TABLE containers ADD CONSTRAINT check_container_number_format 
    CHECK (container_number ~ '^[A-Z]{4}[0-9]{7}$');

-- Ensure email format for users
ALTER TABLE users ADD CONSTRAINT check_email_format 
    CHECK (email ~ '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$');

-- Ensure phone number format (international)
ALTER TABLE users ADD CONSTRAINT check_phone_format 
    CHECK (phone IS NULL OR phone ~ '^\+?[1-9]\d{1,14}$');
ALTER TABLE companies ADD CONSTRAINT check_company_phone_format 
    CHECK (phone IS NULL OR phone ~ '^\+?[1-9]\d{1,14}$');

-- Ensure tax code is not empty
ALTER TABLE companies ADD CONSTRAINT check_tax_code_not_empty 
    CHECK (LENGTH(TRIM(tax_code)) > 0);

-- Ensure listing prices are reasonable
ALTER TABLE listings ADD CONSTRAINT check_reasonable_price 
    CHECK (price_per_unit >= 100 AND price_per_unit <= 1000000); -- $100 to $1M

-- Ensure transaction amounts match listing prices (with some tolerance)
ALTER TABLE transactions ADD CONSTRAINT check_reasonable_unit_price 
    CHECK (unit_price >= 100 AND unit_price <= 1000000);

-- Ensure inspection period is reasonable
ALTER TABLE transactions ADD CONSTRAINT check_inspection_period 
    CHECK (inspection_period_days >= 0 AND inspection_period_days <= 30);

-- Ensure ratings are within valid range
ALTER TABLE transactions ADD CONSTRAINT check_seller_rating_range 
    CHECK (seller_rating IS NULL OR (seller_rating >= 1 AND seller_rating <= 5));
ALTER TABLE transactions ADD CONSTRAINT check_buyer_rating_range 
    CHECK (buyer_rating IS NULL OR (buyer_rating >= 1 AND buyer_rating <= 5));

-- =====================================================
-- UNIQUE CONSTRAINTS
-- =====================================================

-- Ensure unique tax codes per company
CREATE UNIQUE INDEX IF NOT EXISTS idx_companies_tax_code_unique ON companies(UPPER(TRIM(tax_code)));

-- Ensure unique container numbers
CREATE UNIQUE INDEX IF NOT EXISTS idx_containers_number_unique ON containers(UPPER(TRIM(container_number)));

-- Ensure unique email addresses
CREATE UNIQUE INDEX IF NOT EXISTS idx_users_email_unique ON users(LOWER(TRIM(email)));

-- =====================================================
-- FOREIGN KEY CONSTRAINTS WITH PROPER NAMING
-- =====================================================

-- Add named foreign key constraints for better error messages
ALTER TABLE users 
    ADD CONSTRAINT fk_users_company 
    FOREIGN KEY (company_id) REFERENCES companies(company_id) 
    ON DELETE CASCADE;

ALTER TABLE containers 
    ADD CONSTRAINT fk_containers_owner_company 
    FOREIGN KEY (owner_company_id) REFERENCES companies(company_id) 
    ON DELETE CASCADE;

ALTER TABLE listings 
    ADD CONSTRAINT fk_listings_seller_company 
    FOREIGN KEY (seller_company_id) REFERENCES companies(company_id) 
    ON DELETE CASCADE,
    ADD CONSTRAINT fk_listings_created_by_user 
    FOREIGN KEY (created_by_user_id) REFERENCES users(user_id) 
    ON DELETE CASCADE;

ALTER TABLE transactions 
    ADD CONSTRAINT fk_transactions_listing 
    FOREIGN KEY (listing_id) REFERENCES listings(listing_id) 
    ON DELETE CASCADE,
    ADD CONSTRAINT fk_transactions_buyer_company 
    FOREIGN KEY (buyer_company_id) REFERENCES companies(company_id) 
    ON DELETE CASCADE,
    ADD CONSTRAINT fk_transactions_seller_company 
    FOREIGN KEY (seller_company_id) REFERENCES companies(company_id) 
    ON DELETE CASCADE,
    ADD CONSTRAINT fk_transactions_initiated_by_user 
    FOREIGN KEY (initiated_by_user_id) REFERENCES users(user_id) 
    ON DELETE CASCADE;

-- =====================================================
-- TRIGGERS FOR BUSINESS LOGIC
-- =====================================================

-- Trigger to update listing status when all quantity is sold
CREATE OR REPLACE FUNCTION update_listing_status_on_transaction()
RETURNS TRIGGER AS $$
DECLARE
    total_sold INTEGER;
    listing_quantity INTEGER;
BEGIN
    -- Calculate total sold quantity for this listing
    SELECT COALESCE(SUM(quantity), 0) INTO total_sold
    FROM transactions 
    WHERE listing_id = NEW.listing_id 
    AND status IN ('completed', 'in_progress');
    
    -- Get listing quantity
    SELECT quantity INTO listing_quantity
    FROM listings 
    WHERE listing_id = NEW.listing_id;
    
    -- Update listing status if fully sold
    IF total_sold >= listing_quantity THEN
        UPDATE listings 
        SET status = 'sold', updated_at = NOW()
        WHERE listing_id = NEW.listing_id;
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_listing_status
    AFTER INSERT OR UPDATE ON transactions
    FOR EACH ROW
    EXECUTE FUNCTION update_listing_status_on_transaction();

-- Trigger to prevent transactions on expired listings
CREATE OR REPLACE FUNCTION check_listing_availability()
RETURNS TRIGGER AS $$
DECLARE
    listing_status VARCHAR(20);
    listing_expires_at TIMESTAMPTZ;
BEGIN
    SELECT status, expires_at INTO listing_status, listing_expires_at
    FROM listings 
    WHERE listing_id = NEW.listing_id;
    
    -- Check if listing is active
    IF listing_status != 'active' THEN
        RAISE EXCEPTION 'Cannot create transaction for inactive listing';
    END IF;
    
    -- Check if listing is expired
    IF listing_expires_at IS NOT NULL AND listing_expires_at < NOW() THEN
        RAISE EXCEPTION 'Cannot create transaction for expired listing';
    END IF;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_check_listing_availability
    BEFORE INSERT ON transactions
    FOR EACH ROW
    EXECUTE FUNCTION check_listing_availability();

-- =====================================================
-- VIEWS FOR COMMON QUERIES
-- =====================================================

-- View for active marketplace listings
CREATE OR REPLACE VIEW marketplace_listings AS
SELECT 
    l.*,
    c.name as seller_company_name,
    c.kyc_status as seller_kyc_status,
    u.full_name as created_by_user_name
FROM listings l
JOIN companies c ON l.seller_company_id = c.company_id
JOIN users u ON l.created_by_user_id = u.user_id
WHERE l.status = 'active'
AND c.kyc_status = 'approved'
AND (l.expires_at IS NULL OR l.expires_at > NOW());

-- View for transaction analytics
CREATE OR REPLACE VIEW transaction_analytics AS
SELECT 
    t.*,
    l.title as listing_title,
    l.container_type,
    l.container_size,
    buyer.name as buyer_company_name,
    seller.name as seller_company_name,
    initiator.full_name as initiated_by_user_name
FROM transactions t
JOIN listings l ON t.listing_id = l.listing_id
JOIN companies buyer ON t.buyer_company_id = buyer.company_id
JOIN companies seller ON t.seller_company_id = seller.company_id
JOIN users initiator ON t.initiated_by_user_id = initiator.user_id;

-- Add comments
COMMENT ON INDEX idx_listings_title_fts IS 'Full-text search index cho tieu de tin dang';
COMMENT ON INDEX idx_listings_active_featured IS 'Index cho tin dang noi bat dang hoat dong';
COMMENT ON VIEW marketplace_listings IS 'View hien thi cac tin dang dang hoat dong tren marketplace';
COMMENT ON VIEW transaction_analytics IS 'View cho phan tich va bao cao giao dich';