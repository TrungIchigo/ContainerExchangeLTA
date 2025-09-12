-- Seed data for companies, users, and listings
-- Create demo companies first
INSERT INTO companies (
  company_id,
  name,
  tax_code,
  kyc_status,
  address,
  phone,
  email,
  website
) VALUES 
('550e8400-e29b-41d4-a716-446655440001', 'Green Logistics Vietnam Co., Ltd', '0123456789', 'approved', '123 Nguyen Hue Street, District 1, Ho Chi Minh City', '+84901234567', 'info@greenlogistics.vn', 'https://greenlogistics.vn'),
('550e8400-e29b-41d4-a716-446655440002', 'Asia Container Trading JSC', '0987654321', 'approved', '456 Le Loi Boulevard, Hai Phong City', '+84912345678', 'sales@asiacontainer.com', 'https://asiacontainer.com'),
('550e8400-e29b-41d4-a716-446655440003', 'Mekong Shipping Solutions', '0111222333', 'approved', '789 Tran Hung Dao Street, Da Nang City', '+84923456789', 'contact@mekongshipping.vn', 'https://mekongshipping.vn'),
('550e8400-e29b-41d4-a716-446655440004', 'Pacific Container Services', '0444555666', 'approved', '321 Bach Dang Street, Vung Tau City', '+84934567890', 'info@pacificcontainer.com', 'https://pacificcontainer.com'),
('550e8400-e29b-41d4-a716-446655440005', 'Vietnam Reefer Specialists', '0777888999', 'approved', '654 Dong Khoi Street, Ho Chi Minh City', '+84945678901', 'sales@vnreefer.vn', 'https://vnreefer.vn')
ON CONFLICT (tax_code) DO NOTHING;

-- Create demo users
INSERT INTO users (
  user_id,
  email,
  full_name,
  phone,
  company_id,
  role,
  is_active
) VALUES 
('660e8400-e29b-41d4-a716-446655440001', 'nguyen.van.a@greenlogistics.vn', 'Nguyen Van A', '+84901234567', '550e8400-e29b-41d4-a716-446655440001', 'manager', true),
('660e8400-e29b-41d4-a716-446655440002', 'tran.thi.b@asiacontainer.com', 'Tran Thi B', '+84912345678', '550e8400-e29b-41d4-a716-446655440002', 'manager', true),
('660e8400-e29b-41d4-a716-446655440003', 'le.van.c@mekongshipping.vn', 'Le Van C', '+84923456789', '550e8400-e29b-41d4-a716-446655440003', 'manager', true),
('660e8400-e29b-41d4-a716-446655440004', 'pham.thi.d@pacificcontainer.com', 'Pham Thi D', '+84934567890', '550e8400-e29b-41d4-a716-446655440004', 'manager', true),
('660e8400-e29b-41d4-a716-446655440005', 'hoang.van.e@vnreefer.vn', 'Hoang Van E', '+84945678901', '550e8400-e29b-41d4-a716-446655440005', 'manager', true)
ON CONFLICT (email) DO NOTHING;

-- Insert demo listings for homepage
INSERT INTO listings (
  seller_company_id,
  created_by_user_id,
  title,
  description,
  container_type,
  container_size,
  condition,
  quantity,
  price_per_unit,
  currency,
  location,
  depot_location,
  available_from,
  available_until,
  min_order_quantity,
  max_order_quantity,
  payment_terms,
  delivery_terms,
  inspection_allowed,
  images,
  specifications,
  status,
  featured,
  views_count,
  inquiries_count,
  category_id,
  is_flash_deal,
  flash_deal_price,
  flash_deal_expires_at,
  port
) VALUES 
-- Dry Container Listings
(
  '550e8400-e29b-41d4-a716-446655440001',
  '660e8400-e29b-41d4-a716-446655440001',
  'Premium 20ft Dry Container - Excellent Condition',
  'High-quality 20ft dry container in excellent condition. Perfect for general cargo transportation. Recently inspected and certified.',
  'dry',
  '20ft',
  'excellent',
  50,
  2500.00,
  'USD',
  'Ho Chi Minh City, Vietnam',
  'Cat Lai Port',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '30 days',
  1,
  50,
  'T/T 30 days',
  'FOB Cat Lai Port',
  true,
  '[{"url": "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800", "alt": "20ft dry container"}]'::jsonb,
  '{"manufacturer": "CIMC", "year": 2020, "csc_valid_until": "2025-12-31"}'::jsonb,
  'active',
  true, -- featured
  156,
  12,
  'c61ba4ce-75bd-4a82-a7b2-753b1c5b3ab3', -- dry-container category
  true, -- is_flash_deal
  2200.00, -- flash_deal_price
  CURRENT_TIMESTAMP + INTERVAL '7 days', -- flash_deal_expires_at
  'Cat Lai Port'
),
(
  '550e8400-e29b-41d4-a716-446655440002',
  '660e8400-e29b-41d4-a716-446655440002',
  '40ft High Cube Dry Container - Good Condition',
  'Spacious 40ft high cube dry container suitable for oversized cargo. Well-maintained with minor wear.',
  'dry',
  '40ft_hc',
  'good',
  25,
  3800.00,
  'USD',
  'Hai Phong, Vietnam',
  'Hai Phong Port',
  CURRENT_DATE + INTERVAL '5 days',
  CURRENT_DATE + INTERVAL '45 days',
  1,
  25,
  'L/C at sight',
  'CIF worldwide',
  true,
  '[{"url": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800", "alt": "40ft high cube container"}]'::jsonb,
  '{"manufacturer": "Hyundai", "year": 2019, "csc_valid_until": "2024-08-15"}'::jsonb,
  'active',
  true, -- featured
  89,
  7,
  'c61ba4ce-75bd-4a82-a7b2-753b1c5b3ab3', -- dry-container category
  false,
  NULL,
  NULL,
  'Hai Phong Port'
),
-- Reefer Container Listings
(
  '550e8400-e29b-41d4-a716-446655440005',
  '660e8400-e29b-41d4-a716-446655440005',
  'Carrier Reefer Container 40ft - Temperature Controlled',
  'Professional grade reefer container with Carrier refrigeration unit. Perfect for frozen and chilled goods.',
  'reefer',
  '40ft',
  'excellent',
  15,
  12500.00,
  'USD',
  'Da Nang, Vietnam',
  'Tien Sa Port',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '60 days',
  1,
  15,
  'T/T advance',
  'FOB Da Nang',
  true,
  '[{"url": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800", "alt": "Reefer container"}]'::jsonb,
  '{"manufacturer": "Carrier", "year": 2021, "temp_range": "-25°C to +25°C", "power": "380V/50Hz"}'::jsonb,
  'active',
  true, -- featured
  234,
  18,
  '22665d49-d53b-4274-983a-f84328818f7c', -- reefer-container category
  true, -- is_flash_deal
  11800.00, -- flash_deal_price
  CURRENT_TIMESTAMP + INTERVAL '5 days',
  'Tien Sa Port'
),
-- Open Top Container
(
  '550e8400-e29b-41d4-a716-446655440003',
  '660e8400-e29b-41d4-a716-446655440003',
  '20ft Open Top Container - Heavy Machinery Ready',
  'Robust open top container ideal for heavy machinery and oversized cargo. Removable tarpaulin cover included.',
  'open_top',
  '20ft',
  'good',
  8,
  4200.00,
  'USD',
  'Vung Tau, Vietnam',
  'Cai Mep Port',
  CURRENT_DATE + INTERVAL '3 days',
  CURRENT_DATE + INTERVAL '40 days',
  1,
  8,
  'T/T 15 days',
  'EXW Cai Mep',
  true,
  '[{"url": "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800", "alt": "Open top container"}]'::jsonb,
  '{"manufacturer": "COSCO", "year": 2018, "max_payload": "28000kg"}'::jsonb,
  'active',
  false,
  67,
  4,
  '5b723469-ae76-4d57-9e76-db81e6a41427', -- open-top-container category
  false,
  NULL,
  NULL,
  'Cai Mep Port'
),
-- Flat Rack Container
(
  '550e8400-e29b-41d4-a716-446655440004',
  '660e8400-e29b-41d4-a716-446655440004',
  '40ft Flat Rack Container - Project Cargo Specialist',
  'Heavy-duty flat rack container designed for project cargo, construction equipment, and oversized shipments.',
  'flat_rack',
  '40ft',
  'excellent',
  5,
  8500.00,
  'USD',
  'Quy Nhon, Vietnam',
  'Quy Nhon Port',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '90 days',
  1,
  5,
  'L/C 60 days',
  'FOB Quy Nhon',
  true,
  '[{"url": "https://images.unsplash.com/photo-1605902711834-8b11c3e3ef2f?w=800", "alt": "Flat rack container"}]'::jsonb,
  '{"manufacturer": "CIMC", "year": 2020, "max_payload": "45000kg", "dimensions": "12.2m x 2.4m"}'::jsonb,
  'active',
  true, -- featured
  145,
  9,
  'd145ac77-e22f-41b2-a3e4-97dc382d4811', -- flat-rack-container category
  true, -- is_flash_deal
  7800.00, -- flash_deal_price
  CURRENT_TIMESTAMP + INTERVAL '10 days',
  'Quy Nhon Port'
),
-- Tank Container
(
  '550e8400-e29b-41d4-a716-446655440001',
  '660e8400-e29b-41d4-a716-446655440001',
  'ISO Tank Container 20ft - Chemical Grade',
  'Stainless steel ISO tank container suitable for liquid chemicals, food grade liquids, and hazardous materials.',
  'tank',
  '20ft',
  'good',
  3,
  15000.00,
  'USD',
  'Ho Chi Minh City, Vietnam',
  'Cat Lai Port',
  CURRENT_DATE + INTERVAL '7 days',
  CURRENT_DATE + INTERVAL '120 days',
  1,
  3,
  'T/T advance 100%',
  'FOB Cat Lai',
  true,
  '[{"url": "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800", "alt": "Tank container"}]'::jsonb,
  '{"manufacturer": "Welfit Oddy", "year": 2019, "capacity": "21000L", "material": "316L Stainless Steel"}'::jsonb,
  'active',
  false,
  78,
  3,
  '7a05f56d-6eaf-4bcf-b7c2-405c909c4bc9', -- tank-container category
  false,
  NULL,
  NULL,
  'Cat Lai Port'
),
-- Additional featured listings
(
  '550e8400-e29b-41d4-a716-446655440002',
  '660e8400-e29b-41d4-a716-446655440002',
  '20ft Dry Container Bulk Sale - 100 Units Available',
  'Bulk sale opportunity! 100 units of 20ft dry containers in good condition. Perfect for logistics companies.',
  'dry',
  '20ft',
  'good',
  100,
  2200.00,
  'USD',
  'Hai Phong, Vietnam',
  'Hai Phong Port',
  CURRENT_DATE,
  CURRENT_DATE + INTERVAL '60 days',
  10,
  100,
  'T/T 50% advance',
  'FOB Hai Phong',
  true,
  '[{"url": "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800", "alt": "Bulk dry containers"}]'::jsonb,
  '{"manufacturer": "Mixed", "year_range": "2017-2020", "bulk_discount": "Available"}'::jsonb,
  'active',
  true, -- featured
  312,
  25,
  'c61ba4ce-75bd-4a82-a7b2-753b1c5b3ab3', -- dry-container category
  true, -- is_flash_deal
  1950.00, -- flash_deal_price
  CURRENT_TIMESTAMP + INTERVAL '3 days',
  'Hai Phong Port'
),
(
  '550e8400-e29b-41d4-a716-446655440003',
  '660e8400-e29b-41d4-a716-446655440003',
  'Thermo King Reefer 40ft - Food Grade Certified',
  'Premium Thermo King reefer container with food grade certification. Ideal for pharmaceutical and food transportation.',
  'reefer',
  '40ft',
  'excellent',
  8,
  13500.00,
  'USD',
  'Da Nang, Vietnam',
  'Tien Sa Port',
  CURRENT_DATE + INTERVAL '2 days',
  CURRENT_DATE + INTERVAL '45 days',
  1,
  8,
  'L/C at sight',
  'FOB Da Nang',
  true,
  '[{"url": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800", "alt": "Thermo King reefer"}]'::jsonb,
  '{"manufacturer": "Thermo King", "year": 2022, "temp_range": "-30°C to +30°C", "food_grade": true}'::jsonb,
  'active',
  true, -- featured
  189,
  14,
  '22665d49-d53b-4274-983a-f84328818f7c', -- reefer-container category
  false,
  NULL,
  NULL,
  'Tien Sa Port'
);

-- Update existing listings to have proper category_id and port info
WITH dry_listings AS (
  SELECT listing_id FROM listings 
  WHERE container_type = 'dry' AND category_id IS NULL 
  ORDER BY created_at DESC 
  LIMIT 5
)
UPDATE listings 
SET category_id = 'c61ba4ce-75bd-4a82-a7b2-753b1c5b3ab3',
    featured = true,
    port = COALESCE(depot_location, 'Ho Chi Minh City Port')
WHERE listing_id IN (SELECT listing_id FROM dry_listings);

WITH reefer_listings AS (
  SELECT listing_id FROM listings 
  WHERE container_type = 'reefer' AND category_id IS NULL 
  ORDER BY created_at DESC 
  LIMIT 3
)
UPDATE listings 
SET category_id = '22665d49-d53b-4274-983a-f84328818f7c',
    featured = true,
    port = COALESCE(depot_location, 'Ho Chi Minh City Port')
WHERE listing_id IN (SELECT listing_id FROM reefer_listings);

WITH other_listings AS (
  SELECT listing_id FROM listings 
  WHERE container_type IN ('open_top', 'flat_rack', 'tank') AND category_id IS NULL 
  ORDER BY created_at DESC 
  LIMIT 5
)
UPDATE listings 
SET category_id = CASE 
  WHEN container_type = 'open_top' THEN '5b723469-ae76-4d57-9e76-db81e6a41427'
  WHEN container_type = 'flat_rack' THEN 'd145ac77-e22f-41b2-a3e4-97dc382d4811'
  WHEN container_type = 'tank' THEN '7a05f56d-6eaf-4bcf-b7c2-405c909c4bc9'
  ELSE category_id
END,
port = COALESCE(depot_location, 'Ho Chi Minh City Port')
WHERE listing_id IN (SELECT listing_id FROM other_listings);