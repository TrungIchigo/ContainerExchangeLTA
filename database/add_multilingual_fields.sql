-- Migration to add multilingual fields to container_listings table
-- This will support both English and Vietnamese content

-- Add multilingual fields to container_listings table
ALTER TABLE container_listings 
ADD COLUMN IF NOT EXISTS title_en TEXT,
ADD COLUMN IF NOT EXISTS title_vi TEXT,
ADD COLUMN IF NOT EXISTS description_en TEXT,
ADD COLUMN IF NOT EXISTS description_vi TEXT,
ADD COLUMN IF NOT EXISTS location_en TEXT,
ADD COLUMN IF NOT EXISTS location_vi TEXT,
ADD COLUMN IF NOT EXISTS depot_name_en TEXT,
ADD COLUMN IF NOT EXISTS depot_name_vi TEXT;

-- Add multilingual fields to sellers table
ALTER TABLE sellers 
ADD COLUMN IF NOT EXISTS name_en TEXT,
ADD COLUMN IF NOT EXISTS name_vi TEXT,
ADD COLUMN IF NOT EXISTS company_en TEXT,
ADD COLUMN IF NOT EXISTS company_vi TEXT,
ADD COLUMN IF NOT EXISTS location_en TEXT,
ADD COLUMN IF NOT EXISTS location_vi TEXT;

-- Update existing data with English content (assuming current data is in English)
UPDATE container_listings 
SET 
  title_en = COALESCE(title, description),
  description_en = description,
  location_en = location,
  depot_name_en = depot_name
WHERE title_en IS NULL OR description_en IS NULL;

-- Update sellers with English content
UPDATE sellers 
SET 
  name_en = name,
  company_en = company,
  location_en = location
WHERE name_en IS NULL OR company_en IS NULL;

-- Create indexes for better performance on multilingual searches
CREATE INDEX IF NOT EXISTS idx_container_listings_title_en ON container_listings USING gin(to_tsvector('english', title_en));
CREATE INDEX IF NOT EXISTS idx_container_listings_title_vi ON container_listings USING gin(to_tsvector('simple', title_vi));
CREATE INDEX IF NOT EXISTS idx_container_listings_description_en ON container_listings USING gin(to_tsvector('english', description_en));
CREATE INDEX IF NOT EXISTS idx_container_listings_description_vi ON container_listings USING gin(to_tsvector('simple', description_vi));

-- Add comments to document the multilingual approach
COMMENT ON COLUMN container_listings.title_en IS 'English title for the container listing';
COMMENT ON COLUMN container_listings.title_vi IS 'Vietnamese title for the container listing';
COMMENT ON COLUMN container_listings.description_en IS 'English description for the container listing';
COMMENT ON COLUMN container_listings.description_vi IS 'Vietnamese description for the container listing';
COMMENT ON COLUMN container_listings.location_en IS 'English location name';
COMMENT ON COLUMN container_listings.location_vi IS 'Vietnamese location name';
COMMENT ON COLUMN container_listings.depot_name_en IS 'English depot name';
COMMENT ON COLUMN container_listings.depot_name_vi IS 'Vietnamese depot name';

COMMENT ON COLUMN sellers.name_en IS 'English seller name';
COMMENT ON COLUMN sellers.name_vi IS 'Vietnamese seller name';
COMMENT ON COLUMN sellers.company_en IS 'English company name';
COMMENT ON COLUMN sellers.company_vi IS 'Vietnamese company name';
COMMENT ON COLUMN sellers.location_en IS 'English location name';
COMMENT ON COLUMN sellers.location_vi IS 'Vietnamese location name';