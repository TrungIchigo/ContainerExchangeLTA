-- Migration: Create Transactions table
-- Description: Tạo bảng transactions để quản lý các giao dịch mua bán container
-- Author: AI Assistant
-- Date: 2025-01-06

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
    transaction_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID NOT NULL REFERENCES listings(listing_id) ON DELETE CASCADE,
    buyer_company_id UUID NOT NULL REFERENCES companies(company_id) ON DELETE CASCADE,
    seller_company_id UUID NOT NULL REFERENCES companies(company_id) ON DELETE CASCADE,
    initiated_by_user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL CHECK (quantity > 0),
    unit_price DECIMAL(12,2) NOT NULL CHECK (unit_price > 0),
    total_amount DECIMAL(12,2) NOT NULL CHECK (total_amount > 0),
    currency VARCHAR(3) NOT NULL DEFAULT 'USD',
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN (
        'pending', 'accepted', 'rejected', 'in_progress', 
        'completed', 'cancelled', 'disputed', 'refunded'
    )),
    escrow_status VARCHAR(20) NOT NULL DEFAULT 'not_started' CHECK (escrow_status IN (
        'not_started', 'funds_deposited', 'goods_shipped', 
        'goods_received', 'funds_released', 'dispute_raised', 'refunded'
    )),
    payment_method VARCHAR(50),
    payment_terms TEXT,
    delivery_terms TEXT,
    delivery_address TEXT,
    delivery_date DATE,
    inspection_period_days INTEGER DEFAULT 7,
    inspection_status VARCHAR(20) DEFAULT 'pending' CHECK (inspection_status IN (
        'pending', 'approved', 'rejected', 'waived'
    )),
    contract_documents JSONB, -- Array of contract document URLs
    shipping_documents JSONB, -- Array of shipping document URLs
    notes TEXT,
    dispute_reason TEXT,
    dispute_resolution TEXT,
    escrow_account_id VARCHAR(100), -- External escrow service reference
    commission_rate DECIMAL(5,4) DEFAULT 0.025, -- Platform commission (2.5%)
    commission_amount DECIMAL(12,2),
    seller_rating INTEGER CHECK (seller_rating >= 1 AND seller_rating <= 5),
    buyer_rating INTEGER CHECK (buyer_rating >= 1 AND buyer_rating <= 5),
    seller_feedback TEXT,
    buyer_feedback TEXT,
    completed_at TIMESTAMPTZ,
    cancelled_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_transactions_listing ON transactions(listing_id);
CREATE INDEX IF NOT EXISTS idx_transactions_buyer_company ON transactions(buyer_company_id);
CREATE INDEX IF NOT EXISTS idx_transactions_seller_company ON transactions(seller_company_id);
CREATE INDEX IF NOT EXISTS idx_transactions_initiated_by_user ON transactions(initiated_by_user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_status ON transactions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_escrow_status ON transactions(escrow_status);
CREATE INDEX IF NOT EXISTS idx_transactions_created_at ON transactions(created_at);
CREATE INDEX IF NOT EXISTS idx_transactions_completed_at ON transactions(completed_at);

-- Create composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_transactions_status_escrow ON transactions(status, escrow_status);
CREATE INDEX IF NOT EXISTS idx_transactions_buyer_status ON transactions(buyer_company_id, status);
CREATE INDEX IF NOT EXISTS idx_transactions_seller_status ON transactions(seller_company_id, status);

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_transactions_updated_at
    BEFORE UPDATE ON transactions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Create trigger to calculate commission amount
CREATE OR REPLACE FUNCTION calculate_commission()
RETURNS TRIGGER AS $$
BEGIN
    NEW.commission_amount = NEW.total_amount * NEW.commission_rate;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER calculate_transaction_commission
    BEFORE INSERT OR UPDATE ON transactions
    FOR EACH ROW
    EXECUTE FUNCTION calculate_commission();

-- Add constraint to ensure buyer and seller are different
ALTER TABLE transactions ADD CONSTRAINT check_different_companies 
    CHECK (buyer_company_id != seller_company_id);

-- Add constraint to ensure total_amount = quantity * unit_price
ALTER TABLE transactions ADD CONSTRAINT check_total_amount 
    CHECK (total_amount = quantity * unit_price);

-- Add comments
COMMENT ON TABLE transactions IS 'Bang quan ly cac giao dich mua ban container';
COMMENT ON COLUMN transactions.transaction_id IS 'ID duy nhat cua giao dich';
COMMENT ON COLUMN transactions.listing_id IS 'ID tin dang lien quan';
COMMENT ON COLUMN transactions.buyer_company_id IS 'ID cong ty mua';
COMMENT ON COLUMN transactions.seller_company_id IS 'ID cong ty ban';
COMMENT ON COLUMN transactions.status IS 'Trang thai giao dich';
COMMENT ON COLUMN transactions.escrow_status IS 'Trang thai ky quy (escrow)';
COMMENT ON COLUMN transactions.commission_rate IS 'Ty le hoa hong nen tang';
COMMENT ON COLUMN transactions.commission_amount IS 'So tien hoa hong (tu dong tinh)';