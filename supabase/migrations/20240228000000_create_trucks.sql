-- IMBATRUCK Database Schema
-- Run this migration in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Trucks table
CREATE TABLE IF NOT EXISTS trucks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  
  -- Basic info
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(12, 2) NOT NULL,
  currency VARCHAR(3) DEFAULT 'USD',
  
  -- Truck details
  make VARCHAR(100) NOT NULL,
  model VARCHAR(100) NOT NULL,
  year INTEGER NOT NULL,
  mileage INTEGER,
  condition VARCHAR(50) CHECK (condition IN ('new', 'used', 'refurbished')),
  
  -- Specifications
  truck_type VARCHAR(100),
  fuel_type VARCHAR(50),
  transmission VARCHAR(50),
  engine_size VARCHAR(50),
  horsepower INTEGER,
  
  -- Location
  location_country VARCHAR(100) NOT NULL,
  location_city VARCHAR(100),
  location_region VARCHAR(100),
  
  -- Media
  image_urls TEXT[] DEFAULT '{}',
  primary_image_url TEXT,
  
  -- Status
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'sold', 'pending', 'inactive')),
  is_featured BOOLEAN DEFAULT FALSE,
  view_count INTEGER DEFAULT 0
);

-- Profiles table (extends auth.users)
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  full_name VARCHAR(255),
  avatar_url TEXT,
  phone VARCHAR(50),
  company_name VARCHAR(255)
);

-- RLS Policies
ALTER TABLE trucks ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

-- Trucks: Anyone can read active listings
CREATE POLICY "Trucks are viewable by everyone"
  ON trucks FOR SELECT
  USING (status = 'active' OR auth.uid() = user_id);

-- Trucks: Authenticated users can create
CREATE POLICY "Authenticated users can create trucks"
  ON trucks FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Trucks: Users can update their own
CREATE POLICY "Users can update own trucks"
  ON trucks FOR UPDATE
  USING (auth.uid() = user_id);

-- Trucks: Users can delete their own
CREATE POLICY "Users can delete own trucks"
  ON trucks FOR DELETE
  USING (auth.uid() = user_id);

-- Profiles: Users can view all profiles
CREATE POLICY "Profiles are viewable by everyone"
  ON profiles FOR SELECT
  USING (true);

-- Profiles: Users can update own profile
CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  USING (auth.uid() = id);

-- Profiles: Auto-create on signup
CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Indexes for performance
CREATE INDEX idx_trucks_user_id ON trucks(user_id);
CREATE INDEX idx_trucks_status ON trucks(status);
CREATE INDEX idx_trucks_created_at ON trucks(created_at DESC);
CREATE INDEX idx_trucks_price ON trucks(price);
CREATE INDEX idx_trucks_year ON trucks(year);
CREATE INDEX idx_trucks_location_country ON trucks(location_country);
CREATE INDEX idx_trucks_is_featured ON trucks(is_featured) WHERE is_featured = TRUE;

-- Updated_at trigger
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_trucks_updated_at
  BEFORE UPDATE ON trucks
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
