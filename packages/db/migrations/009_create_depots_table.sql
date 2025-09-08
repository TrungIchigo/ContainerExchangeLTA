-- Migration: Create Depots table
-- Description: Tạo bảng depots để quản lý thông tin các depot/kho bãi container
-- Author: AI Assistant
-- Date: 2025-01-06

-- Create depots table
CREATE TABLE IF NOT EXISTS depots (
    depot_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    depot_code VARCHAR(20) NOT NULL UNIQUE, -- Mã depot (VD: VNSGN001, VNHPH002)
    name VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    city VARCHAR(100) NOT NULL,
    state_province VARCHAR(100),
    country VARCHAR(100) NOT NULL DEFAULT 'Vietnam',
    postal_code VARCHAR(20),
    latitude DECIMAL(10, 8), -- GPS coordinates
    longitude DECIMAL(11, 8),
    contact_phone VARCHAR(20),
    contact_email VARCHAR(255),
    operating_hours JSONB, -- {"monday": "08:00-17:00", "tuesday": "08:00-17:00", ...}
    services JSONB, -- Array of services: ["storage", "inspection", "repair", "cleaning"]
    capacity_info JSONB, -- {"total_slots": 1000, "available_slots": 850, "container_types": ["20ft", "40ft"]}
    facilities JSONB, -- Array of facilities: ["crane", "forklift", "weighbridge", "reefer_plugs"]
    pricing_info JSONB, -- {"storage_per_day": 5.00, "handling_fee": 25.00, "currency": "USD"}
    status VARCHAR(20) NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'maintenance')),
    is_verified BOOLEAN DEFAULT false, -- Depot đã được xác minh
    verification_date TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_depots_code ON depots(depot_code);
CREATE INDEX IF NOT EXISTS idx_depots_city ON depots(city);
CREATE INDEX IF NOT EXISTS idx_depots_country ON depots(country);
CREATE INDEX IF NOT EXISTS idx_depots_status ON depots(status);
CREATE INDEX IF NOT EXISTS idx_depots_verified ON depots(is_verified);
CREATE INDEX IF NOT EXISTS idx_depots_location ON depots(latitude, longitude); -- For geo queries
CREATE INDEX IF NOT EXISTS idx_depots_name ON depots USING gin(to_tsvector('english', name)); -- Full-text search

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_depots_updated_at
    BEFORE UPDATE ON depots
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add some sample depot data for Vietnam
INSERT INTO depots (depot_code, name, address, city, country, latitude, longitude, contact_phone, contact_email, services, facilities, status, is_verified) VALUES
('VNSGN001', 'Saigon Container Terminal', '128 Nguyen Tat Thanh, Ward 13, District 4', 'Ho Chi Minh City', 'Vietnam', 10.7769, 106.7009, '+84-28-3825-1234', 'info@sct.vn', '["storage", "inspection", "repair", "cleaning"]', '["crane", "forklift", "weighbridge", "reefer_plugs"]', 'active', true),
('VNHPH001', 'Hai Phong Container Terminal', 'Dinh Vu Port, Hai An District', 'Hai Phong', 'Vietnam', 20.8525, 106.7037, '+84-225-3831-234', 'contact@hpct.vn', '["storage", "inspection", "repair"]', '["crane", "forklift", "weighbridge"]', 'active', true),
('VNDNG001', 'Da Nang Container Depot', 'Tien Sa Port, Hai Chau District', 'Da Nang', 'Vietnam', 16.0678, 108.2208, '+84-236-3822-345', 'info@dncd.vn', '["storage", "inspection"]', '["forklift", "weighbridge"]', 'active', true)
ON CONFLICT (depot_code) DO NOTHING;

-- Add comments
COMMENT ON TABLE depots IS 'Bảng quản lý thông tin các depot/kho bãi container';
COMMENT ON COLUMN depots.depot_id IS 'ID duy nhất của depot';
COMMENT ON COLUMN depots.depot_code IS 'Mã depot (VD: VNSGN001, VNHPH002)';
COMMENT ON COLUMN depots.name IS 'Tên depot';
COMMENT ON COLUMN depots.operating_hours IS 'Giờ hoạt động theo từng ngày trong tuần';
COMMENT ON COLUMN depots.services IS 'Các dịch vụ có sẵn: storage, inspection, repair, cleaning';
COMMENT ON COLUMN depots.facilities IS 'Các thiết bị có sẵn: crane, forklift, weighbridge, reefer_plugs';
COMMENT ON COLUMN depots.is_verified IS 'Depot đã được xác minh bởi admin';