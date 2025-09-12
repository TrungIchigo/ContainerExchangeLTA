-- Clear existing data first
DELETE FROM container_listings;
DELETE FROM sellers;

-- Insert demo sellers data
INSERT INTO sellers (id, name, company, email, phone, avatar_url, rating, total_reviews, verified, location) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Nguyen Van An', 'Saigon Logistics Co.', 'an.nguyen@saigonlogistics.com', '+84901234567', 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', 4.8, 127, true, 'Ho Chi Minh City, Vietnam'),
('550e8400-e29b-41d4-a716-446655440002', 'Tran Thi Binh', 'Hanoi Container Services', 'binh.tran@hanoicontainer.vn', '+84912345678', 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face', 4.6, 89, true, 'Hanoi, Vietnam'),
('550e8400-e29b-41d4-a716-446655440003', 'Le Minh Cuong', 'Da Nang Shipping Ltd.', 'cuong.le@danangshipping.com', '+84923456789', 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', 4.9, 203, true, 'Da Nang, Vietnam'),
('550e8400-e29b-41d4-a716-446655440004', 'Pham Thi Dung', 'Hai Phong Port Authority', 'dung.pham@haiphongport.gov.vn', '+84934567890', 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', 4.7, 156, true, 'Hai Phong, Vietnam'),
('550e8400-e29b-41d4-a716-446655440005', 'Vo Van Ethan', 'Mekong Delta Containers', 'ethan.vo@mekongdelta.com', '+84945678901', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', 4.5, 78, false, 'Can Tho, Vietnam');

-- Insert demo container listings data using existing schema
INSERT INTO container_listings (
    listing_id, company_id, seller_id, container_number, container_type, container_size, condition,
    location, depot_name, available_from, available_until, price_per_day, currency,
    description, images, status
) VALUES
(
    '660e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001',
    'TGHU1234567', 'dry', '20DC', 'Excellent',
    'Ho Chi Minh City Port, Vietnam', 'HCMC Port Depot',
    '2024-01-15 00:00:00+00', '2024-06-15 23:59:59+00', 125.00, 'USD',
    'High-quality 20-foot dry container perfect for general cargo transportation. Recently inspected and certified for international shipping. Clean interior, no damage, ready for immediate use.',
    ARRAY['https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'],
    'active'
),
(
    '660e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002', '550e8400-e29b-41d4-a716-446655440002',
    'MSCU9876543', 'refrigerated', '40HC', 'Excellent',
    'Hanoi, Vietnam', 'Hanoi Logistics Hub',
    '2024-02-01 00:00:00+00', '2024-08-01 23:59:59+00', 425.00, 'USD',
    'Premium 40-foot high cube reefer container with advanced temperature control system. Ideal for perishable goods, pharmaceuticals, and temperature-sensitive cargo. Maintained temperature range: -25C to +25C.',
    ARRAY['https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'],
    'active'
),
(
    '660e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003', '550e8400-e29b-41d4-a716-446655440003',
    'OOLU5555555', 'open_top', '20OT', 'Good',
    'Da Nang Port, Vietnam', 'Da Nang International Port',
    '2024-01-20 00:00:00+00', '2024-07-20 23:59:59+00', 160.00, 'USD',
    'Specialized 20-foot open top container designed for oversized cargo and machinery transport. Removable tarpaulin roof, reinforced floor, and corner posts rated for heavy loads up to 30 tons.',
    ARRAY['https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'],
    'active'
),
(
    '660e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004', '550e8400-e29b-41d4-a716-446655440004',
    'HJMU7777777', 'dry', '40DC', 'Good',
    'Hai Phong Port, Vietnam', 'Hai Phong Container Terminal',
    '2024-03-01 00:00:00+00', '2024-09-01 23:59:59+00', 190.00, 'USD',
    'Reliable 40-foot dry container suitable for general cargo and dry goods. Some minor cosmetic wear but structurally sound and fully functional. Great value for money with competitive pricing.',
    ARRAY['https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'],
    'active'
),
(
    '660e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005', '550e8400-e29b-41d4-a716-446655440005',
    'TCLU3333333', 'tank', '20TK', 'Excellent',
    'Can Tho Port, Vietnam', 'Can Tho Industrial Zone',
    '2024-02-15 00:00:00+00', '2024-08-15 23:59:59+00', 600.00, 'USD',
    'Specialized 20-foot tank container designed for liquid chemicals and hazardous materials. Stainless steel construction, UN certified, with advanced safety features and leak detection systems.',
    ARRAY['https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=600&fit=crop'],
    'active'
),
(
    '660e8400-e29b-41d4-a716-446655440006', '550e8400-e29b-41d4-a716-446655440001', '550e8400-e29b-41d4-a716-446655440001',
    'ABCU6789012', 'flat_rack', '20FR', 'Good',
    'Ho Chi Minh City Port, Vietnam', 'HCMC Special Cargo Terminal',
    '2024-01-25 00:00:00+00', '2024-11-15 23:59:59+00', 180.00, 'USD',
    'Specialized 20-foot flat rack container for oversized and heavy cargo. Perfect for machinery, construction equipment, and vehicles. Collapsible end walls for easy loading.',
    ARRAY['https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=800&h=600&fit=crop', 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop'],
    'active'
);

-- Create additional indexes for better performance
CREATE INDEX IF NOT EXISTS idx_container_listings_price_per_day ON container_listings(price_per_day);
CREATE INDEX IF NOT EXISTS idx_sellers_verified ON sellers(verified);
CREATE INDEX IF NOT EXISTS idx_sellers_rating ON sellers(rating);