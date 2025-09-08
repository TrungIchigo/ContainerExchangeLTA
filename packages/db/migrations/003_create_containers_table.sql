-- Migration: Create Containers table
-- Description: Tạo bảng containers để quản lý thông tin chi tiết từng container vật lý
-- Author: AI Assistant
-- Date: 2025-01-06

-- Create containers table
CREATE TABLE IF NOT EXISTS containers (
    container_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    container_number VARCHAR(11) NOT NULL UNIQUE, -- ISO 6346 standard
    type VARCHAR(20) NOT NULL CHECK (type IN ('dry', 'reefer', 'open_top', 'flat_rack', 'tank')),
    size VARCHAR(10) NOT NULL CHECK (size IN ('20ft', '40ft', '40ft_hc', '45ft')),
    condition VARCHAR(20) NOT NULL DEFAULT 'good' CHECK (condition IN ('excellent', 'good', 'fair', 'poor', 'damaged')),
    location TEXT,
    depot_location VARCHAR(255),
    owner_company_id UUID NOT NULL REFERENCES companies(company_id) ON DELETE CASCADE,
    manufacture_year INTEGER,
    last_inspection_date DATE,
    next_inspection_date DATE,
    csc_plate_expiry DATE,
    tare_weight DECIMAL(8,2), -- in kg
    max_payload DECIMAL(8,2), -- in kg
    cubic_capacity DECIMAL(8,2), -- in cubic meters
    door_type VARCHAR(50),
    floor_type VARCHAR(50),
    status VARCHAR(20) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'reserved', 'sold', 'in_transit', 'maintenance')),
    notes TEXT,
    images JSONB, -- Array of image URLs
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_containers_number ON containers(container_number);
CREATE INDEX IF NOT EXISTS idx_containers_owner_company ON containers(owner_company_id);
CREATE INDEX IF NOT EXISTS idx_containers_type ON containers(type);
CREATE INDEX IF NOT EXISTS idx_containers_size ON containers(size);
CREATE INDEX IF NOT EXISTS idx_containers_condition ON containers(condition);
CREATE INDEX IF NOT EXISTS idx_containers_status ON containers(status);
CREATE INDEX IF NOT EXISTS idx_containers_location ON containers(location);
CREATE INDEX IF NOT EXISTS idx_containers_created_at ON containers(created_at);

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_containers_updated_at
    BEFORE UPDATE ON containers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Add comments
COMMENT ON TABLE containers IS 'Bảng quản lý thông tin chi tiết từng container vật lý';
COMMENT ON COLUMN containers.container_id IS 'ID duy nhất của container';
COMMENT ON COLUMN containers.container_number IS 'Số container theo chuẩn ISO 6346 (duy nhất)';
COMMENT ON COLUMN containers.type IS 'Loại container: dry, reefer, open_top, flat_rack, tank';
COMMENT ON COLUMN containers.size IS 'Kích thước container: 20ft, 40ft, 40ft_hc, 45ft';
COMMENT ON COLUMN containers.condition IS 'Tình trạng container: excellent, good, fair, poor, damaged';
COMMENT ON COLUMN containers.owner_company_id IS 'ID công ty sở hữu container';
COMMENT ON COLUMN containers.status IS 'Trạng thái: available, reserved, sold, in_transit, maintenance';