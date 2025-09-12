# Database Setup Instructions

## Multilingual Database Schema

This project supports multilingual content for container listings and seller information in both English and Vietnamese.

### 1. Add Multilingual Fields

First, run the migration to add multilingual fields to your existing tables:

```sql
-- Run this in your Supabase SQL Editor
-- File: add_multilingual_fields.sql
```

Copy and paste the contents of `add_multilingual_fields.sql` into your Supabase SQL Editor and execute it.

### 2. Import Demo Data

After adding the multilingual fields, import the demo data:

```sql
-- Run this in your Supabase SQL Editor
-- File: multilingual_demo_data.sql
```

Copy and paste the contents of `multilingual_demo_data.sql` into your Supabase SQL Editor and execute it.

### 3. Verify Installation

After running both scripts, verify that:

1. **Tables have multilingual fields:**
   - `container_listings` table has: `title_en`, `title_vi`, `description_en`, `description_vi`, `location_en`, `location_vi`, `depot_name_en`, `depot_name_vi`
   - `sellers` table has: `name_en`, `name_vi`, `company_en`, `company_vi`, `location_en`, `location_vi`

2. **Demo data is loaded:**
   - 5 sellers with multilingual information
   - 5 container listings with multilingual content
   - All listings have proper container images from `/images/containers/`

3. **Indexes are created:**
   - Performance indexes on multilingual fields for faster searches

### 4. Environment Variables

Make sure your `.env.local` file contains:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
DATABASE_URL=your_database_connection_string
```

### 5. TypeScript Types

The TypeScript types in `src/lib/supabase.ts` have been updated to include all multilingual fields. No additional configuration needed.

## Files Overview

- `add_multilingual_fields.sql` - Migration to add multilingual columns
- `multilingual_demo_data.sql` - Demo data with English and Vietnamese content
- `demo-data.sql` - Original demo data (legacy)
- `README.md` - This file with setup instructions

## Container Images

The demo data uses SVG container images located in `/public/images/containers/`:
- `container-1.svg` - 20ft Dry Container (Blue)
- `container-2.svg` - 40ft Reefer Container (Green)
- `container-3.svg` - 20ft Open Top Container (Red)
- `container-4.svg` - 40ft Dry Container (Purple)
- `container-5.svg` - 20ft Flat Rack Container (Orange)

These images are optimized SVG files that load quickly and scale perfectly at any size.