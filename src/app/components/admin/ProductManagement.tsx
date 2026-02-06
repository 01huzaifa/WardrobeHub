import { useState } from 'react';
import { Product, Category, Gender } from '@/app/types';
import { Button } from '@/app/components/ui/button';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { Textarea } from '@/app/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/app/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/app/components/ui/table';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/app/components/ui/dialog';
import { Badge } from '@/app/components/ui/badge';
import { Switch } from '@/app/components/ui/switch';
import { Plus, Pencil, Trash2, X, Upload } from 'lucide-react';
import { uploadMultipleImages } from '@/lib/storage';
import { toast } from 'sonner';

interface ProductManagementProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (id: string, product: Omit<Product, 'id'>) => void;
  onDeleteProduct: (id: string) => void;
}

export function ProductManagement({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
}: ProductManagementProps) {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>('');
  const [uploading, setUploading] = useState(false);

  const initialFormState = {
    name: '',
    category: 'Polos' as Category,
    gender: 'Men' as Gender,
    tags: '',
    price: 0,
    description: '',
    image: '',
    images: [] as string[],
    sizes: '',
    colors: '',
    inStock: true,
    isFeatured: false,
  };

  const [formData, setFormData] = useState(initialFormState);

  // Get categories based on gender
  const getCategoriesForGender = (gender: Gender): Category[] => {
    switch (gender) {
      case 'Men':
        return ['Polos', 'T-Shirts', 'Shirts', 'Jeans', 'Cotton Pants'];
      case 'Women':
        return ['Girl Ethnic Wear', 'Women Western Wear', 'Jeans', 'Tops', 'Lower', 'Legging', 'Jegging'];
      case 'Kids':
        return ['Polos', 'T-Shirts', 'Cotton Pants', 'Shirts', 'Jeans'];
      default:
        return [];
    }
  };

  const handleImageFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      setUploading(true);
      try {
        // Upload images to Supabase Storage
        const uploadedUrls = await uploadMultipleImages(Array.from(files));
        
        setFormData(prev => {
          const newImages = [...prev.images, ...uploadedUrls];
          return {
            ...prev,
            images: newImages,
            image: prev.image || uploadedUrls[0] // Set main image if not set
          };
        });
        
        // Update preview if it was empty
        if (!imagePreview) {
          setImagePreview(uploadedUrls[0]);
        }
        
        toast.success(`${uploadedUrls.length} image(s) uploaded successfully`);
      } catch (error: any) {
        console.error('Error uploading images:', error);
        toast.error(error.message || 'Failed to upload images');
      } finally {
        setUploading(false);
      }
    }
  };

  const handleRemoveImage = (index: number) => {
    setFormData(prev => {
        const newImages = prev.images.filter((_, i) => i !== index);
        return {
            ...prev,
            images: newImages,
            // If we removed the main image, set it to the first available or empty
            image: newImages.length > 0 ? newImages[0] : ''
        };
    });
  };

  const handleOpenDialog = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price,
        description: product.description,
        image: product.image,
        images: product.images || (product.image ? [product.image] : []),
        sizes: product.sizes.join(', '),
        colors: product.colors.join(', '),
        inStock: product.inStock,
        isFeatured: product.isFeatured || false,
        gender: product.gender,
        tags: product.tags.join(', '),
      });
      setImagePreview(product.image);
    } else {
      setEditingProduct(null);
      setFormData(initialFormState);
      setImagePreview('');
    }
    setImageFile(null);
    setIsDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const productData = {
      name: formData.name,
      category: formData.category,
      price: Number(formData.price),
      description: formData.description,
      image: formData.image || (formData.images.length > 0 ? formData.images[0] : ''),
      images: formData.images,
      sizes: formData.sizes.split(',').map(s => s.trim()).filter(Boolean),
      colors: formData.colors.split(',').map(c => c.trim()).filter(Boolean),
      inStock: formData.inStock,
      isFeatured: formData.isFeatured,
      gender: formData.gender,
      tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean),
    };
    
    // Fallback if no image
    if (!productData.image && productData.images && productData.images.length > 0) {
        productData.image = productData.images[0];
    }

    if (editingProduct) {
      onUpdateProduct(editingProduct.id, productData);
    } else {
      onAddProduct(productData);
    }

    setIsDialogOpen(false);
    setFormData(initialFormState);
    setEditingProduct(null);
    setImageFile(null);
    setImagePreview('');
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-2xl md:text-3xl">Product Management</CardTitle>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen} modal={false}>
              <DialogTrigger asChild>
                <Button onClick={() => handleOpenDialog()}>
                  <Plus className="w-4 h-4 mr-2" />
                  Add Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-[95vw] sm:max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </DialogTitle>
                  <DialogDescription>
                    {editingProduct ? 'Update the product details below.' : 'Fill in the details to add a new product to your store.'}
                  </DialogDescription>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="name">Product Name</Label>
                      <Input
                        id="name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>

                    <div>
                      <Label htmlFor="gender">Gender</Label>
                      <select
                        id="gender"
                        value={formData.gender}
                        onChange={(e) => {
                          const newGender = e.target.value as Gender;
                          const categories = getCategoriesForGender(newGender);
                          setFormData({ 
                            ...formData, 
                            gender: newGender,
                            category: categories[0] // Reset to first category of new gender
                          });
                        }}
                        className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-input-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="category">Category</Label>
                    <select
                      id="category"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as Category })}
                      className="flex h-9 w-full items-center justify-between rounded-md border border-input bg-input-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {getCategoriesForGender(formData.gender).map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="tags">Tags (comma-separated, optional)</Label>
                    <Input
                      id="tags"
                      value={formData.tags}
                      onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                      placeholder="summer, casual, trending"
                    />
                  </div>

                  <div>
                    <Label htmlFor="price">Price (Rs)</Label>
                    <Input
                      id="price"
                      type="number"
                      step="0.01"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      rows={3}
                      required
                    />
                  </div>

                  <div className="space-y-3">
                    <Label>Product Images</Label>
                    
                    {/* File Upload Option */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 hover:border-blue-500 transition-colors">
                      <Label htmlFor="imageFile" className="cursor-pointer block">
                        <div className="text-center">
                          <div className="mb-2">
                            {uploading ? (
                              <Upload className="w-8 h-8 mx-auto text-blue-500 animate-pulse" />
                            ) : (
                              <Plus className="w-8 h-8 mx-auto text-gray-400" />
                            )}
                          </div>
                          <p className="text-sm font-medium text-gray-700">
                            {uploading ? 'Uploading images...' : 'Upload Images from Device'}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">
                            {uploading ? 'Please wait' : 'Click to select multiple files'}
                          </p>
                        </div>
                      </Label>
                      <Input
                        id="imageFile"
                        type="file"
                        accept="image/*"
                        multiple // Allow multiple files
                        onChange={handleImageFileChange}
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
                    <div>
                      <Label htmlFor="image">Image URL (Main Image)</Label>
                      <Input
                        id="image"
                        type="url"
                        value={formData.image}
                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                        placeholder="https://example.com/image.jpg"
                      />
                    </div>

                    {/* Images Preview Grid */}
                    {formData.images && formData.images.length > 0 && (
                      <div className="mt-3">
                        <Label>Selected Images ({formData.images.length})</Label>
                        <div className="mt-2 grid grid-cols-3 gap-2">
                          {formData.images.map((img, index) => (
                            <div key={index} className="relative group border rounded-lg overflow-hidden h-24">
                              <img 
                                src={img} 
                                alt={`Preview ${index}`} 
                                className="w-full h-full object-cover"
                              />
                              <button
                                type="button"
                                onClick={() => handleRemoveImage(index)}
                                className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              >
                                <X className="w-3 h-3" />
                              </button>
                              {img === formData.image && (
                                <div className="absolute bottom-0 left-0 right-0 bg-blue-600 text-white text-[10px] text-center py-0.5">
                                    Main
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div>
                    <Label htmlFor="sizes">Sizes (comma-separated)</Label>
                    <Input
                      id="sizes"
                      value={formData.sizes}
                      onChange={(e) => setFormData({ ...formData, sizes: e.target.value })}
                      placeholder="S, M, L, XL"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="colors">Colors (comma-separated)</Label>
                    <Input
                      id="colors"
                      value={formData.colors}
                      onChange={(e) => setFormData({ ...formData, colors: e.target.value })}
                      placeholder="White, Black, Blue"
                      required
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="inStock"
                      checked={formData.inStock}
                      onCheckedChange={(checked) => setFormData({ ...formData, inStock: checked })}
                    />
                    <Label htmlFor="inStock">In Stock</Label>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch
                      id="isFeatured"
                      checked={formData.isFeatured}
                      onCheckedChange={(checked) => setFormData({ ...formData, isFeatured: checked })}
                    />
                    <Label htmlFor="isFeatured">Featured Product</Label>
                  </div>

                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">
                      {editingProduct ? 'Update Product' : 'Add Product'}
                    </Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-base md:text-lg">Name</TableHead>
                  <TableHead className="text-base md:text-lg">Gender</TableHead>
                  <TableHead className="text-base md:text-lg">Category</TableHead>
                  <TableHead className="text-base md:text-lg">Price</TableHead>
                  <TableHead className="text-base md:text-lg">Status</TableHead>
                  <TableHead className="text-right text-base md:text-lg">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product.id}>
                    <TableCell className="font-medium text-base md:text-lg">
                      {product.name}
                      {product.isFeatured && (
                        <Badge variant="outline" className="ml-2 bg-yellow-50 text-yellow-600 border-yellow-200 text-sm">
                          Featured
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-base md:text-lg">
                      <Badge variant="outline" className="text-sm">{product.gender}</Badge>
                    </TableCell>
                    <TableCell className="text-base md:text-lg">{product.category}</TableCell>
                    <TableCell className="text-base md:text-lg">Rs {product.price.toFixed(2)}</TableCell>
                    <TableCell className="text-base md:text-lg">
                      <Badge variant={product.inStock ? 'default' : 'secondary'} className="text-sm">
                        {product.inStock ? 'In Stock' : 'Out of Stock'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenDialog(product)}
                        >
                          <Pencil className="w-5 h-5" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => {
                            if (window.confirm('Are you sure you want to delete this product?')) {
                              onDeleteProduct(product.id);
                            }
                          }}
                        >
                          <Trash2 className="w-5 h-5 text-red-500" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}