-- Migration: Create Users table
-- Description: Tạo bảng users để quản lý thông tin người dùng thuộc các công ty
-- Author: AI Assistant
-- Date: 2025-01-06

-- Create users table
CREATE TABLE IF NOT EXISTS users (
    user_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) NOT NULL UNIQUE,
    company_id UUID NOT NULL REFERENCES companies(company_id) ON DELETE CASCADE,
    role VARCHAR(20) NOT NULL DEFAULT 'staff' CHECK (role IN ('manager', 'staff')),
    full_name VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    avatar_url TEXT,
    is_active BOOLEAN NOT NULL DEFAULT true,
    last_login_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_company_id ON users(company_id);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_users_is_active ON users(is_active);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments
COMMENT ON TABLE users IS 'Bang quan ly thong tin nguoi dung thuoc cac cong ty';
COMMENT ON COLUMN users.user_id IS 'ID duy nhat cua nguoi dung';
COMMENT ON COLUMN users.email IS 'Email dang nhap (duy nhat)';
COMMENT ON COLUMN users.company_id IS 'ID cong ty ma nguoi dung thuoc ve';
COMMENT ON COLUMN users.role IS 'Vai tro trong cong ty: manager, staff';
COMMENT ON COLUMN users.full_name IS 'Ho va ten day du';
COMMENT ON COLUMN users.is_active IS 'Trang thai hoat dong cua tai khoan';