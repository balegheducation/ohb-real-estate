-- =====================================================
-- Real Estate Platform Database Schema
-- Complete SQL script for table creation, indexes, and full-text search
-- =====================================================

-- =====================================================
-- 1. TABLE CREATION
-- =====================================================

-- Users table for authentication
CREATE TABLE IF NOT EXISTS "users" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "name" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "users_pkey" PRIMARY KEY ("id")
);

-- Projects table
CREATE TABLE IF NOT EXISTS "projects" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "price" DOUBLE PRECISION,
    "priceRange" TEXT,
    "city" TEXT NOT NULL,
    "neighborhood" TEXT,
    "details" TEXT NOT NULL,
    "sqFtOrArea" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- Properties table
CREATE TABLE IF NOT EXISTS "properties" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "price" DOUBLE PRECISION,
    "priceRange" TEXT,
    "city" TEXT NOT NULL,
    "neighborhood" TEXT,
    "details" TEXT NOT NULL,
    "sqFtOrArea" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "properties_pkey" PRIMARY KEY ("id")
);

-- Lands table
CREATE TABLE IF NOT EXISTS "lands" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "imageUrl" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "price" DOUBLE PRECISION,
    "priceRange" TEXT,
    "city" TEXT NOT NULL,
    "neighborhood" TEXT,
    "details" TEXT NOT NULL,
    "sqFtOrArea" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "lands_pkey" PRIMARY KEY ("id")
);

-- Agent contacts table
CREATE TABLE IF NOT EXISTS "agent_contacts" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "listingType" TEXT NOT NULL,
    "listingId" TEXT NOT NULL,
    "message" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "agent_contacts_pkey" PRIMARY KEY ("id")
);

-- =====================================================
-- 2. B-TREE INDEXES (Performance Optimization)
-- =====================================================

-- User indexes
CREATE UNIQUE INDEX IF NOT EXISTS "users_email_key" ON "users"("email");
CREATE INDEX IF NOT EXISTS "users_email_idx" ON "users"("email");

-- Project indexes (location and price for common queries)
CREATE INDEX IF NOT EXISTS "projects_city_idx" ON "projects"("city");
CREATE INDEX IF NOT EXISTS "projects_price_idx" ON "projects"("price");

-- Property indexes
CREATE INDEX IF NOT EXISTS "properties_city_idx" ON "properties"("city");
CREATE INDEX IF NOT EXISTS "properties_price_idx" ON "properties"("price");

-- Land indexes
CREATE INDEX IF NOT EXISTS "lands_city_idx" ON "lands"("city");
CREATE INDEX IF NOT EXISTS "lands_price_idx" ON "lands"("price");

-- Agent contact indexes
CREATE INDEX IF NOT EXISTS "agent_contacts_userId_idx" ON "agent_contacts"("userId");
CREATE INDEX IF NOT EXISTS "agent_contacts_listingType_listingId_idx" ON "agent_contacts"("listingType", "listingId");

-- =====================================================
-- 3. FOREIGN KEY CONSTRAINTS
-- =====================================================

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'agent_contacts_userId_fkey'
    ) THEN
        ALTER TABLE "agent_contacts" 
        ADD CONSTRAINT "agent_contacts_userId_fkey" 
        FOREIGN KEY ("userId") 
        REFERENCES "users"("id") 
        ON DELETE CASCADE 
        ON UPDATE CASCADE;
    END IF;
END $$;

-- =====================================================
-- 4. FULL-TEXT SEARCH INDEXES (PostgreSQL tsvector)
-- =====================================================

-- Add tsvector columns for full-text search
ALTER TABLE "projects" ADD COLUMN IF NOT EXISTS "name_tsvector" tsvector;
ALTER TABLE "projects" ADD COLUMN IF NOT EXISTS "details_tsvector" tsvector;

ALTER TABLE "properties" ADD COLUMN IF NOT EXISTS "name_tsvector" tsvector;
ALTER TABLE "properties" ADD COLUMN IF NOT EXISTS "details_tsvector" tsvector;

ALTER TABLE "lands" ADD COLUMN IF NOT EXISTS "name_tsvector" tsvector;
ALTER TABLE "lands" ADD COLUMN IF NOT EXISTS "details_tsvector" tsvector;

-- Create functions to automatically update tsvector columns
CREATE OR REPLACE FUNCTION update_projects_tsvector() RETURNS TRIGGER AS $$
BEGIN
  NEW.name_tsvector := to_tsvector('english', COALESCE(NEW.name, ''));
  NEW.details_tsvector := to_tsvector('english', COALESCE(NEW.details, ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION update_properties_tsvector() RETURNS TRIGGER AS $$
BEGIN
  NEW.name_tsvector := to_tsvector('english', COALESCE(NEW.name, ''));
  NEW.details_tsvector := to_tsvector('english', COALESCE(NEW.details, ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE OR REPLACE FUNCTION update_lands_tsvector() RETURNS TRIGGER AS $$
BEGIN
  NEW.name_tsvector := to_tsvector('english', COALESCE(NEW.name, ''));
  NEW.details_tsvector := to_tsvector('english', COALESCE(NEW.details, ''));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers to automatically update tsvector columns
DROP TRIGGER IF EXISTS projects_tsvector_update ON "projects";
CREATE TRIGGER projects_tsvector_update
  BEFORE INSERT OR UPDATE ON "projects"
  FOR EACH ROW EXECUTE FUNCTION update_projects_tsvector();

DROP TRIGGER IF EXISTS properties_tsvector_update ON "properties";
CREATE TRIGGER properties_tsvector_update
  BEFORE INSERT OR UPDATE ON "properties"
  FOR EACH ROW EXECUTE FUNCTION update_properties_tsvector();

DROP TRIGGER IF EXISTS lands_tsvector_update ON "lands";
CREATE TRIGGER lands_tsvector_update
  BEFORE INSERT OR UPDATE ON "lands"
  FOR EACH ROW EXECUTE FUNCTION update_lands_tsvector();

-- Create GIN indexes for full-text search (high-performance)
CREATE INDEX IF NOT EXISTS "project_name_fulltext" ON "projects" USING GIN ("name_tsvector");
CREATE INDEX IF NOT EXISTS "project_details_fulltext" ON "projects" USING GIN ("details_tsvector");

CREATE INDEX IF NOT EXISTS "property_name_fulltext" ON "properties" USING GIN ("name_tsvector");
CREATE INDEX IF NOT EXISTS "property_details_fulltext" ON "properties" USING GIN ("details_tsvector");

CREATE INDEX IF NOT EXISTS "land_name_fulltext" ON "lands" USING GIN ("name_tsvector");
CREATE INDEX IF NOT EXISTS "land_details_fulltext" ON "lands" USING GIN ("details_tsvector");

-- Initialize tsvector columns for existing data (if any)
UPDATE "projects" 
SET name_tsvector = to_tsvector('english', COALESCE(name, '')), 
    details_tsvector = to_tsvector('english', COALESCE(details, ''))
WHERE name_tsvector IS NULL;

UPDATE "properties" 
SET name_tsvector = to_tsvector('english', COALESCE(name, '')), 
    details_tsvector = to_tsvector('english', COALESCE(details, ''))
WHERE name_tsvector IS NULL;

UPDATE "lands" 
SET name_tsvector = to_tsvector('english', COALESCE(name, '')), 
    details_tsvector = to_tsvector('english', COALESCE(details, ''))
WHERE name_tsvector IS NULL;

-- =====================================================
-- 5. SAMPLE SEED DATA
-- =====================================================
-- Note: Seed data is generated using Prisma seeding script
-- located at: Projects/backend/prisma/seed.ts
-- 
-- To seed the database, run:
-- cd Projects/backend && npm run prisma:seed
--
-- The seed script generates 1000+ synthetic records:
-- - 350 projects
-- - 400 properties  
-- - 300 lands
-- - 1 test user (test@example.com / test123)
--
-- =====================================================

