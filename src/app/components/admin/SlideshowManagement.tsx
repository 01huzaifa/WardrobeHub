import { useState } from 'react';
import { useSite } from '@/app/context/SiteContext';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Trash2, Plus, Image as ImageIcon, Upload } from 'lucide-react';
import { ImageWithFallback } from '@/app/components/figma/ImageWithFallback';
import { uploadMultipleImages } from '@/lib/storage';
import { toast } from 'sonner';

export function SlideshowManagement() {
  const { slides, addSlide, removeSlide } = useSite();
  const [newSlideUrl, setNewSlideUrl] = useState('');
  const [newSlideAlt, setNewSlideAlt] = useState('');
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploading(true);
      try {
        // Upload images to Supabase Storage
        const uploadedUrls = await uploadMultipleImages(Array.from(files));
        
        // Add each uploaded image as a slide
        uploadedUrls.forEach((url, index) => {
          addSlide(url, newSlideAlt || `Slide Image ${index + 1}`);
        });
        
        setNewSlideAlt('');
        toast.success(`${uploadedUrls.length} slide(s) added successfully`);
      } catch (error: any) {
        console.error('Error uploading images:', error);
        toast.error(error.message || 'Failed to upload images');
      } finally {
        setUploading(false);
      }
    }
  };

  const handleAddSlide = () => {
    if (!newSlideUrl) {
      toast.error('Please enter an image URL');
      return;
    }
    
    addSlide(newSlideUrl, newSlideAlt || 'Slide Image');
    setNewSlideUrl('');
    setNewSlideAlt('');
    toast.success('Slide added successfully');
  };

  const handleDeleteSlide = (id: string) => {
    removeSlide(id);
    toast.success('Slide removed successfully');
  };

  return (
    <Card className="mt-8">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl md:text-3xl">
          <ImageIcon className="w-6 h-6" />
          Slideshow Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        {/* Add New Slide */}
        <div className="space-y-4 mb-8">
          {/* File Upload Option */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 hover:border-blue-500 transition-colors">
            <Label htmlFor="slideFile" className="cursor-pointer block">
              <div className="text-center">
                <div className="mb-2">
                  {uploading ? (
                    <Upload className="w-10 h-10 mx-auto text-blue-500 animate-pulse" />
                  ) : (
                    <Plus className="w-10 h-10 mx-auto text-gray-400" />
                  )}
                </div>
                <p className="text-base md:text-lg font-medium text-gray-700">
                  {uploading ? 'Uploading images...' : 'Upload Images from Device'}
                </p>
                <p className="text-sm text-gray-500 mt-1">
                  {uploading ? 'Please wait' : 'Click to select multiple files'}
                </p>
              </div>
            </Label>
            <Input
              id="slideFile"
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
              disabled={uploading}
            />
          </div>

          {/* OR Divider */}
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300"></div>
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">OR</span>
            </div>
          </div>

          {/* URL Input Option */}
          <div className="flex flex-col md:flex-row gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="flex-1">
                <Input
                    placeholder="Image URL (e.g. https://example.com/image.jpg)"
                    value={newSlideUrl}
                    onChange={(e) => setNewSlideUrl(e.target.value)}
                    className="h-10 text-base"
                />
            </div>
            <div className="flex-1">
                <Input
                    placeholder="Alt Text (Optional)"
                    value={newSlideAlt}
                    onChange={(e) => setNewSlideAlt(e.target.value)}
                    className="h-10 text-base"
                />
            </div>
            <Button onClick={handleAddSlide} className="text-base md:text-lg h-10">
                <Plus className="w-5 h-5 mr-2" />
                Add Slide
            </Button>
          </div>
        </div>

        {/* Existing Slides */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {slides.map((slide) => (
            <div key={slide.id} className="relative group border rounded-lg overflow-hidden">
              <div className="aspect-video relative">
                <ImageWithFallback
                  src={slide.url}
                  alt={slide.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-3 bg-white flex justify-between items-center">
                <span className="text-base md:text-lg text-gray-500 truncate max-w-[150px]">
                    {slide.alt}
                </span>
                <Button 
                    variant="destructive" 
                    size="sm"
                    onClick={() => handleDeleteSlide(slide.id)}
                    className="text-base"
                >
                  <Trash2 className="w-5 h-5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
        
        {slides.length === 0 && (
            <div className="text-center text-gray-500 py-8 text-base md:text-lg">
                No slides added yet. Add some images to show on the homepage.
            </div>
        )}
      </CardContent>
    </Card>
  );
}
