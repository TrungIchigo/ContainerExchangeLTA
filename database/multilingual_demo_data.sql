-- Multilingual demo data for container listings
-- This file contains demo data with both English and Vietnamese content

-- First, let's assume the multilingual fields have been added to the tables
-- If not, run add_multilingual_fields.sql first

-- Clear existing data
DELETE FROM container_listings;
DELETE FROM sellers;

-- Insert demo sellers with multilingual content
INSERT INTO sellers (
    id, name, company, email, phone, avatar_url, rating, total_reviews, verified, location,
    name_en, name_vi, company_en, company_vi, location_en, location_vi
) VALUES
(
    '550e8400-e29b-41d4-a716-446655440001', 
    'Nguyen Van An', 'Saigon Logistics Co.', 'an.nguyen@saigonlogistics.com', '+84901234567', 
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face', 
    4.8, 127, true, 'Ho Chi Minh City, Vietnam',
    'Nguyen Van An', 'Nguyễn Văn An',
    'Saigon Logistics Co.', 'Công ty Logistics Sài Gòn',
    'Ho Chi Minh City, Vietnam', 'Thành phố Hồ Chí Minh, Việt Nam'
),
(
    '550e8400-e29b-41d4-a716-446655440002', 
    'Tran Thi Binh', 'Hanoi Container Services', 'binh.tran@hanoicontainer.vn', '+84912345678', 
    'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face', 
    4.6, 89, true, 'Hanoi, Vietnam',
    'Tran Thi Binh', 'Trần Thị Bình',
    'Hanoi Container Services', 'Dịch vụ Container Hà Nội',
    'Hanoi, Vietnam', 'Hà Nội, Việt Nam'
),
(
    '550e8400-e29b-41d4-a716-446655440003', 
    'Le Minh Cuong', 'Da Nang Shipping Ltd.', 'cuong.le@danangshipping.com', '+84923456789', 
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face', 
    4.9, 203, true, 'Da Nang, Vietnam',
    'Le Minh Cuong', 'Lê Minh Cường',
    'Da Nang Shipping Ltd.', 'Công ty Vận tải Đà Nẵng',
    'Da Nang, Vietnam', 'Đà Nẵng, Việt Nam'
),
(
    '550e8400-e29b-41d4-a716-446655440004', 
    'Pham Thi Dung', 'Hai Phong Port Authority', 'dung.pham@haiphongport.gov.vn', '+84934567890', 
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face', 
    4.7, 156, true, 'Hai Phong, Vietnam',
    'Pham Thi Dung', 'Phạm Thị Dung',
    'Hai Phong Port Authority', 'Cảng vụ Hải Phòng',
    'Hai Phong, Vietnam', 'Hải Phòng, Việt Nam'
),
(
    '550e8400-e29b-41d4-a716-446655440005', 
    'Vo Van Ethan', 'Mekong Delta Containers', 'ethan.vo@mekongdelta.com', '+84945678901', 
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face', 
    4.5, 78, false, 'Can Tho, Vietnam',
    'Vo Van Ethan', 'Võ Văn Ethan',
    'Mekong Delta Containers', 'Container Đồng bằng Sông Cửu Long',
    'Can Tho, Vietnam', 'Cần Thơ, Việt Nam'
);

-- Insert container listings with multilingual content
INSERT INTO container_listings (
    listing_id, company_id, seller_id, container_number, container_type, container_size, condition,
    location, depot_name, available_from, available_until, price_per_day, currency,
    description, images, status,
    title_en, title_vi, description_en, description_vi, location_en, location_vi, depot_name_en, depot_name_vi
) VALUES
(
    '660e8400-e29b-41d4-a716-446655440001', 
    '550e8400-e29b-41d4-a716-446655440001', 
    '550e8400-e29b-41d4-a716-446655440001',
    'TGHU1234567', 'dry', '20DC', 'Excellent',
    'Ho Chi Minh City Port, Vietnam', 'HCMC Port Depot',
    '2024-01-15 00:00:00+00', '2024-06-15 23:59:59+00', 125.00, 'USD',
    'High-quality 20-foot dry container perfect for general cargo transportation.',
    ARRAY['/images/containers/container-1.svg', '/images/containers/container-1.svg'],
    'active',
    '20ft Premium Dry Container - Excellent Condition',
    'Container khô 20ft cao cấp - Tình trạng xuất sắc',
    'High-quality 20-foot dry container perfect for general cargo transportation. Recently inspected and certified for international shipping. Clean interior, no damage, ready for immediate use.',
    'Container khô 20 feet chất lượng cao, hoàn hảo cho vận chuyển hàng hóa tổng hợp. Vừa được kiểm tra và chứng nhận cho vận chuyển quốc tế. Nội thất sạch sẽ, không hư hỏng, sẵn sàng sử dụng ngay.',
    'Ho Chi Minh City Port, Vietnam',
    'Cảng Thành phố Hồ Chí Minh, Việt Nam',
    'HCMC Port Depot',
    'Kho bãi Cảng TPHCM'
),
(
    '660e8400-e29b-41d4-a716-446655440002', 
    '550e8400-e29b-41d4-a716-446655440002', 
    '550e8400-e29b-41d4-a716-446655440002',
    'MSCU9876543', 'refrigerated', '40HC', 'Excellent',
    'Hanoi, Vietnam', 'Hanoi Logistics Hub',
    '2024-02-01 00:00:00+00', '2024-08-01 23:59:59+00', 425.00, 'USD',
    'Premium 40-foot high cube reefer container with advanced temperature control system.',
    ARRAY['/images/containers/container-2.svg', '/images/containers/container-2.svg'],
    'active',
    '40ft High Cube Reefer Container - Premium Quality',
    'Container lạnh 40ft cao cấp - Chất lượng cao',
    'Premium 40-foot high cube reefer container with advanced temperature control system. Ideal for perishable goods, pharmaceuticals, and temperature-sensitive cargo. Maintained temperature range: -25°C to +25°C.',
    'Container lạnh 40 feet cao cấp với hệ thống kiểm soát nhiệt độ tiên tiến. Lý tưởng cho hàng hóa dễ hỏng, dược phẩm và hàng hóa nhạy cảm với nhiệt độ. Duy trì nhiệt độ từ -25°C đến +25°C.',
    'Hanoi, Vietnam',
    'Hà Nội, Việt Nam',
    'Hanoi Logistics Hub',
    'Trung tâm Logistics Hà Nội'
),
(
    '660e8400-e29b-41d4-a716-446655440003', 
    '550e8400-e29b-41d4-a716-446655440003', 
    '550e8400-e29b-41d4-a716-446655440003',
    'OOLU5555555', 'open_top', '20OT', 'Good',
    'Da Nang Port, Vietnam', 'Da Nang International Port',
    '2024-01-20 00:00:00+00', '2024-07-20 23:59:59+00', 160.00, 'USD',
    'Specialized 20-foot open top container designed for oversized cargo.',
    ARRAY['/images/containers/container-3.svg', '/images/containers/container-3.svg'],
    'active',
    '20ft Open Top Container - Heavy Cargo Specialist',
    'Container nóc mở 20ft - Chuyên hàng nặng',
    'Specialized 20-foot open top container designed for oversized cargo and machinery transport. Removable tarpaulin roof, reinforced floor, and corner posts rated for heavy loads up to 30 tons.',
    'Container nóc mở 20 feet chuyên dụng cho vận chuyển hàng hóa cỡ lớn và máy móc. Mái bạt có thể tháo rời, sàn được gia cố và các cột góc chịu tải nặng lên đến 30 tấn.',
    'Da Nang Port, Vietnam',
    'Cảng Đà Nẵng, Việt Nam',
    'Da Nang International Port',
    'Cảng Quốc tế Đà Nẵng'
),
(
    '660e8400-e29b-41d4-a716-446655440004', 
    '550e8400-e29b-41d4-a716-446655440004', 
    '550e8400-e29b-41d4-a716-446655440004',
    'HJMU7777777', 'dry', '40DC', 'Good',
    'Hai Phong Port, Vietnam', 'Hai Phong Container Terminal',
    '2024-03-01 00:00:00+00', '2024-09-01 23:59:59+00', 190.00, 'USD',
    'Reliable 40-foot dry container suitable for various cargo types.',
    ARRAY['/images/containers/container-4.svg', '/images/containers/container-4.svg'],
    'active',
    '40ft Standard Dry Container - Reliable Choice',
    'Container khô 40ft tiêu chuẩn - Lựa chọn đáng tin cậy',
    'Reliable 40-foot dry container suitable for various cargo types. Well-maintained with minor wear signs, perfect for cost-effective shipping solutions. Inspected and ready for immediate deployment.',
    'Container khô 40 feet đáng tin cậy phù hợp cho nhiều loại hàng hóa. Được bảo trì tốt với dấu hiệu hao mòn nhỏ, hoàn hảo cho giải pháp vận chuyển tiết kiệm chi phí. Đã kiểm tra và sẵn sàng triển khai ngay.',
    'Hai Phong Port, Vietnam',
    'Cảng Hải Phòng, Việt Nam',
    'Hai Phong Container Terminal',
    'Cảng Container Hải Phòng'
),
(
    '660e8400-e29b-41d4-a716-446655440005', 
    '550e8400-e29b-41d4-a716-446655440005', 
    '550e8400-e29b-41d4-a716-446655440005',
    'FRAK2222222', 'flat_rack', '20FR', 'Good',
    'Can Tho, Vietnam', 'Mekong Delta Port',
    '2024-02-15 00:00:00+00', '2024-08-15 23:59:59+00', 200.00, 'USD',
    'Specialized 20-foot flat rack container for oversized and heavy cargo.',
    ARRAY['/images/containers/container-5.svg', '/images/containers/container-5.svg'],
    'active',
    '20ft Flat Rack Container - Project Cargo Ready',
    'Container sàn phẳng 20ft - Sẵn sàng cho hàng dự án',
    'Specialized 20-foot flat rack container for oversized and heavy cargo. Perfect for machinery, construction equipment, and vehicles. Collapsible end walls for easy loading and securing.',
    'Container sàn phẳng 20 feet chuyên dụng cho hàng hóa cỡ lớn và nặng. Hoàn hảo cho máy móc, thiết bị xây dựng và xe cộ. Tường đầu có thể gập lại để dễ dàng xếp hàng và cố định.',
    'Can Tho, Vietnam',
    'Cần Thơ, Việt Nam',
    'Mekong Delta Port',
    'Cảng Đồng bằng Sông Cửu Long'
);

-- Create additional indexes for better performance
CREATE INDEX IF NOT EXISTS idx_container_listings_price_per_day ON container_listings(price_per_day);
CREATE INDEX IF NOT EXISTS idx_sellers_verified ON sellers(verified);
CREATE INDEX IF NOT EXISTS idx_sellers_rating ON sellers(rating);
CREATE INDEX IF NOT EXISTS idx_container_listings_status ON container_listings(status);
CREATE INDEX IF NOT EXISTS idx_container_listings_container_type ON container_listings(container_type);
CREATE INDEX IF NOT EXISTS idx_container_listings_available_from ON container_listings(available_from);

-- Add some comments
COMMENT ON TABLE container_listings IS 'Container listings with multilingual support for English and Vietnamese';
COMMENT ON TABLE sellers IS 'Seller information with multilingual support for English and Vietnamese';