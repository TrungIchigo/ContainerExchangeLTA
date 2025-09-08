-- Migration: Create Listing Containers table
-- Description: Tạo bảng listing_containers để liên kết listings với containers cụ thể
-- Author: AI Assistant
-- Date: 2025-01-06

-- Create listing_containers table
CREATE TABLE IF NOT EXISTS listing_containers (
    listing_container_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    listing_id UUID NOT NULL REFERENCES listings(listing_id) ON DELETE CASCADE,
    container_id UUID NOT NULL REFERENCES containers(container_id) ON DELETE CASCADE,
    serial_number VARCHAR(50), -- Optional serial number for tracking
    status VARCHAR(20) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold')),
    reserved_until TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    
    -- Ensure unique combination of listing and container
    UNIQUE(listing_id, container_id)
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_listing_containers_listing ON listing_containers(listing_id);
CREATE INDEX IF NOT EXISTS idx_listing_containers_container ON listing_containers(container_id);
CREATE INDEX IF NOT EXISTS idx_listing_containers_status ON listing_containers(status);
CREATE INDEX IF NOT EXISTS idx_listing_containers_serial ON listing_containers(serial_number);
CREATE INDEX IF NOT EXISTS idx_listing_containers_reserved_until ON listing_containers(reserved_until);

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_listing_containers_updated_at
    BEFORE UPDATE ON listing_containers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments
COMMENT ON TABLE listing_containers IS 'Bảng liên kết listings với containers cụ thể';
COMMENT ON COLUMN listing_containers.listing_container_id IS 'ID duy nhất của liên kết listing-container';
COMMENT ON COLUMN listing_containers.listing_id IS 'ID của listing';
COMMENT ON COLUMN listing_containers.container_id IS 'ID của container cụ thể';
COMMENT ON COLUMN listing_containers.serial_number IS 'Số serial tùy chọn để theo dõi';
COMMENT ON COLUMN listing_containers.status IS 'Trạng thái: available, reserved, sold';
COMMENT ON COLUMN listing_containers.reserved_until IS 'Thời gian hết hạn đặt chỗ';