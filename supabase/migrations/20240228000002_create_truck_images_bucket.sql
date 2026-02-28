-- IMBATRUCK Storage: Truck images bucket
-- Run this migration in your Supabase SQL Editor after the trucks migration

-- Create public bucket for truck listing images (5MB per file, images only)
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'truck-images',
  'truck-images',
  true,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/gif']::text[]
)
ON CONFLICT (id) DO NOTHING;

-- RLS Policies (drop first for idempotency)
DROP POLICY IF EXISTS "Authenticated users can upload truck images" ON storage.objects;
DROP POLICY IF EXISTS "Truck images are publicly viewable" ON storage.objects;
DROP POLICY IF EXISTS "Users can update own truck images" ON storage.objects;
DROP POLICY IF EXISTS "Users can delete own truck images" ON storage.objects;

-- RLS: Authenticated users can upload truck images
CREATE POLICY "Authenticated users can upload truck images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'truck-images');

-- RLS: Anyone can view truck images (public bucket)
CREATE POLICY "Truck images are publicly viewable"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'truck-images');

-- RLS: Users can update their own uploads (path: user_id/listings/filename)
CREATE POLICY "Users can update own truck images"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'truck-images' AND
  (storage.foldername(name))[1] = auth.uid()::text
);

-- RLS: Users can delete their own uploads (path: user_id/listings/filename)
CREATE POLICY "Users can delete own truck images"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'truck-images' AND
  (storage.foldername(name))[1] = auth.uid()::text
);
