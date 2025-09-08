# Database Migration Files

Các file migration này được tạo để thiết lập cơ sở dữ liệu cho dự án i-Container Exchange theo thiết kế từ tài liệu Notion "Back-end Supabase DB".

## Thứ tự chạy Migration

Chạy các file theo thứ tự sau:

1. **001_create_companies_table.sql** - Tạo bảng companies
2. **002_create_users_table.sql** - Tạo bảng users
3. **003_create_containers_table.sql** - Tạo bảng containers
4. **004_create_listings_table.sql** - Tạo bảng listings
5. **005_create_transactions_table.sql** - Tạo bảng transactions
6. **006_setup_rls_policies.sql** - Thiết lập Row Level Security
7. **007_create_indexes_constraints.sql** - Tạo indexes và constraints

## Cách chạy Migration

### Phương pháp 1: Sử dụng Supabase Dashboard

1. Đăng nhập vào [Supabase Dashboard](https://supabase.com/dashboard)
2. Chọn project "containerexchange"
3. Vào **SQL Editor**
4. Copy nội dung từng file migration theo thứ tự và chạy

### Phương pháp 2: Sử dụng Supabase CLI

```bash
# Cài đặt Supabase CLI (nếu chưa có)
npm install -g supabase

# Login vào Supabase
supabase login

# Link project
supabase link --project-ref containerexchange

# Chạy migration
supabase db push
```

### Phương pháp 3: Sử dụng psql (PostgreSQL CLI)

```bash
# Kết nối trực tiếp với database
psql "postgresql://postgres:@nhodoipass@@db.containerexchange.supabase.co:5432/postgres"

# Chạy từng file
\i 001_create_companies_table.sql
\i 002_create_users_table.sql
\i 003_create_containers_table.sql
\i 004_create_listings_table.sql
\i 005_create_transactions_table.sql
\i 006_setup_rls_policies.sql
\i 007_create_indexes_constraints.sql
```

## Cấu trúc Database

### Core Tables

- **companies** - Quản lý thông tin công ty và trạng thái KYC
- **users** - Quản lý người dùng thuộc các công ty
- **containers** - Quản lý thông tin chi tiết container vật lý
- **listings** - Quản lý tin đăng bán container (khác biệt với container vật lý)
- **transactions** - Quản lý giao dịch mua bán với escrow

### Key Features

- **Row Level Security (RLS)** - Bảo mật cấp dòng
- **Full-text Search** - Tìm kiếm toàn văn cho listings
- **Automatic Triggers** - Tự động cập nhật timestamps và business logic
- **Comprehensive Indexes** - Tối ưu hiệu suất truy vấn
- **Business Constraints** - Đảm bảo tính toàn vẹn dữ liệu

### Views

- **marketplace_listings** - Hiển thị tin đăng đang hoạt động
- **transaction_analytics** - Phân tích giao dịch

## Lưu ý quan trọng

1. **Thứ tự migration**: Phải chạy theo đúng thứ tự do có foreign key dependencies
2. **RLS Policies**: Đảm bảo authentication được cấu hình đúng trước khi test RLS
3. **Indexes**: Một số indexes có thể mất thời gian tạo nếu có dữ liệu lớn
4. **Backup**: Luôn backup database trước khi chạy migration

## Kiểm tra sau Migration

```sql
-- Kiểm tra các bảng đã được tạo
\dt

-- Kiểm tra RLS đã được bật
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE schemaname = 'public';

-- Kiểm tra các policies
SELECT schemaname, tablename, policyname, cmd, qual 
FROM pg_policies 
WHERE schemaname = 'public';

-- Kiểm tra các indexes
SELECT indexname, tablename, indexdef 
FROM pg_indexes 
WHERE schemaname = 'public';
```

## Troubleshooting

### Lỗi thường gặp:

1. **Connection timeout**: Kiểm tra connection string và network
2. **Permission denied**: Đảm bảo user có quyền CREATE TABLE
3. **Function not found**: Đảm bảo extension `uuid-ossp` đã được enable
4. **RLS errors**: Kiểm tra JWT token và auth configuration

### Enable required extensions:

```sql
-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enable full-text search extension
CREATE EXTENSION IF NOT EXISTS "pg_trgm";
```

## Contact

Nếu gặp vấn đề trong quá trình migration, vui lòng liên hệ team development.