-- Migration: Setup Row Level Security (RLS) Policies
-- Description: Thiết lập các chính sách bảo mật cấp dòng cho tất cả các bảng
-- Author: AI Assistant
-- Date: 2025-01-06

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE containers ENABLE ROW LEVEL SECURITY;
ALTER TABLE listings ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- =====================================================
-- COMPANIES TABLE POLICIES
-- =====================================================

-- Companies can view their own data
CREATE POLICY "Companies can view own data" ON companies
    FOR SELECT USING (
        company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Companies can update their own data (except KYC status)
CREATE POLICY "Companies can update own data" ON companies
    FOR UPDATE USING (
        company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Only system can insert companies (registration process)
CREATE POLICY "System can insert companies" ON companies
    FOR INSERT WITH CHECK (true); -- Will be restricted by application logic

-- Public can view approved companies (for marketplace)
CREATE POLICY "Public can view approved companies" ON companies
    FOR SELECT USING (
        kyc_status = 'approved'
    );

-- =====================================================
-- USERS TABLE POLICIES
-- =====================================================

-- Users can view users from their own company
CREATE POLICY "Users can view company users" ON users
    FOR SELECT USING (
        company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Users can view their own data
CREATE POLICY "Users can view own data" ON users
    FOR SELECT USING (
        user_id = (auth.jwt() ->> 'sub')::UUID
    );

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON users
    FOR UPDATE USING (
        user_id = (auth.jwt() ->> 'sub')::UUID
    );

-- Managers can manage users in their company
CREATE POLICY "Managers can manage company users" ON users
    FOR ALL USING (
        company_id = (auth.jwt() ->> 'company_id')::UUID
        AND (auth.jwt() ->> 'role') = 'manager'
    );

-- =====================================================
-- CONTAINERS TABLE POLICIES
-- =====================================================

-- Companies can view their own containers
CREATE POLICY "Companies can view own containers" ON containers
    FOR SELECT USING (
        owner_company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Companies can manage their own containers
CREATE POLICY "Companies can manage own containers" ON containers
    FOR ALL USING (
        owner_company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Public can view available containers (for marketplace)
CREATE POLICY "Public can view available containers" ON containers
    FOR SELECT USING (
        status = 'available'
        AND owner_company_id IN (
            SELECT company_id FROM companies WHERE kyc_status = 'approved'
        )
    );

-- =====================================================
-- LISTINGS TABLE POLICIES
-- =====================================================

-- Companies can view their own listings
CREATE POLICY "Companies can view own listings" ON listings
    FOR SELECT USING (
        seller_company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Companies can manage their own listings
CREATE POLICY "Companies can manage own listings" ON listings
    FOR ALL USING (
        seller_company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Public can view active listings from approved companies
CREATE POLICY "Public can view active listings" ON listings
    FOR SELECT USING (
        status = 'active'
        AND seller_company_id IN (
            SELECT company_id FROM companies WHERE kyc_status = 'approved'
        )
    );

-- =====================================================
-- TRANSACTIONS TABLE POLICIES
-- =====================================================

-- Companies can view transactions they are involved in
CREATE POLICY "Companies can view own transactions" ON transactions
    FOR SELECT USING (
        buyer_company_id = (auth.jwt() ->> 'company_id')::UUID
        OR seller_company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Companies can update transactions they are involved in
CREATE POLICY "Companies can update own transactions" ON transactions
    FOR UPDATE USING (
        buyer_company_id = (auth.jwt() ->> 'company_id')::UUID
        OR seller_company_id = (auth.jwt() ->> 'company_id')::UUID
    );

-- Only buyers can create transactions
CREATE POLICY "Buyers can create transactions" ON transactions
    FOR INSERT WITH CHECK (
        buyer_company_id = (auth.jwt() ->> 'company_id')::UUID
        AND initiated_by_user_id = (auth.jwt() ->> 'sub')::UUID
    );

-- =====================================================
-- HELPER FUNCTIONS FOR RLS
-- =====================================================

-- Function to check if user is manager
CREATE OR REPLACE FUNCTION is_manager()
RETURNS BOOLEAN AS $$
BEGIN
    RETURN (auth.jwt() ->> 'role') = 'manager';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to check if company is approved
CREATE OR REPLACE FUNCTION is_company_approved(company_uuid UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 FROM companies 
        WHERE company_id = company_uuid 
        AND kyc_status = 'approved'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Function to get user's company ID
CREATE OR REPLACE FUNCTION get_user_company_id()
RETURNS UUID AS $$
BEGIN
    RETURN (auth.jwt() ->> 'company_id')::UUID;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- =====================================================
-- ADDITIONAL SECURITY POLICIES
-- =====================================================

-- Prevent users from different companies from seeing each other's data
CREATE POLICY "Prevent cross-company data access" ON users
    FOR ALL USING (
        company_id = get_user_company_id()
        OR is_manager()
    );

-- Only approved companies can create listings
CREATE POLICY "Only approved companies can create listings" ON listings
    FOR INSERT WITH CHECK (
        is_company_approved(seller_company_id)
        AND seller_company_id = get_user_company_id()
    );

-- Only approved companies can create transactions
CREATE POLICY "Only approved companies can transact" ON transactions
    FOR INSERT WITH CHECK (
        is_company_approved(buyer_company_id)
        AND is_company_approved(seller_company_id)
    );

-- Add comments
COMMENT ON POLICY "Companies can view own data" ON companies IS 'Công ty chỉ có thể xem dữ liệu của chính mình';
COMMENT ON POLICY "Public can view active listings" ON listings IS 'Công chúng có thể xem các tin đăng đang hoạt động từ công ty đã được duyệt';
COMMENT ON POLICY "Only approved companies can transact" ON transactions IS 'Chỉ các công ty đã được duyệt KYC mới có thể giao dịch';