import { supabase } from './supabase';

/**
 * Uploads an image file to Supabase Storage
 * @param file - The image file to upload
 * @param bucket - The storage bucket name (default: 'product-images')
 * @returns The public URL of the uploaded image
 */
export async function uploadImage(
  file: File,
  bucket: string = 'product-images'
): Promise<string> {
  // Generate a unique filename
  const fileExt = file.name.split('.').pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2)}.${fileExt}`;
  const filePath = `${fileName}`;

  // Upload the file
  const { data, error } = await supabase.storage
    .from(bucket)
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    });

  if (error) {
    console.error('Error uploading image:', error);
    throw new Error(`Failed to upload image: ${error.message}`);
  }

  // Get the public URL
  const { data: urlData } = supabase.storage
    .from(bucket)
    .getPublicUrl(filePath);

  return urlData.publicUrl;
}

/**
 * Deletes an image from Supabase Storage
 * @param imageUrl - The full URL of the image to delete
 * @param bucket - The storage bucket name (default: 'product-images')
 */
export async function deleteImage(
  imageUrl: string,
  bucket: string = 'product-images'
): Promise<void> {
  try {
    // Extract the file path from the URL
    const url = new URL(imageUrl);
    const pathParts = url.pathname.split('/');
    const filePath = pathParts[pathParts.length - 1];

    const { error } = await supabase.storage
      .from(bucket)
      .remove([filePath]);

    if (error) {
      console.error('Error deleting image:', error);
      throw new Error(`Failed to delete image: ${error.message}`);
    }
  } catch (err) {
    console.error('Error parsing image URL:', err);
    // Don't throw error if parsing fails, image might be from external source
  }
}

/**
 * Uploads multiple images to Supabase Storage
 * @param files - Array of image files to upload
 * @param bucket - The storage bucket name (default: 'product-images')
 * @returns Array of public URLs for the uploaded images
 */
export async function uploadMultipleImages(
  files: File[],
  bucket: string = 'product-images'
): Promise<string[]> {
  const uploadPromises = files.map((file) => uploadImage(file, bucket));
  return Promise.all(uploadPromises);
}

/**
 * Gets the public URL for a file in Supabase Storage
 * @param filePath - The path to the file in storage
 * @param bucket - The storage bucket name (default: 'product-images')
 * @returns The public URL of the file
 */
export function getPublicUrl(
  filePath: string,
  bucket: string = 'product-images'
): string {
  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath);
  return data.publicUrl;
}
