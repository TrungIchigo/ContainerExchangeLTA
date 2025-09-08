-- Migration: Create Companies table
-- Description: Tạo bảng companies để quản lý thông tin công ty và KYC
-- Author: AI Assistant
-- Date: 2025-01-06

-- Create companies table
CREATE TABLE IF NOT EXISTS companies (
    company_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(255) NOT NULL,
    tax_code VARCHAR(50) NOT NULL UNIQUE,
    kyc_status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (kyc_status IN ('pending', 'in_review', 'approved', 'rejected')),
    kyc_documents JSONB,
    address TEXT,
    phone VARCHAR(20),
    email VARCHAR(255),
    website VARCHAR(255),
    business_license VARCHAR(100),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_companies_tax_code ON companies(tax_code);
CREATE INDEX IF NOT EXISTS idx_companies_kyc_status ON companies(kyc_status);
CREATE INDEX IF NOT EXISTS idx_companies_created_at ON companies(created_at);

-- Create trigger to automatically update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_companies_updated_at
    BEFORE UPDATE ON companies
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments
COMMENT ON TABLE companies IS 'Bảng quản lý thông tin công ty và trạng thái KYC';
COMMENT ON COLUMN companies.company_id IS 'ID duy nhất của công ty';
COMMENT ON COLUMN companies.name IS 'Tên công ty';
COMMENT ON COLUMN companies.tax_code IS 'Mã số thuế (duy nhất)';
COMMENT ON COLUMN companies.kyc_status IS 'Trạng thái KYC: pending, in_review, approved, rejected';
COMMENT ON COLUMN companies.kyc_documents IS 'Tài liệu KYC dạng JSON';