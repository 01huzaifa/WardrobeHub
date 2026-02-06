-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  gender TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  price DECIMAL(10, 2) NOT NULL,
  description TEXT NOT NULL,
  image TEXT NOT NULL,
  images TEXT[],
  sizes TEXT[] NOT NULL DEFAULT '{}',
  colors TEXT[] NOT NULL DEFAULT '{}',
  in_stock BOOLEAN DEFAULT true,
  is_featured BOOLEAN DEFAULT false
);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_gender ON products(gender);
CREATE INDEX IF NOT EXISTS idx_products_is_featured ON products(is_featured);

-- Enable Row Level Security (RLS)
ALTER TABLE products ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access to products
CREATE POLICY "Allow public read access to products"
  ON products
  FOR SELECT
  USING (true);

-- Create policy to allow authenticated users (admin) to insert products
CREATE POLICY "Allow authenticated users to insert products"
  ON products
  FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Create policy to allow authenticated users (admin) to update products
CREATE POLICY "Allow authenticated users to update products"
  ON products
  FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Create policy to allow authenticated users (admin) to delete products
CREATE POLICY "Allow authenticated users to delete products"
  ON products
  FOR DELETE
  USING (auth.role() = 'authenticated');

-- Create storage bucket for product images
INSERT INTO storage.buckets (id, name, public)
VALUES ('product-images', 'product-images', true)
ON CONFLICT (id) DO NOTHING;

-- Create storage policy to allow public read access
CREATE POLICY "Allow public read access to product images"
  ON storage.objects
  FOR SELECT
  USING (bucket_id = 'product-images');

-- Create storage policy to allow authenticated users to upload
CREATE POLICY "Allow authenticated users to upload product images"
  ON storage.objects
  FOR INSERT
  WITH CHECK (bucket_id = 'product-images' AND auth.role() = 'authenticated');

-- Create storage policy to allow authenticated users to delete
CREATE POLICY "Allow authenticated users to delete product images"
  ON storage.objects
  FOR DELETE
  USING (bucket_id = 'product-images' AND auth.role() = 'authenticated');
